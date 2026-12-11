export interface Produtor {
  idProdutor: number;
  nome: string;
  email: string;
  numTel: string;
}

export interface Propriedade {
  idPropriedade?: number;
  nome: string;
  municipio: string;
  estado: string;
  latitude: number;
  longitude: number;
  areaTotalHectares: number;
  moduloFiscalHectares?: number;
  produtor?: Produtor | { idProdutor: number };
}

export interface Cultura {
  idCultura: number;
  nome: string;
  kcReferencia: number;
}

export interface Plantacao {
  idPlantacao?: number;
  area_ocupada_hectares: number;
  cultura: Cultura | { idCultura: number };
  propriedade: Propriedade | { idPropriedade: number };
}

export interface HistoricoClimatico {
  id: number;
  dataRegistro: string;
  precipitacaoMm: number;
  et0: number;
  temperaturaMax: number;
  temperaturaMin: number;
  umidadeSolo: number | null;
  propriedade?: Propriedade;
}

export interface CalculoHidrico {
  idCalculo: number;
  dataCalculo: string;
  periodoDias: number;
  deficitMm: number;
  volumeLitros: number;
  margemSeguranca: number;
  kcUtilizado: number;
  coeficienteChuvaEfetiva: number;
  plantacao: Plantacao;
}

export interface ResultadoAnaliseHidricaDTO {
  calculo: CalculoHidrico;
  nivelRisco: 'BAIXO' | 'MODERADO' | 'ALTO';
  diasSecosConsecutivos: number;
  mensagemRecomendacao: string;
}