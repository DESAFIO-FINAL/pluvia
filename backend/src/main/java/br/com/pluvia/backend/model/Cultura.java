package br.com.pluvia.backend.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name = "cultura", schema = "cadastro")
public class Cultura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_cultura")
    private Integer idCultura;

    @Column(name = "nome", length = 100, nullable = false, unique = true)
    private String nome;

    @Column(name = "kc_referencia", precision = 4, scale = 2, nullable = false)
    private BigDecimal kcReferencia;

    @JsonIgnore
    @OneToMany(mappedBy = "cultura", fetch = FetchType.LAZY)
    private List<Plantacao> plantacoes = new ArrayList<>();

    public Cultura() {}

    public Integer getIdCultura() { return idCultura; }
    public void setIdCultura(Integer idCultura) { this.idCultura = idCultura; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public BigDecimal getKcReferencia() { return kcReferencia; }
    public void setKcReferencia(BigDecimal kcReferencia) { this.kcReferencia = kcReferencia; }
    public List<Plantacao> getPlantacoes() { return plantacoes; }
    public void setPlantacoes(List<Plantacao> plantacoes) { this.plantacoes = plantacoes; }
}
