import { apiFetch } from './api';
import type { Propriedade } from '../types/pluvia';

export async function listarPropriedades(): Promise<Propriedade[]> {
  return apiFetch<Propriedade[]>('/propriedades');
}

export async function buscarPropriedadePorId(id: number): Promise<Propriedade> {
  return apiFetch<Propriedade>(`/propriedades/${id}`);
}

export async function criarPropriedade(
  propriedade: Propriedade
): Promise<Propriedade> {
  return apiFetch<Propriedade>('/propriedades', {
    method: 'POST',
    body: JSON.stringify(propriedade),
  });
}

export async function excluirPropriedade(id: number): Promise<void> {
  return apiFetch<void>(`/propriedades/${id}`, {
    method: 'DELETE',
  });
}