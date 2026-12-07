package br.com.pluvia.backend.model;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.Date;

@Entity
@Table(
        name = "historico_climatico",
        schema = "clima",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uq_historico_propriedade_data",
                        columnNames = {"id_propriedade", "data_registro"}
                )
        }
)
public class HistoricoClimatico {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_historico")
    private Long id;

    @Column(name = "data_registro", nullable = false)
    private LocalDate data_registro;
    private float precipitacao_mm;
    private float temperatura_max;
    private float temperatura_min;
    private float et0;
    private float umidade_solo;

    @ManyToOne
    @JoinColumn(name = "id_propriedade", nullable = false)
    private Propriedade propriedade;

    public HistoricoClimatico() {}

    public LocalDate getData_registro() {
        return data_registro;
    }

    public void setData_registro(LocalDate data_registro) {
        this.data_registro = data_registro;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public float getPrecipitacao_mm() {
        return precipitacao_mm;
    }

    public void setPrecipitacao_mm(float precipitacao_mm) {
        this.precipitacao_mm = precipitacao_mm;
    }

    public float getTemperatura_max() {
        return temperatura_max;
    }

    public void setTemperatura_max(float temperatura_max) {
        this.temperatura_max = temperatura_max;
    }

    public float getTemperatura_min() {
        return temperatura_min;
    }

    public void setTemperatura_min(float temperatura_min) {
        this.temperatura_min = temperatura_min;
    }

    public float getEt0() {
        return et0;
    }

    public void setEt0(float et0) {
        this.et0 = et0;
    }

    public float getUmidade_solo() {
        return umidade_solo;
    }

    public void setUmidade_solo(float umidade_solo) {
        this.umidade_solo = umidade_solo;
    }

    public Propriedade getPropriedade() {
        return propriedade;
    }

    public void setPropriedade(Propriedade propriedade) {
        this.propriedade = propriedade;
    }

    public HistoricoClimatico(float precipitacao_mm, Long id, LocalDate data_registro, float temperatura_max, float temperatura_min, float et0, Propriedade propriedade, float umidade_solo) {
        this.precipitacao_mm = precipitacao_mm;
        this.id = id;
        this.data_registro = data_registro;
        this.temperatura_max = temperatura_max;
        this.temperatura_min = temperatura_min;
        this.et0 = et0;
        this.propriedade = propriedade;
        this.umidade_solo = umidade_solo;
    }
}
