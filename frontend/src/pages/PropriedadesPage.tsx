import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, MapPin, Trash2, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import MapaPropriedade from '../components/MapaPropriedade';
import { obterProdutorLogado } from '../services/produtorService';
import {
  criarPropriedade,
  excluirPropriedade,
  listarPropriedades,
} from '../services/propriedadeService';
import {
  criarPlantacao,
  listarCulturas,
  listarPlantacoes,
} from '../services/plantacaoService';
import type { Cultura, Plantacao, Propriedade } from '../types/pluvia';

const STORAGE_PROP_ATIVA = 'pluvia_propriedade_ativa';

const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
];

export function PropriedadesPage() {
  const produtor = obterProdutorLogado();

  const [propriedades, setPropriedades] = useState<Propriedade[]>([]);
  const [plantacoes, setPlantacoes] = useState<Plantacao[]>([]);
  const [culturas, setCulturas] = useState<Cultura[]>([]);
  const [propriedadeAtivaId, setPropriedadeAtivaId] = useState<number | null>(() => {
    const salva = localStorage.getItem(STORAGE_PROP_ATIVA);
    return salva ? Number(salva) : null;
  });

  // Campos do formulário
  const [nome, setNome] = useState('');
  const [municipio, setMunicipio] = useState('Esteio');
  const [estado, setEstado] = useState('RS');
  const [latitude, setLatitude] = useState(-29.8524);
  const [longitude, setLongitude] = useState(-51.1845);
  const [areaTotalHectares, setAreaTotalHectares] = useState('');
  const [idCulturaSelecionada, setIdCulturaSelecionada] = useState('');

  const [carregandoDados, setCarregandoDados] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  async function carregarTudo() {
    setCarregandoDados(true);
    try {
      const [todasProps, todasPlantacoes, todasCulturas] = await Promise.all([
        listarPropriedades(),
        listarPlantacoes(),
        listarCulturas(),
      ]);

      const minhasProps = produtor
        ? todasProps.filter((p) => {
            const idProd =
              p.produtor && 'idProdutor' in p.produtor
                ? p.produtor.idProdutor
                : undefined;
            return idProd === produtor.idProdutor;
          })
        : todasProps;

      setPropriedades(minhasProps);
      setPlantacoes(todasPlantacoes);
      setCulturas(todasCulturas);

      if (minhasProps.length > 0) {
        const existeAtiva = minhasProps.some(
          (p) => p.idPropriedade === propriedadeAtivaId
        );
        if (!existeAtiva && minhasProps[0].idPropriedade) {
          selecionarPropriedadeAtiva(minhasProps[0].idPropriedade);
        }
      }
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : 'Erro ao carregar propriedades.'
      );
    } finally {
      setCarregandoDados(false);
    }
  }

  useEffect(() => {
    carregarTudo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selecionarPropriedadeAtiva(id: number) {
    setPropriedadeAtivaId(id);
    localStorage.setItem(STORAGE_PROP_ATIVA, String(id));
  }

  function obterCulturasDaPropriedade(idProp?: number): string {
    if (!idProp) return '';
    const vinculadas = plantacoes.filter((pl) => {
      const id =
        pl.propriedade && 'idPropriedade' in pl.propriedade
          ? pl.propriedade.idPropriedade
          : undefined;
      return id === idProp;
    });

    if (vinculadas.length === 0) return 'Sem cultura cadastrada';

    return vinculadas
      .map((pl) => ('nome' in pl.cultura ? pl.cultura.nome : 'Cultura'))
      .join(', ');
  }

  async function handleSalvar(e: FormEvent) {
    e.preventDefault();
    setErro('');
    setSucesso('');

    if (!produtor) {
      setErro('Sessão expirada. Faça login novamente.');
      return;
    }

    const areaNumero = Number(areaTotalHectares);
    if (!nome.trim() || !municipio.trim() || !estado || areaNumero <= 0) {
      setErro('Preencha o nome, município, estado e uma área válida.');
      return;
    }

    setSalvando(true);
    try {
      const novaProp = await criarPropriedade({
        nome: nome.trim(),
        municipio: municipio.trim(),
        estado: estado.trim().toUpperCase(),
        latitude,
        longitude,
        areaTotalHectares: areaNumero,
        moduloFiscalHectares: 20,
        produtor: { idProdutor: produtor.idProdutor },
      });

      if (idCulturaSelecionada && novaProp.idPropriedade) {
        await criarPlantacao({
          area_ocupada_hectares: areaNumero,
          cultura: { idCultura: Number(idCulturaSelecionada) },
          propriedade: { idPropriedade: novaProp.idPropriedade },
        });
      }

      if (novaProp.idPropriedade) {
        selecionarPropriedadeAtiva(novaProp.idPropriedade);
      }

      setNome('');
      setAreaTotalHectares('');
      setIdCulturaSelecionada('');
      setSucesso('Propriedade cadastrada com sucesso!');
      await carregarTudo();
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : 'Não foi possível salvar a propriedade.'
      );
    } finally {
      setSalvando(false);
    }
  }

  async function handleExcluir(id?: number) {
    if (!id) return;
    if (!window.confirm('Deseja realmente excluir esta propriedade?')) return;

    try {
      await excluirPropriedade(id);
      await carregarTudo();
    } catch (err) {
      setErro(
        err instanceof Error
          ? err.message
          : 'Não foi possível excluir (verifique se há plantações vinculadas).'
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#EDF7F2] text-[#063B25]">
      <Navbar
        propriedades={propriedades}
        propriedadeAtivaId={propriedadeAtivaId}
        onSelecionarPropriedade={selecionarPropriedadeAtiva}
      />

      <main className="pluvia-container">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Propriedades</h1>

        <div className="grid-duas-colunas">
          {/* Coluna Esquerda: Lista de Propriedades */}
          <section className="pluvia-card">
            <h2 className="text-lg font-bold mb-4">Minhas propriedades</h2>

            {carregandoDados ? (
              <div className="py-12 flex items-center justify-center text-emerald-700 gap-2">
                <Loader2 className="animate-spin" size={20} />
                <span>Carregando propriedades...</span>
              </div>
            ) : propriedades.length === 0 ? (
              <div className="py-10 text-center text-sm text-emerald-800/75 bg-emerald-50/50 rounded-2xl p-6">
                Você ainda não cadastrou nenhuma propriedade. Use o mapa ao lado
                para adicionar a primeira!
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {propriedades.map((prop) => {
                  const emUso = prop.idPropriedade === propriedadeAtivaId;
                  return (
                    <div
                      key={prop.idPropriedade}
                      className={`rounded-2xl border p-4 flex items-center justify-between gap-4 transition ${
                        emUso
                          ? 'border-emerald-400 bg-emerald-50/50'
                          : 'border-emerald-100 bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <h3 className="font-bold text-base text-[#063B25] truncate">
                          {prop.nome}
                        </h3>
                        <p className="text-xs text-emerald-800 flex items-center gap-1 mt-0.5">
                          <MapPin size={13} className="shrink-0" />
                          <span className="truncate">
                            {prop.municipio}, {prop.estado}
                          </span>
                        </p>
                        <p className="text-xs text-emerald-700/80 mt-1">
                          {prop.areaTotalHectares} hectares ·{' '}
                          {obterCulturasDaPropriedade(prop.idPropriedade)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {emUso ? (
                          <span className="inline-flex items-center gap-1.5 bg-[#D4EFE2] text-[#063B25] font-semibold text-xs px-3.5 py-2 rounded-xl">
                            <Check size={14} /> Em uso
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              prop.idPropriedade &&
                              selecionarPropriedadeAtiva(prop.idPropriedade)
                            }
                            className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#063B25] font-semibold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
                          >
                            Usar esta
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleExcluir(prop.idPropriedade)}
                          title="Excluir propriedade"
                          className="p-2 text-emerald-700/60 hover:text-red-600 rounded-lg transition cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Coluna Direita: Formulário + Mapa */}
          <section className="pluvia-card">
            <h2 className="text-lg font-bold mb-4">Nova propriedade</h2>

            <form onSubmit={handleSalvar}>
              <div className="pluvia-field">
                <label htmlFor="nome-prop">Nome da propriedade</label>
                <input
                  id="nome-prop"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Sítio Boa Vista"
                  required
                  className="pluvia-input"
                />
              </div>

              {/* Mapa Leaflet + Nominatim */}
              <div className="pluvia-field">
                <label>Localização no mapa</label>
                <MapaPropriedade
                  latitude={latitude}
                  longitude={longitude}
                  onAlterarCoordenadas={(lat, lon) => {
                    setLatitude(lat);
                    setLongitude(lon);
                  }}
                  onSugerirEndereco={(munSugerido, ufSugerida) => {
                    if (munSugerido) setMunicipio(munSugerido);
                    if (ufSugerida && ufSugerida.length === 2) {
                      setEstado(ufSugerida.toUpperCase());
                    }
                  }}
                />
              </div>

              <div className="pluvia-row-2">
                <div className="pluvia-field">
                  <label htmlFor="cidade-prop">Cidade (sugerida pelo mapa)</label>
                  <input
                    id="cidade-prop"
                    type="text"
                    value={municipio}
                    onChange={(e) => setMunicipio(e.target.value)}
                    required
                    className="pluvia-input"
                  />
                </div>

                <div className="pluvia-field">
                  <label htmlFor="estado-prop">Estado</label>
                  <select
                    id="estado-prop"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                    className="pluvia-select"
                  >
                    {UFS.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pluvia-field">
                <label htmlFor="area-prop">Área (hectares)</label>
                <input
                  id="area-prop"
                  type="number"
                  step="0.01"
                  min="0.1"
                  value={areaTotalHectares}
                  onChange={(e) => setAreaTotalHectares(e.target.value)}
                  placeholder="Ex.: 5"
                  required
                  className="pluvia-input"
                />
              </div>

              <div className="pluvia-field">
                <label htmlFor="cultura-prop">
                  O que você planta?{' '}
                  <span className="font-normal text-emerald-700/70">(opcional)</span>
                </label>
                <select
                  id="cultura-prop"
                  value={idCulturaSelecionada}
                  onChange={(e) => setIdCulturaSelecionada(e.target.value)}
                  className="pluvia-select"
                >
                  <option value="">Selecione uma cultura...</option>
                  {culturas.map((cultura) => (
                    <option key={cultura.idCultura} value={cultura.idCultura}>
                      {cultura.nome} (Kc {cultura.kcReferencia})
                    </option>
                  ))}
                </select>
              </div>

              {erro && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-3 mb-3">
                  {erro}
                </p>
              )}

              {sucesso && (
                <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-3">
                  {sucesso}
                </p>
              )}

              <button
                type="submit"
                disabled={salvando}
                className="pluvia-btn-primary"
              >
                {salvando ? 'Salvando...' : 'Salvar propriedade'}
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

export default PropriedadesPage;