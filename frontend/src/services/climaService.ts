import { apiFetch } from './api';
import type { HistoricoClimatico } from '../types/pluvia';

export async function listarHistoricoPropriedade(
  idPropriedade: number,
  inicio?: string,
  fim?: string
): Promise<HistoricoClimatico[]> {
  const params = new URLSearchParams();
  if (inicio) params.set('inicio', inicio);
  if (fim) params.set('fim', fim);

  const query = params.toString() ? `?${params.toString()}` : '';
  return apiFetch<HistoricoClimatico[]>(
    `/historicos-climaticos/propriedade/${idPropriedade}${query}`
  );
}

export async function sincronizarPrevisaoPropriedade(
  idPropriedade: number,
  dias = 7
): Promise<HistoricoClimatico[]> {
  const params = new URLSearchParams({ dias: String(dias) });
  return apiFetch<HistoricoClimatico[]>(
    `/historicos-climaticos/sincronizar/${idPropriedade}?${params.toString()}`,
    {
      method: 'POST',
    }
  );
}

export async function sincronizarHistoricoPassado(
  idPropriedade: number,
  inicio: string,
  fim: string
): Promise<HistoricoClimatico[]> {
  const params = new URLSearchParams({ inicio, fim });
  return apiFetch<HistoricoClimatico[]>(
    `/historicos-climaticos/sincronizar-historico/${idPropriedade}?${params.toString()}`,
    {
      method: 'POST',
    }
  );
}