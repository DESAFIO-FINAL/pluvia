package br.com.pluvia.backend.service;

import br.com.pluvia.backend.dto.ResultadoAnaliseHidricaDTO;
import br.com.pluvia.backend.model.CalculoHidrico;
import br.com.pluvia.backend.model.HistoricoClimatico;
import br.com.pluvia.backend.model.Plantacao;
import br.com.pluvia.backend.repository.CalculoHidricoRepository;
import br.com.pluvia.backend.repository.HistoricoClimaticoRepository;
import br.com.pluvia.backend.repository.PlantacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;

@Service
public class CalculoHidricoService {

    private final CalculoHidricoRepository calculoHidricoRepository;
    private final PlantacaoRepository plantacaoRepository;
    private final HistoricoClimaticoRepository historicoClimaticoRepository;
    private final OpenMeteoService openMeteoService;

    public CalculoHidricoService(CalculoHidricoRepository calculoHidricoRepository,
                                 PlantacaoRepository plantacaoRepository,
                                 HistoricoClimaticoRepository historicoClimaticoRepository,
                                 OpenMeteoService openMeteoService) {
        this.calculoHidricoRepository = calculoHidricoRepository;
        this.plantacaoRepository = plantacaoRepository;
        this.historicoClimaticoRepository = historicoClimaticoRepository;
        this.openMeteoService = openMeteoService;
    }

    @Transactional
    public ResultadoAnaliseHidricaDTO calcularEProcessar(Integer idPlantacao, LocalDate inicio, LocalDate fim) {
        if (fim.isBefore(inicio)) {
            throw new RuntimeException("A data final não pode ser anterior à data inicial.");
        }

        Plantacao plantacao = plantacaoRepository.findById(idPlantacao)
                .orElseThrow(() -> new RuntimeException("Plantação não encontrada com ID: " + idPlantacao));

        Integer idPropriedade = plantacao.getPropriedade().getIdPropriedade();

        // 1. Sincronização automática: se o período envolve hoje ou dias futuros, atualiza via Open-Meteo
        LocalDate hoje = LocalDate.now();
        if (!fim.isBefore(hoje)) {
            int diasPrevisao = (int) ChronoUnit.DAYS.between(hoje, fim) + 1;
            openMeteoService.sincronizarPrevisao(idPropriedade, diasPrevisao);
        }

        // 2. Coeficiente da cultura (Kc)
        BigDecimal kc = (plantacao.getCultura() != null && plantacao.getCultura().getKcReferencia() != null)
                ? plantacao.getCultura().getKcReferencia()
                : BigDecimal.ONE;

        // 3. Buscar dados climáticos ordenados cronologicamente
        List<HistoricoClimatico> registros = historicoClimaticoRepository
                .findByPropriedadeIdPropriedadeAndDataRegistroBetween(idPropriedade, inicio, fim);

        if (registros.isEmpty()) {
            throw new RuntimeException("Não há dados climáticos registrados para esta propriedade no período informado.");
        }

        registros.sort(Comparator.comparing(HistoricoClimatico::getDataRegistro));

        BigDecimal coeficienteChuvaEfetiva = new BigDecimal("0.80"); // 80% de chuva útil
        BigDecimal margemSeguranca = new BigDecimal("1.20");        // +20% de margem de segurança

        // 4. Soma do déficit diário e contagem de dias secos seguidos (< 2.0 mm)
        BigDecimal deficitTotalMm = BigDecimal.ZERO;
        BigDecimal limiarChuvaRelevante = new BigDecimal("2.00");
        int diasSecosAtuais = 0;
        int maxDiasSecosSeguidos = 0;

        for (HistoricoClimatico dia : registros) {
            BigDecimal et0Dia = dia.getEt0() != null ? dia.getEt0() : BigDecimal.ZERO;
            BigDecimal chuvaDia = dia.getPrecipitacaoMm() != null ? dia.getPrecipitacaoMm() : BigDecimal.ZERO;

            if (chuvaDia.compareTo(limiarChuvaRelevante) < 0) {
                diasSecosAtuais++;
                if (diasSecosAtuais > maxDiasSecosSeguidos) {
                    maxDiasSecosSeguidos = diasSecosAtuais;
                }
            } else {
                diasSecosAtuais = 0;
            }

            BigDecimal etcDia = et0Dia.multiply(kc);
            BigDecimal chuvaUtilDia = chuvaDia.multiply(coeficienteChuvaEfetiva);
            BigDecimal deficitDia = etcDia.subtract(chuvaUtilDia);

            if (deficitDia.compareTo(BigDecimal.ZERO) > 0) {
                deficitTotalMm = deficitTotalMm.add(deficitDia);
            }
        }

        // 5. Converter mm para Litros (1 ha = 10.000 m²; 1 mm/m² = 1 Litro) e aplicar +20%
        BigDecimal areaMetrosQuadrados = plantacao.getArea_ocupada_hectares().multiply(new BigDecimal("10000"));
        BigDecimal volumeBaseLitros = deficitTotalMm.multiply(areaMetrosQuadrados);
        BigDecimal volumeFinalLitros = volumeBaseLitros.multiply(margemSeguranca).setScale(2, RoundingMode.HALF_UP);
        BigDecimal deficitFinalMm = deficitTotalMm.setScale(2, RoundingMode.HALF_UP);
        int periodoDias = (int) ChronoUnit.DAYS.between(inicio, fim) + 1;

        // 6. Persistir o resultado no banco
        CalculoHidrico calculo = new CalculoHidrico();
        calculo.setDataCalculo(LocalDateTime.now());
        calculo.setPeriodoDias(periodoDias);
        calculo.setDeficitMm(deficitFinalMm);
        calculo.setVolumeLitros(volumeFinalLitros);
        calculo.setMargemSeguranca(margemSeguranca);
        calculo.setKcUtilizado(kc);
        calculo.setCoeficienteChuvaEfetiva(coeficienteChuvaEfetiva);
        calculo.setPlantacao(plantacao);

        CalculoHidrico calculoSalvo = calculoHidricoRepository.save(calculo);

        // 7. Classificar risco de estiagem e montar mensagem para o produtor
        String nivelRisco = classificarRiscoEstiagem(maxDiasSecosSeguidos, deficitFinalMm);
        String mensagem = montarMensagemRecomendacao(periodoDias, volumeFinalLitros, nivelRisco, maxDiasSecosSeguidos);

        return new ResultadoAnaliseHidricaDTO(calculoSalvo, nivelRisco, maxDiasSecosSeguidos, mensagem);
    }

    private String classificarRiscoEstiagem(int maxDiasSecos, BigDecimal deficitMm) {
        if (maxDiasSecos >= 10 || deficitMm.compareTo(new BigDecimal("35.00")) > 0) {
            return "ALTO";
        }
        if (maxDiasSecos >= 5 || deficitMm.compareTo(new BigDecimal("15.00")) >= 0) {
            return "MODERADO";
        }
        return "BAIXO";
    }

    private String montarMensagemRecomendacao(int dias, BigDecimal litros, String risco, int diasSecos) {
        NumberFormat formatoBr = NumberFormat.getNumberInstance(Locale.of("pt", "BR"));
        formatoBr.setMaximumFractionDigits(0);
        String litrosFormatados = formatoBr.format(litros);

        return String.format(
                "Para os próximos %d dias, guarde cerca de %s litros. Risco %s de estiagem (%d dia(s) consecutivo(s) sem chuva relevante).",
                dias, litrosFormatados, risco, diasSecos
        );
    }
}