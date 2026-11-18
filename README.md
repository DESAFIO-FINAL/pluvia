# Pluvia — Alerta de Estiagem para Pequenos Produtores

**Nomes:** Gabrielle Vargas, Érycka da Costa, Julia Lilo e Marry

**Site parecido com a nossa ideia:** https://ruralclima.com.br/

**Canva com nossas ideias:** https://canva.link/pluvia

---

## Sobre a aplicação

### 1. Problema: qual o problema estamos tentando resolver?

A dificuldade de pequenos produtores rurais em acompanhar as condições climáticas e identificar períodos de estiagem, que podem prejudicar plantações e comprometer a produção agrícola.

### 2. Público: para quem estamos criando?

Pequenos produtores rurais sem muita experiência que dependem das condições climáticas para planejar suas atividades agrícolas.

### 3. Solução: o que estamos propondo?

Um sistema que monitora informações climáticas de determinadas regiões, permitindo que pequenos produtores acompanhem a previsão de chuvas, identifiquem possíveis períodos de estiagem e recebam alertas para se preparar e planejar melhor o uso da água.

### 4. MVP: qual é o menor recorte dessa solução que podemos construir?

Uma aplicação web que permita cadastrar propriedades rurais, consultar informações climáticas por localização e apresentar um indicador simplificado de risco de estiagem, com base na quantidade de chuva registrada e prevista para a região.

O sistema também disponibilizará um histórico de informações climáticas para auxiliar o produtor no acompanhamento das condições da sua propriedade.

---

## Precisamos ter

1. Cadastro de produtores e propriedades rurais;
2. Consulta de informações climáticas por cidade ou localização, utilizando uma API externa;
3. Exibição da previsão de chuva e temperatura;
4. Cálculo de um indicador simplificado de risco de estiagem (baixo, moderado ou alto);
5. Dashboard com informações climáticas e indicadores de risco;
6. Histórico de consultas e condições climáticas;
7. Alertas visuais quando houver condições que indiquem risco de estiagem;
8. Back-end em Java com Spring Boot;
9. Front-end em React.js;
10. Banco de dados PostgreSQL para armazenar produtores, propriedades e históricos climáticos.

## Podemos deixar para depois

1. Aplicativo mobile;
2. Notificações automáticas por WhatsApp ou SMS;
3. Integração com sensores físicos de umidade do solo (Arduino no Tinkercad com sensor de umidade);
4. Análise específica para diferentes culturas agrícolas;
5. Recomendações personalizadas de irrigação;
6. Previsões de estiagem utilizando inteligência artificial;
7. Integração com dados de satélite.

---

## Pesquisas

### 1. Como obter informações climáticas?

Pesquisar APIs meteorológicas que disponibilizem informações de precipitação, temperatura e previsão do tempo para diferentes localidades.

### 2. Como identificar o risco de estiagem?

Definir critérios para classificar o risco com base na quantidade de chuva acumulada, previsão de precipitação e quantidade de dias sem chuva.

### 3. Como integrar a API com o sistema?

Utilizar o Spring Boot para realizar requisições à API externa, processar as informações recebidas e disponibilizá-las ao React por meio de endpoints REST.

### 4. Como organizar o banco de dados?

Utilizar PostgreSQL para armazenar os dados dos produtores, propriedades rurais, localidades e históricos de consultas climáticas.

### 5. Como apresentar as informações ao produtor?

Utilizar componentes e gráficos no React para apresentar indicadores climáticos, histórico de precipitação e níveis de risco de estiagem.

---

## Sobre a classificação de risco de estiagem

*Espaço para definir os critérios de classificação de risco baixo, moderado e alto.*

## Sobre a organização das stacks

*Espaço para definir as responsabilidades do Front-end, Back-end e Banco de Dados.*
