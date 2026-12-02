CREATE SCHEMA IF NOT EXISTS cadastro;
CREATE SCHEMA IF NOT EXISTS clima;
CREATE SCHEMA IF NOT EXISTS calculo;

-- Dados meteorológicos históricos (Open-Meteo) por propriedade

CREATE TABLE IF NOT EXISTS clima.historico_climatico (
    id_historico    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_registro   DATE NOT NULL,
    precipitacao_mm DECIMAL(8,2),
    temperatura_max DECIMAL(5,2),
    temperatura_min DECIMAL(5,2),
    et0             DECIMAL(6,2),
    umidade_solo    DECIMAL(6,2),
    id_propriedade  INT NOT NULL,
    CONSTRAINT fk_historico_propriedade
        FOREIGN KEY (id_propriedade) REFERENCES cadastro.propriedade (id_propriedade),
    CONSTRAINT uq_historico_propriedade_data
        UNIQUE (id_propriedade, data_registro)
);