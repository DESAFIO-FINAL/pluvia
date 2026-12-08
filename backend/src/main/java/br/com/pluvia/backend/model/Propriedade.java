package br.com.pluvia.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "propriedade", schema = "cadastro")
public class Propriedade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_propriedade")
    private Integer idPropriedade;

    @Column(name = "nome", nullable = false, length = 100)
    private String nome;

    @Column(name = "municipio", nullable = false, length = 100)
    private String municipio;

    @Column(name = "estado", nullable = false, length = 2)
    private String estado;

    @Column(name = "latitude", nullable = false, precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(name = "longitude", nullable = false, precision = 10, scale = 7)
    private BigDecimal longitude;

    @Column(name = "area_total_hectares", nullable = false, precision = 10, scale = 2)
    private BigDecimal areaTotalHectares;

    @Column(name = "modulo_fiscal_hectares", nullable = false, precision = 10, scale = 2)
    private BigDecimal moduloFiscalHectares;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_produtor", nullable = false)
    private Produtor produtor;

    @JsonIgnore
    @OneToMany(mappedBy = "propriedade", cascade = CascadeType.ALL)
    private List<Plantacao> plantacoes = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "propriedade", cascade = CascadeType.ALL)
    private List<HistoricoClimatico> historicosClimaticos = new ArrayList<>();

    // Construtor vazio
    public Propriedade() {
    }

    // Getters e Setters

    public Integer getIdPropriedade() {
        return idPropriedade;
    }

    public void setIdPropriedade(Integer idPropriedade) {
        this.idPropriedade = idPropriedade;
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

    public BigDecimal getLatitude() {
        return latitude;
    }

    public void setLatitude(BigDecimal latitude) {
        this.latitude = latitude;
    }

    public BigDecimal getLongitude() {
        return longitude;
    }

    public void setLongitude(BigDecimal longitude) {
        this.longitude = longitude;
    }

    public BigDecimal getAreaTotalHectares() {
        return areaTotalHectares;
    }

    public void setAreaTotalHectares(BigDecimal areaTotalHectares) {
        this.areaTotalHectares = areaTotalHectares;
    }

    public BigDecimal getModuloFiscalHectares() {
        return moduloFiscalHectares;
    }

    public void setModuloFiscalHectares(BigDecimal moduloFiscalHectares) {
        this.moduloFiscalHectares = moduloFiscalHectares;
    }

    public Produtor getProdutor() {
        return produtor;
    }

    public void setProdutor(Produtor produtor) {
        this.produtor = produtor;
    }

    public List<Plantacao> getPlantacoes() {
        return plantacoes;
    }

    public void setPlantacoes(List<Plantacao> plantacoes) {
        this.plantacoes = plantacoes;
    }

    public List<HistoricoClimatico> getHistoricosClimaticos() {
        return historicosClimaticos;
    }

    public void setHistoricosClimaticos(List<HistoricoClimatico> historicosClimaticos) {
        this.historicosClimaticos = historicosClimaticos;
    }
}