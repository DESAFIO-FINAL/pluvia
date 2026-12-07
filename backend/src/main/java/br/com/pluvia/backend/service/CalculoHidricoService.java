//package br.com.pluvia.backend.service;
//
//import br.com.pluvia.backend.model.CalculoHidrico;
//import br.com.pluvia.backend.model.HistoricoClimatico;
//import br.com.pluvia.backend.model.Plantacao;
//import br.com.pluvia.backend.repository.CalculoHidricoRepository;
//import br.com.pluvia.backend.repository.HistoricoClimaticoRepository;
//import br.com.pluvia.backend.repository.PlantacaoRepository;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.math.BigDecimal;
//import java.math.RoundingMode;
//import java.time.LocalDate;
//import java.time.LocalDateTime;
//import java.util.List;
//
//@Service
//public class CalculoHidricoService {
//
//    private final CalculoHidricoRepository calculoHidricoRepository;
//    private final PlantacaoRepository plantacaoRepository;
//    private final HistoricoClimaticoRepository historicoClimaticoRepository;
//
//    public CalculoHidricoService(CalculoHidricoRepository calculoHidricoRepository,
//                                 PlantacaoRepository plantacaoRepository,
//                                 HistoricoClimaticoRepository historicoClimaticoRepository) {
//        this.calculoHidricoRepository = calculoHidricoRepository;
//        this.plantacaoRepository = plantacaoRepository;
//        this.historicoClimaticoRepository = historicoClimaticoRepository;
//    }
//
//    @Transactional
//    public CalculoHidrico calcularEProcessar(Long idPlantacao, LocalDate inicio, LocalDate fim) {
//        // 1. Buscar a plantação e verificar a cultura associada
//        Plantacao plantacao = plantacaoRepository.findById(idPlantacao)
//                .orElseThrow(() -> new RuntimeException("Plantação não encontrada com ID: " + idPlantacao));
//
//        // Pegar o Kc da cultura (se não estiver na plantação, pega direto da cultura)
//        BigDecimal kc = plantacao.getCultura() != null
//                ? plantacao.getCultura().getKcReferencia()
//                : BigDecimal.ONE;
//
//        // 2. Buscar o histórico climático do período para a propriedade da plantação
//        Long idPropriedade = plantacao.getPropriedade().getIdPropriedade(); // Ajuste o getter conforme sua entidade Propriedade
//        List<HistoricoClimatico> historicos = historicoClimaticoRepository
//                .findByPropriedadeIdAndDataRegistroBetween(idPropriedade, inicio, fim);
//
//        // 3. Somar a Evapotranspiração (ET0) e a Precipitação (Chuva) no período
//        double somaEt0 = historicos.stream().mapToDouble(HistoricoClimatico::getEt0).sum();
//        double somaPrecipitacao = historicos.stream().mapToDouble(HistoricoClimatico::getPrecipitacao_mm).sum();
//
//        BigDecimal coeficienteChuvaEfetiva = new BigDecimal("0.80"); // 80% de aproveitamento da chuva
//        BigDecimal margemSeguranca = new BigDecimal("1.10");        // 10% de margem de segurança
//
//        // 4. Cálculo da Evapotranspiração da Cultura (ETc = ET0 * Kc)
//        BigDecimal etC = BigDecimal.valueOf(somaEt0).multiply(kc);
//
//        // 5. Cálculo do Déficit (ETc - (Precipitação * Coeficiente de Chuva Efetiva))
//        BigDecimal chuvaEfetivaMm = BigDecimal.valueOf(somaPrecipitacao).multiply(coeficienteChuvaEfetiva);
//        BigDecimal deficitMm = etC.subtract(chuvaEfetivaMm);
//
//        // Se o déficit for menor que zero, significa que choveu mais do que o necessário
//        if (deficitMm.compareTo(BigDecimal.ZERO) < 0) {
//            deficitMm = BigDecimal.ZERO;
//        }
//
//        // Aplicar margem de segurança
//        deficitMm = deficitMm.multiply(margemSeguranca).setScale(2, RoundingMode.HALF_UP);
//
//        // 6. Converter mm para Litros
//        // Fórmula: 1 mm de lâmina d'água por metro quadrado = 1 Litro
//        // Volume (L) = Déficit (mm) * Área da plantação (m²)
//        BigDecimal areaMetrosQuadrados = propriedade.getAreaMetrosQuadrados(); // Certifique-se de ter esse atributo em Plantacao
//        BigDecimal volumeLitros = deficitMm.multiply(areaMetrosQuadrados).setScale(2, RoundingMode.HALF_UP);
//
//        // 7. Montar e salvar a entidade CalculoHidrico
//        CalculoHidrico calculo = new CalculoHidrico();
//        calculo.setDataCalculo(LocalDateTime.now());
//        calculo.setPeriodoDias((int) java.time.temporal.ChronoUnit.DAYS.between(inicio, fim) + 1);
//        calculo.setDeficitMm(deficitMm);
//        calculo.setVolumeLitros(volumeLitros);
//        calculo.setMargemSeguranca(margemSeguranca);
//        calculo.setKcUtilizado(kc);
//        calculo.setCoeficienteChuvaEfetiva(coeficienteChuvaEfetiva);
//        calculo.setPlantacao(plantacao);
//
//        return calculoHidricoRepository.save(calculo);
//
//        {public interface HistoricoClimaticoRepository extends JpaRepository<HistoricoClimatico, Long> {
//
//            // Cole aqui dentro (pode ser no início ou no final)
//            List<HistoricoClimatico> findByPropriedadeIdAndDataRegistroBetween(Long idPropriedade, LocalDate inicio, LocalDate fim);
//
//        }
//    }
//}