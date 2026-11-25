package br.com.pluvia.backend.model;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Cultura {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String nome;
    private float kc_referencia;

    public Cultura() {
    }

    public Cultura(String nome, float kc_referencia) {
        this.nome = nome;
        this.kc_referencia = kc_referencia;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public float getKc_referencia() {
        return kc_referencia;
    }

    public void setKc_referencia(float kc_referencia) {
        this.kc_referencia = kc_referencia;
    }
}
