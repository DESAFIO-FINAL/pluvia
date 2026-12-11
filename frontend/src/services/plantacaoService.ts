import { apiFetch } from './api';
import type { Cultura, Plantacao } from '../types/pluvia';

export async function listarCulturas(): Promise<Cultura[]> {
  return apiFetch<Cultura[]>('/culturas');
}

export async function listarPlantacoes(): Promise<Plantacao[]> {
  return apiFetch<Plantacao[]>('/plantacoes');
}

export async function criarPlantacao(plantacao: Plantacao): Promise<Plantacao> {
  return apiFetch<Plantacao>('/plantacoes', {
    method: 'POST',
    body: JSON.stringify(plantacao),
  });
}

export async function excluirPlantacao(id: number): Promise<void> {
  return apiFetch<void>(`/plantacoes/${id}`, {
    method: 'DELETE',
  });
}