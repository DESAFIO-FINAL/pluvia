
-- Índices nas chaves estrangeiras (o PostgreSQL não cria automaticamente)

CREATE INDEX IF NOT EXISTS idx_propriedade_id_produtor
    ON cadastro.propriedade (id_produtor);

CREATE INDEX IF NOT EXISTS idx_plantacao_id_propriedade
    ON cadastro.plantacao (id_propriedade);

CREATE INDEX IF NOT EXISTS idx_plantacao_id_cultura
    ON cadastro.plantacao (id_cultura);

CREATE INDEX IF NOT EXISTS idx_calculo_id_plantacao
    ON calculo.calculo_hidrico (id_plantacao);