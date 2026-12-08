
package br.com.pluvia.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "plantacao", schema = "cadastro")
public class Plantacao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_plantacao")
    private Integer id;

    @Column(name = "area_ocupada_hectares", nullable = false)
    private BigDecimal area_ocupada_hectares;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_propriedade", nullable = false)
    private Propriedade propriedade;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_cultura", nullable = false)
    private Cultura cultura;

    public Plantacao() {
    }

    public Plantacao(BigDecimal area_ocupada_hectares,
                     Propriedade propriedade,
                     Cultura cultura) {
        this.area_ocupada_hectares = area_ocupada_hectares;
        this.propriedade = propriedade;
        this.cultura = cultura;
    }

    // Getters e setters

    public Integer getId() {
        return id;
    }

    public BigDecimal getArea_ocupada_hectares() {
        return area_ocupada_hectares;
    }

    public void setArea_ocupada_hectares(BigDecimal area_ocupada_hectares) {
        this.area_ocupada_hectares = area_ocupada_hectares;
    }

    public Propriedade getPropriedade() {
        return propriedade;
    }

    public void setPropriedade(Propriedade propriedade) {
        this.propriedade = propriedade;
    }

    public Cultura getCultura() {
        return cultura;
    }

    public void setCultura(Cultura cultura) {
        this.cultura = cultura;
    }

    public void setId(Integer id) {
        this.id = id;
    }
}

