
package br.com.pluvia.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(
        name = "historico_climatico",
        schema = "clima",
        uniqueConstraints = {
                @UniqueConstraint(
                        columnNames = {"id_propriedade", "data_registro"}
                )
        }
)
public class HistoricoClimatico {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_historico")
    private Integer id;

    @Column(name = "data_registro", nullable = false)
    private LocalDate dataRegistro;

    @Column(name = "precipitacao_mm", precision = 8, scale = 2)
    private BigDecimal precipitacaoMm;

    @Column(name = "temperatura_max", precision = 5, scale = 2)
    private BigDecimal temperaturaMax;

    @Column(name = "temperatura_min", precision = 5, scale = 2)
    private BigDecimal temperaturaMin;

    @Column(name = "et0", precision = 6, scale = 2)
    private BigDecimal et0;

    @Column(name = "umidade_solo", precision = 6, scale = 2)
    private BigDecimal umidadeSolo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_propriedade", nullable = false)
    private Propriedade propriedade;

    // Construtor vazio
    public HistoricoClimatico() {
    }

    // Getters e Setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public LocalDate getDataRegistro() {
        return dataRegistro;
    }

    public void setDataRegistro(LocalDate dataRegistro) {
        this.dataRegistro = dataRegistro;
    }

    public BigDecimal getPrecipitacaoMm() {
        return precipitacaoMm;
    }

    public void setPrecipitacaoMm(BigDecimal precipitacaoMm) {
        this.precipitacaoMm = precipitacaoMm;
    }

    public BigDecimal getTemperaturaMax() {
        return temperaturaMax;
    }

    public void setTemperaturaMax(BigDecimal temperaturaMax) {
        this.temperaturaMax = temperaturaMax;
    }

    public BigDecimal getTemperaturaMin() {
        return temperaturaMin;
    }

    public void setTemperaturaMin(BigDecimal temperaturaMin) {
        this.temperaturaMin = temperaturaMin;
    }

    public BigDecimal getEt0() {
        return et0;
    }

    public void setEt0(BigDecimal et0) {
        this.et0 = et0;
    }

    public BigDecimal getUmidadeSolo() {
        return umidadeSolo;
    }

    public void setUmidadeSolo(BigDecimal umidadeSolo) {
        this.umidadeSolo = umidadeSolo;
    }

    public Propriedade getPropriedade() {
        return propriedade;
    }

    public void setPropriedade(Propriedade propriedade) {
        this.propriedade = propriedade;
    }
}