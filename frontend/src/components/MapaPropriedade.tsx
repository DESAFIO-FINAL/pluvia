import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { Search, Loader2 } from 'lucide-react';
import {
  buscarEnderecoPorCoordenadas,
  buscarLocalidade,
  type SugestaoLocalidade,
} from '../services/nominatimService';

// Corrige o ícone padrão do Leaflet no bundler (Vite)
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface MapaPropriedadeProps {
  latitude: number;
  longitude: number;
  onAlterarCoordenadas: (lat: number, lon: number) => void;
  onSugerirEndereco: (municipio: string, estado: string) => void;
}

function AtualizarCentroMapa({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], map.getZoom());
  }, [lat, lon, map]);
  return null;
}

function EventosMapa({
  onSelecionarPonto,
}: {
  onSelecionarPonto: (lat: number, lon: number) => void;
}) {
  useMapEvents({
    click(e) {
      onSelecionarPonto(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export function MapaPropriedade({
  latitude,
  longitude,
  onAlterarCoordenadas,
  onSugerirEndereco,
}: MapaPropriedadeProps) {
  const [termoBusca, setTermoBusca] = useState('');
  const [sugestoes, setSugestoes] = useState<SugestaoLocalidade[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [identificandoLocal, setIdentificandoLocal] = useState(false);
  const [erroMapa, setErroMapa] = useState('');

  async function handleBuscarTexto() {
    if (termoBusca.trim().length < 3) return;
    setBuscando(true);
    setErroMapa('');
    try {
      const resultados = await buscarLocalidade(termoBusca);
      setSugestoes(resultados);
      if (resultados.length === 0) {
        setErroMapa('Nenhum local encontrado para essa busca.');
      }
    } catch (err) {
      setErroMapa(err instanceof Error ? err.message : 'Erro ao buscar local.');
    } finally {
      setBuscando(false);
    }
  }

  function handleEscolherSugestao(item: SugestaoLocalidade) {
    setSugestoes([]);
    setTermoBusca(item.displayName.split(',')[0]);
    onAlterarCoordenadas(item.latitude, item.longitude);
    if (item.municipio || item.estado) {
      onSugerirEndereco(item.municipio, item.estado);
    }
  }

  async function handleMoverPino(novaLat: number, novoLon: number) {
    const latArredondada = Number(novaLat.toFixed(6));
    const lonArredondada = Number(novoLon.toFixed(6));
    onAlterarCoordenadas(latArredondada, lonArredondada);

    setIdentificandoLocal(true);
    setErroMapa('');
    try {
      const endereco = await buscarEnderecoPorCoordenadas(
        latArredondada,
        lonArredondada
      );
      if (endereco.municipio || endereco.estado) {
        onSugerirEndereco(endereco.municipio, endereco.estado);
      }
    } catch {
      // Se o reverse geocoding falhar, mantém as coordenadas sem travar o cadastro
    } finally {
      setIdentificandoLocal(false);
    }
  }

  return (
    <div className="space-y-2">
      {/* Barra de busca no Nominatim */}
      <div className="relative">
        <div className="flex gap-1.5">
          <input
            type="text"
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleBuscarTexto();
              }
            }}
            placeholder="Buscar município ou região no mapa..."
            className="w-full rounded-xl border border-emerald-200 px-3 py-2 text-sm text-[#063B25] focus:border-[#063B25] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleBuscarTexto}
            disabled={buscando}
            className="shrink-0 flex items-center justify-center rounded-xl bg-emerald-100 hover:bg-emerald-200 text-[#063B25] px-3 py-2 text-sm font-medium transition cursor-pointer disabled:opacity-60"
            title="Buscar no mapa"
          >
            {buscando ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
          </button>
        </div>

        {sugestoes.length > 0 && (
          <ul className="absolute z-[1000] mt-1 w-full bg-white border border-emerald-200 rounded-xl shadow-lg max-h-44 overflow-y-auto text-xs">
            {sugestoes.map((item, idx) => (
              <li key={`${item.latitude}-${item.longitude}-${idx}`}>
                <button
                  type="button"
                  onClick={() => handleEscolherSugestao(item)}
                  className="w-full text-left px-3 py-2 hover:bg-emerald-50 text-[#063B25] border-b border-emerald-50 last:border-none cursor-pointer"
                >
                  {item.displayName}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Mapa interativo */}
      <div className="h-52 w-full rounded-xl overflow-hidden border border-emerald-200 relative z-0">
        <MapContainer
          center={[latitude, longitude]}
          zoom={11}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <AtualizarCentroMapa lat={latitude} lon={longitude} />
          <EventosMapa onSelecionarPonto={handleMoverPino} />
          <Marker
            position={[latitude, longitude]}
            draggable
            eventHandlers={{
              dragend(e) {
                const marcador = e.target as L.Marker;
                const pos = marcador.getLatLng();
                handleMoverPino(pos.lat, pos.lng);
              },
            }}
          />
        </MapContainer>
      </div>

      {/* Rodapé informativo de coordenadas */}
      <div className="flex items-center justify-between text-[11px] text-emerald-800/80">
        <span>
          Lat: <strong>{latitude.toFixed(5)}</strong> · Lon:{' '}
          <strong>{longitude.toFixed(5)}</strong>
        </span>
        {identificandoLocal ? (
          <span className="flex items-center gap-1 text-emerald-700">
            <Loader2 size={12} className="animate-spin" /> Identificando município...
          </span>
        ) : (
          <span>Clique ou arraste o pino para ajustar</span>
        )}
      </div>

      {erroMapa && <p className="text-xs text-red-600">{erroMapa}</p>}
    </div>
  );
}

export default MapaPropriedade;