import { apiFetch } from './api';
import type {
  CalculoHidrico,
  ResultadoAnaliseHidricaDTO,
} from '../types/pluvia';

export async function processarCalculoHidrico(
  idPlantacao: number,
  inicio: string,
  fim: string
): Promise<ResultadoAnaliseHidricaDTO> {
  const params = new URLSearchParams({
    idPlantacao: String(idPlantacao),
    inicio,
    fim,
  });

  return apiFetch<ResultadoAnaliseHidricaDTO>(
    `/calculos-hidricos/processar?${params.toString()}`,
    {
      method: 'POST',
    }
  );
}

export async function listarCalculosHidricos(): Promise<CalculoHidrico[]> {
  return apiFetch<CalculoHidrico[]>('/calculos-hidricos');
}

export async function excluirCalculoHidrico(id: number): Promise<void> {
  return apiFetch<void>(`/calculos-hidricos/${id}`, {
    method: 'DELETE',
  });
}