--CREATE DATABASE bdPluvia;

CREATE TABLE produtor (
    id_produtor SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    num_tel VARCHAR(15) NOT NULL
);

-- Tabela: PROPRIEDADE
CREATE TABLE propriedade (
    id_propriedade SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    municipio VARCHAR(100) NOT NULL,
    estado VARCHAR(2) NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,
    area_total_hectares DECIMAL(10,2) NOT NULL,
    modulo_fiscal_hectares DECIMAL(10,2) NOT NULL,
    id_produtor INT NOT NULL,

    CONSTRAINT fk_propriedade_produtor
        FOREIGN KEY (id_produtor)
        REFERENCES produtor(id_produtor),

    CONSTRAINT chk_latitude
        CHECK (latitude BETWEEN -90 AND 90),

    CONSTRAINT chk_longitude
        CHECK (longitude BETWEEN -180 AND 180),

    CONSTRAINT chk_area_total
        CHECK (area_total_hectares > 0),

    CONSTRAINT chk_modulo_fiscal
        CHECK (modulo_fiscal_hectares > 0)
);

-- Tabela: CULTURA
CREATE TABLE cultura (
    id_cultura SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE,
    kc_referencia DECIMAL(4,2) NOT NULL,

    CONSTRAINT chk_kc_referencia
        CHECK (kc_referencia > 0)
);

-- Tabela: PLANTACAO
CREATE TABLE plantacao (
    id_plantacao SERIAL PRIMARY KEY,
    area_ocupada_hectares DECIMAL(10,2) NOT NULL,
    id_propriedade INT NOT NULL,
    id_cultura INT NOT NULL,

    CONSTRAINT fk_plantacao_propriedade
        FOREIGN KEY (id_propriedade)
        REFERENCES propriedade(id_propriedade),

    CONSTRAINT fk_plantacao_cultura
        FOREIGN KEY (id_cultura)
        REFERENCES cultura(id_cultura),

    CONSTRAINT chk_area_ocupada
        CHECK (area_ocupada_hectares > 0)
);

-- Tabela: HISTORICO_CLIMATICO
CREATE TABLE historico_climatico (
    id_historico BIGSERIAL PRIMARY KEY,
    data_registro DATE NOT NULL,
    precipitacao_mm DECIMAL(8,2),
    temperatura_max DECIMAL(5,2),
    temperatura_min DECIMAL(5,2),
    et0 DECIMAL(6,2),
    umidade_solo DECIMAL(6,2),
    id_propriedade INT NOT NULL,

    CONSTRAINT fk_historico_propriedade
        FOREIGN KEY (id_propriedade)
        REFERENCES propriedade(id_propriedade),

    CONSTRAINT uq_historico_propriedade_data
        UNIQUE (id_propriedade, data_registro)
);

-- Tabela: CALCULO_HIDRICO
CREATE TABLE calculo_hidrico (
    id_calculo BIGSERIAL PRIMARY KEY,
    data_calculo TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    periodo_dias INT NOT NULL,
    deficit_mm DECIMAL(8,2) NOT NULL,
    volume_litros DECIMAL(12,2) NOT NULL,
    margem_seguranca DECIMAL(5,2) NOT NULL,
    kc_utilizado DECIMAL(4,2) NOT NULL,
    coeficiente_chuva_efetiva DECIMAL(4,2) NOT NULL,
    id_plantacao INT NOT NULL,

    CONSTRAINT fk_calculo_plantacao
        FOREIGN KEY (id_plantacao)
        REFERENCES plantacao(id_plantacao),

    CONSTRAINT chk_periodo_dias
        CHECK (periodo_dias > 0),

    CONSTRAINT chk_margem_seguranca
        CHECK (margem_seguranca >= 0),

    CONSTRAINT chk_coeficiente_chuva
        CHECK (
            coeficiente_chuva_efetiva > 0
            AND coeficiente_chuva_efetiva <= 1
        )
);
