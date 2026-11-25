package br.com.pluvia.backend.model;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Plantacoes {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String area_ocupada_hectares;
    private Propriedade propriedade;
    private Cultura cultura;

    public Plantacoes() {
    }

    public Plantacoes(String area_ocupada_hectares, Propriedade propriedade, Cultura cultura) {
        this.area_ocupada_hectares = area_ocupada_hectares;
        this.propriedade = propriedade;
        this.cultura = cultura;
    }

    public String getArea_ocupada_hectares() {
        return area_ocupada_hectares;
    }

    public void setArea_ocupada_hectares(String area_ocupada_hectares) {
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
}
