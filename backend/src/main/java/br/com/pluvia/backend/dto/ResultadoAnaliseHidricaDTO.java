package br.com.pluvia.backend.dto;

import br.com.pluvia.backend.model.CalculoHidrico;

public class ResultadoAnaliseHidricaDTO {

    private CalculoHidrico calculo;
    private String nivelRisco;
    private int maxDiasSecosSeguidos;
    private String mensagemRecomendacao;

    public ResultadoAnaliseHidricaDTO(CalculoHidrico calculo,
                                      String nivelRisco,
                                      int maxDiasSecosSeguidos,
                                      String mensagemRecomendacao) {
        this.calculo = calculo;
        this.nivelRisco = nivelRisco;
        this.maxDiasSecosSeguidos = maxDiasSecosSeguidos;
        this.mensagemRecomendacao = mensagemRecomendacao;
    }

    public CalculoHidrico getCalculo() {
        return calculo;
    }

    public String getNivelRisco() {
        return nivelRisco;
    }

    public int getMaxDiasSecosSeguidos() {
        return maxDiasSecosSeguidos;
    }

    public String getMensagemRecomendacao() {
        return mensagemRecomendacao;
    }
}