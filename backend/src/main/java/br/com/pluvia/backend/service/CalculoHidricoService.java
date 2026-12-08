package br.com.pluvia.backend.service;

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
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class CalculoHidricoService {

    private final CalculoHidricoRepository calculoHidricoRepository;
    private final PlantacaoRepository plantacaoRepository;
    private final HistoricoClimaticoRepository historicoClimaticoRepository;

    public CalculoHidricoService(CalculoHidricoRepository calculoHidricoRepository,
                                 PlantacaoRepository plantacaoRepository,
                                 HistoricoClimaticoRepository historicoClimaticoRepository) {
        this.calculoHidricoRepository = calculoHidricoRepository;
        this.plantacaoRepository = plantacaoRepository;
        this.historicoClimaticoRepository = historicoClimaticoRepository;
    }

    @Transactional
    public CalculoHidrico calcularEProcessar(Integer idPlantacao, LocalDate inicio, LocalDate fim) {
        Plantacao plantacao = plantacaoRepository.findById(idPlantacao)
                .orElseThrow(() -> new RuntimeException("Plantação não encontrada com ID: " + idPlantacao));

        // 1. Coeficiente da cultura (Kc)
        BigDecimal kc = (plantacao.getCultura() != null && plantacao.getCultura().getKcReferencia() != null)
                ? plantacao.getCultura().getKcReferencia()
                : BigDecimal.ONE;

        // 2. Buscar dados climáticos (histórico ou previsão salva no banco)
        Integer idPropriedade = plantacao.getPropriedade().getIdPropriedade();
        List<HistoricoClimatico> registros = historicoClimaticoRepository
                .findByPropriedadeIdPropriedadeAndDataRegistroBetween(idPropriedade, inicio, fim);

        BigDecimal coeficienteChuvaEfetiva = new BigDecimal("0.80"); // 80% de chuva útil
        BigDecimal margemSeguranca = new BigDecimal("1.20");        // +20% de margem de segurança

        // 3. Soma do déficit diário: soma de (ETc - chuva útil) nos dias com déficit > 0
        BigDecimal deficitTotalMm = BigDecimal.ZERO;

        for (HistoricoClimatico dia : registros) {
            BigDecimal et0Dia = dia.getEt0() != null ? dia.getEt0() : BigDecimal.ZERO;
            BigDecimal chuvaDia = dia.getPrecipitacaoMm() != null ? dia.getPrecipitacaoMm() : BigDecimal.ZERO;

            BigDecimal etcDia = et0Dia.multiply(kc);
            BigDecimal chuvaUtilDia = chuvaDia.multiply(coeficienteChuvaEfetiva);
            BigDecimal deficitDia = etcDia.subtract(chuvaUtilDia);

            if (deficitDia.compareTo(BigDecimal.ZERO) > 0) {
                deficitTotalMm = deficitTotalMm.add(deficitDia);
            }
        }

        // 4. Converter mm para Litros (1 ha = 10.000 m²; 1 mm/m² = 1 Litro) e aplicar +20%
        BigDecimal areaMetrosQuadrados = plantacao.getArea_ocupada_hectares().multiply(new BigDecimal("10000"));
        BigDecimal volumeBaseLitros = deficitTotalMm.multiply(areaMetrosQuadrados);
        BigDecimal volumeFinalLitros = volumeBaseLitros.multiply(margemSeguranca).setScale(2, RoundingMode.HALF_UP);

        // 5. Persistir o resultado no schema calculo
        CalculoHidrico calculo = new CalculoHidrico();
        calculo.setDataCalculo(LocalDateTime.now());
        calculo.setPeriodoDias((int) ChronoUnit.DAYS.between(inicio, fim) + 1);
        calculo.setDeficitMm(deficitTotalMm.setScale(2, RoundingMode.HALF_UP));
        calculo.setVolumeLitros(volumeFinalLitros);
        calculo.setMargemSeguranca(margemSeguranca);
        calculo.setKcUtilizado(kc);
        calculo.setCoeficienteChuvaEfetiva(coeficienteChuvaEfetiva);
        calculo.setPlantacao(plantacao);

        return calculoHidricoRepository.save(calculo);
    }
}