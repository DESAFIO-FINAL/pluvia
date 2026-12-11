import { apiFetch } from './api';
import type { Produtor } from '../types/pluvia';

export interface CriarProdutorPayload {
  nome: string;
  email: string;
  senha: string;
  numTel: string;
}

export interface LoginPayload {
  email: string;
  senha: string;
}

const STORAGE_KEY = 'pluvia_produtor';

export async function loginProdutor(dados: LoginPayload): Promise<Produtor> {
  const produtor = await apiFetch<Produtor>('/produtores/login', {
    method: 'POST',
    body: JSON.stringify(dados),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(produtor));
  return produtor;
}

export async function cadastrarProdutor(
  dados: CriarProdutorPayload
): Promise<Produtor> {
  return apiFetch<Produtor>('/produtores', {
    method: 'POST',
    body: JSON.stringify(dados),
  });
}

export function obterProdutorLogado(): Produtor | null {
  const salvo = localStorage.getItem(STORAGE_KEY);
  if (!salvo) return null;
  try {
    return JSON.parse(salvo) as Produtor;
  } catch {
    return null;
  }
}

export function sairProdutor(): void {
  localStorage.removeItem(STORAGE_KEY);
}