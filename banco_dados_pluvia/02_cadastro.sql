CREATE SCHEMA IF NOT EXISTS cadastro;
CREATE SCHEMA IF NOT EXISTS clima;
CREATE SCHEMA IF NOT EXISTS calculo;

-- Tabelas do schema cadastro: produtor, cultura, propriedade, plantacao

CREATE TABLE IF NOT EXISTS cadastro.produtor (
    id_produtor INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome        VARCHAR(100) NOT NULL,
    email       VARCHAR(100) NOT NULL UNIQUE,
    senha       VARCHAR(255) NOT NULL,
    num_tel     VARCHAR(15)  NOT NULL
);

CREATE TABLE IF NOT EXISTS cadastro.cultura (
    id_cultura    INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(100) NOT NULL UNIQUE,
    kc_referencia DECIMAL(4,2) NOT NULL,
    CONSTRAINT ck_cultura_kc CHECK (kc_referencia > 0)
);

CREATE TABLE IF NOT EXISTS cadastro.propriedade (
    id_propriedade         INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome                   VARCHAR(100)  NOT NULL,
    municipio              VARCHAR(100)  NOT NULL,
    estado                 VARCHAR(2)    NOT NULL,
    latitude               DECIMAL(10,7) NOT NULL,
    longitude              DECIMAL(10,7) NOT NULL,
    area_total_hectares    DECIMAL(10,2) NOT NULL,
    modulo_fiscal_hectares DECIMAL(10,2) NOT NULL,
    id_produtor            INT NOT NULL,
    CONSTRAINT fk_propriedade_produtor
        FOREIGN KEY (id_produtor) REFERENCES cadastro.produtor (id_produtor),
    CONSTRAINT ck_propriedade_latitude  CHECK (latitude  BETWEEN -90  AND 90),
    CONSTRAINT ck_propriedade_longitude CHECK (longitude BETWEEN -180 AND 180),
    CONSTRAINT ck_propriedade_area      CHECK (area_total_hectares > 0),
    CONSTRAINT ck_propriedade_modulo    CHECK (modulo_fiscal_hectares > 0)
);

CREATE TABLE IF NOT EXISTS cadastro.plantacao (
    id_plantacao          INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    area_ocupada_hectares DECIMAL(10,2) NOT NULL,
    id_propriedade        INT NOT NULL,
    id_cultura            INT NOT NULL,
    CONSTRAINT fk_plantacao_propriedade
        FOREIGN KEY (id_propriedade) REFERENCES cadastro.propriedade (id_propriedade),
    CONSTRAINT fk_plantacao_cultura
        FOREIGN KEY (id_cultura) REFERENCES cadastro.cultura (id_cultura),
    CONSTRAINT ck_plantacao_area CHECK (area_ocupada_hectares > 0)
);