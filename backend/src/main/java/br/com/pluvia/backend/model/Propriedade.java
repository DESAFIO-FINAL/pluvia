package br.com.pluvia.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Propriedade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String municipio;
    private String estado;
    private float latitude;
    private float longitude;
    private float area_total_hectares;
    private float modulo_fiscal_hectares;
    private Produtor produtor;

    public Propriedade() {
    }

    public Propriedade(String nome, String municipio, String estado, float latitude, float longitude, float area_total_hectares, float modulo_fiscal_hectares, Produtor produtor) {
        this.nome = nome;
        this.municipio = municipio;
        this.estado = estado;
        this.latitude = latitude;
        this.longitude = longitude;
        this.area_total_hectares = area_total_hectares;
        this.modulo_fiscal_hectares = modulo_fiscal_hectares;
        this.produtor = produtor;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getMunicipio() {
        return municipio;
    }

    public void setMunicipio(String municipio) {
        this.municipio = municipio;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public float getLatitude() {
        return latitude;
    }

    public void setLatitude(float latitude) {
        this.latitude = latitude;
    }

    public float getLongitude() {
        return longitude;
    }

    public void setLongitude(float longitude) {
        this.longitude = longitude;
    }

    public float getArea_total_hectares() {
        return area_total_hectares;
    }

    public void setArea_total_hectares(float area_total_hectares) {
        this.area_total_hectares = area_total_hectares;
    }

    public float getModulo_fiscal_hectares() {
        return modulo_fiscal_hectares;
    }

    public void setModulo_fiscal_hectares(float modulo_fiscal_hectares) {
        this.modulo_fiscal_hectares = modulo_fiscal_hectares;
    }

    public Produtor getProdutor() {
        return produtor;
    }

    public void setProdutor(Produtor produtor) {
        this.produtor = produtor;
    }
}
