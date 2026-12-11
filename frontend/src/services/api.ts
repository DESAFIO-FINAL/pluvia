export const API_URL = 'http://localhost:8080';

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const resposta = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!resposta.ok) {
    let mensagemErro = `Erro na requisição (${resposta.status})`;
    try {
      const dadosErro = await resposta.json();
      if (dadosErro?.erro) {
        mensagemErro = dadosErro.erro;
      }
    } catch {
      // Resposta sem corpo JSON
    }
    throw new Error(mensagemErro);
  }

  if (resposta.status === 204) {
    return undefined as T;
  }

  return resposta.json() as Promise<T>;
}