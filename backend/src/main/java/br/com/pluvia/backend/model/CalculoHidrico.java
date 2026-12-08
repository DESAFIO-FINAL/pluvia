
package br.com.pluvia.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "calculo_hidrico", schema = "calculo")
public class CalculoHidrico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_calculo")
    private Long id;

    @Column(name = "data_calculo", nullable = false)
    private LocalDateTime dataCalculo;

    @Column(name = "periodo_dias", nullable = false)
    private Integer periodoDias;

    @Column(name = "deficit_mm", nullable = false,
            precision = 8, scale = 2)
    private BigDecimal deficitMm;

    @Column(name = "volume_litros", nullable = false,
            precision = 12, scale = 2)
    private BigDecimal volumeLitros;

    @Column(name = "margem_seguranca", nullable = false,
            precision = 5, scale = 2)
    private BigDecimal margemSeguranca;

    @Column(name = "kc_utilizado", nullable = false,
            precision = 4, scale = 2)
    private BigDecimal kcUtilizado;

    @Column(name = "coeficiente_chuva_efetiva", nullable = false,
            precision = 4, scale = 2)
    private BigDecimal coeficienteChuvaEfetiva;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_plantacao", nullable = false)
    private Plantacao plantacao;

    public CalculoHidrico() {
    }

    public CalculoHidrico(LocalDateTime dataCalculo,
                          Integer periodoDias,
                          BigDecimal deficitMm,
                          BigDecimal volumeLitros,
                          BigDecimal margemSeguranca,
                          BigDecimal kcUtilizado,
                          BigDecimal coeficienteChuvaEfetiva,
                          Plantacao plantacao) {

        this.dataCalculo = dataCalculo;
        this.periodoDias = periodoDias;
        this.deficitMm = deficitMm;
        this.volumeLitros = volumeLitros;
        this.margemSeguranca = margemSeguranca;
        this.kcUtilizado = kcUtilizado;
        this.coeficienteChuvaEfetiva = coeficienteChuvaEfetiva;
        this.plantacao = plantacao;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDateTime getDataCalculo() {
        return dataCalculo;
    }

    public void setDataCalculo(LocalDateTime dataCalculo) {
        this.dataCalculo = dataCalculo;
    }

    public Integer getPeriodoDias() {
        return periodoDias;
    }

    public void setPeriodoDias(Integer periodoDias) {
        this.periodoDias = periodoDias;
    }

    public BigDecimal getDeficitMm() {
        return deficitMm;
    }

    public void setDeficitMm(BigDecimal deficitMm) {
        this.deficitMm = deficitMm;
    }

    public BigDecimal getVolumeLitros() {
        return volumeLitros;
    }

    public void setVolumeLitros(BigDecimal volumeLitros) {
        this.volumeLitros = volumeLitros;
    }

    public BigDecimal getMargemSeguranca() {
        return margemSeguranca;
    }

    public void setMargemSeguranca(BigDecimal margemSeguranca) {
        this.margemSeguranca = margemSeguranca;
    }

    public BigDecimal getKcUtilizado() {
        return kcUtilizado;
    }

    public void setKcUtilizado(BigDecimal kcUtilizado) {
        this.kcUtilizado = kcUtilizado;
    }

    public BigDecimal getCoeficienteChuvaEfetiva() {
        return coeficienteChuvaEfetiva;
    }

    public void setCoeficienteChuvaEfetiva(BigDecimal coeficienteChuvaEfetiva) {
        this.coeficienteChuvaEfetiva = coeficienteChuvaEfetiva;
    }

    public Plantacao getPlantacao() {
        return plantacao;
    }

    public void setPlantacao(Plantacao plantacao) {
        this.plantacao = plantacao;
    }
}
