package br.com.pluvia.backend.model;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "produtor", schema = "cadastro")
public class Produtor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_produtor")
    private Integer idProdutor;

    @Column(name = "nome", length = 100, nullable = false)
    private String nome;

    @Column(name = "email", length = 100, nullable = false, unique = true)
    private String email;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)//EVITA Q A SENHA VAZE NO GET
    @Column(name = "senha", length = 255, nullable = false)
    private String senha;

    @Column(name = "num_tel", length = 15, nullable = false)
    private String numTel;

    @JsonIgnore
    @OneToMany(mappedBy = "produtor", fetch = FetchType.LAZY)
    private List<Propriedade> propriedades = new ArrayList<>();

    public Produtor() {}

    public Integer getIdProdutor() { return idProdutor; }
    public void setIdProdutor(Integer idProdutor) { this.idProdutor = idProdutor; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }
    public String getNumTel() { return numTel; }
    public void setNumTel(String numTel) { this.numTel = numTel; }
    public List<Propriedade> getPropriedades() { return propriedades; }
    public void setPropriedades(List<Propriedade> propriedades) { this.propriedades = propriedades; }
}

