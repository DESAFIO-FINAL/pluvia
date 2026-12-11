export interface SugestaoLocalidade {
  displayName: string;
  latitude: number;
  longitude: number;
  municipio: string;
  estado: string;
}

interface NominatimAddress {
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  county?: string;
  state?: string;
  'ISO3166-2-lvl4'?: string;
}

interface NominatimItem {
  display_name: string;
  lat: string;
  lon: string;
  address?: NominatimAddress;
}

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org';
const INTERVALO_MINIMO_MS = 1100;

let ultimaRequisicaoTimestamp = 0;

async function aguardarRateLimit(): Promise<void> {
  const agora = Date.now();
  const tempoDecorrido = agora - ultimaRequisicaoTimestamp;

  if (tempoDecorrido < INTERVALO_MINIMO_MS) {
    const espera = INTERVALO_MINIMO_MS - tempoDecorrido;
    await new Promise((resolve) => setTimeout(resolve, espera));
  }

  ultimaRequisicaoTimestamp = Date.now();
}

function extrairMunicipioEstado(address?: NominatimAddress): {
  municipio: string;
  estado: string;
} {
  if (!address) {
    return { municipio: '', estado: '' };
  }

  const municipio =
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.county ||
    '';

  // Ex: "BR-RS" -> "RS"
  const isoUf = address['ISO3166-2-lvl4'];
  const estado = isoUf?.startsWith('BR-')
    ? isoUf.replace('BR-', '')
    : address.state || '';

  return { municipio, estado };
}

export async function buscarLocalidade(
  consulta: string
): Promise<SugestaoLocalidade[]> {
  const termo = consulta.trim();
  if (termo.length < 3) return [];

  await aguardarRateLimit();

  const params = new URLSearchParams({
    q: termo,
    format: 'json',
    addressdetails: '1',
    countrycodes: 'br',
    limit: '5',
  });

  const resposta = await fetch(`${NOMINATIM_BASE}/search?${params.toString()}`, {
    headers: {
      'Accept-Language': 'pt-BR',
    },
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível buscar a localidade no mapa.');
  }

  const resultados = (await resposta.json()) as NominatimItem[];

  return resultados.map((item) => {
    const { municipio, estado } = extrairMunicipioEstado(item.address);
    return {
      displayName: item.display_name,
      latitude: Number(item.lat),
      longitude: Number(item.lon),
      municipio,
      estado,
    };
  });
}

export async function buscarEnderecoPorCoordenadas(
  latitude: number,
  longitude: number
): Promise<{ municipio: string; estado: string; displayName: string }> {
  await aguardarRateLimit();

  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    format: 'json',
    addressdetails: '1',
  });

  const resposta = await fetch(`${NOMINATIM_BASE}/reverse?${params.toString()}`, {
    headers: {
      'Accept-Language': 'pt-BR',
    },
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível identificar o município desta coordenada.');
  }

  const item = (await resposta.json()) as NominatimItem;
  const { municipio, estado } = extrairMunicipioEstado(item.address);

  return {
    municipio,
    estado,
    displayName: item.display_name || '',
  };
}