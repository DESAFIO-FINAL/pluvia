CREATE SCHEMA IF NOT EXISTS cadastro;
CREATE SCHEMA IF NOT EXISTS clima;
CREATE SCHEMA IF NOT EXISTS calculo;

-- Resultados e premissas das estimativas de necessidade hídrica

CREATE TABLE IF NOT EXISTS calculo.calculo_hidrico (
    id_calculo                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_calculo              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    periodo_dias              INT NOT NULL,
    deficit_mm                DECIMAL(8,2)  NOT NULL,
    volume_litros             DECIMAL(12,2) NOT NULL,
    margem_seguranca          DECIMAL(5,2)  NOT NULL,
    kc_utilizado              DECIMAL(4,2)  NOT NULL,
    coeficiente_chuva_efetiva DECIMAL(4,2)  NOT NULL,
    id_plantacao              INT NOT NULL,
    CONSTRAINT fk_calculo_plantacao
        FOREIGN KEY (id_plantacao) REFERENCES cadastro.plantacao (id_plantacao),
    CONSTRAINT ck_calculo_periodo CHECK (periodo_dias > 0),
    CONSTRAINT ck_calculo_margem  CHECK (margem_seguranca >= 0),
    CONSTRAINT ck_calculo_chuva   CHECK (coeficiente_chuva_efetiva > 0
                                         AND coeficiente_chuva_efetiva <= 1)
);