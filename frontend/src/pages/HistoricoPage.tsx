import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Loader2, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import GraficoClima from '../components/GraficoClima';
import { obterProdutorLogado } from '../services/produtorService';
import { listarPropriedades } from '../services/propriedadeService';
import { listarPlantacoes } from '../services/plantacaoService';
import {
  listarHistoricoPropriedade,
  sincronizarHistoricoPassado,
} from '../services/climaService';
import { listarCalculosHidricos } from '../services/calculoService';
import type {
  CalculoHidrico,
  HistoricoClimatico,
  Plantacao,
  Propriedade,
} from '../types/pluvia';

const STORAGE_PROP_ATIVA = 'pluvia_propriedade_ativa';

function formatarDataIso(data: Date): string {
  return data.toISOString().split('T')[0];
}

function formatarDataExtenso(dataValor: string): string {
  const apenasData = dataValor.split('T')[0];
  const [ano, mes, dia] = apenasData.split('-').map(Number);
  if (!ano || !mes || !dia) return apenasData;
  const data = new Date(ano, mes - 1, dia);
  return data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
}

export function HistoricoPage() {
  const produtor = obterProdutorLogado();

  const [propriedades, setPropriedades] = useState<Propriedade[]>([]);
  const [plantacoes, setPlantacoes] = useState<Plantacao[]>([]);
  const [propriedadeAtivaId, setPropriedadeAtivaId] = useState<number | null>(() => {
    const salva = localStorage.getItem(STORAGE_PROP_ATIVA);
    return salva ? Number(salva) : null;
  });

  const [diasFiltro, setDiasFiltro] = useState<7 | 14 | 30>(30);
  const [historicoClima, setHistoricoClima] = useState<HistoricoClimatico[]>([]);
  const [calculos, setCalculos] = useState<CalculoHidrico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [sincronizando, setSincronizando] = useState(false);
  const [erro, setErro] = useState('');

  const propriedadeAtiva = useMemo(
    () => propriedades.find((p) => p.idPropriedade === propriedadeAtivaId) ?? null,
    [propriedades, propriedadeAtivaId]
  );

  function selecionarPropriedadeAtiva(id: number) {
    setPropriedadeAtivaId(id);
    localStorage.setItem(STORAGE_PROP_ATIVA, String(id));
  }

  useEffect(() => {
    async function carregarBase() {
      try {
        const [todasProps, todasPlantacoes, todosCalculos] = await Promise.all([
          listarPropriedades(),
          listarPlantacoes(),
          listarCalculosHidricos(),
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
        setCalculos(todosCalculos);

        if (minhasProps.length > 0) {
          const existeAtiva = minhasProps.some(
            (p) => p.idPropriedade === propriedadeAtivaId
          );
          if (!existeAtiva && minhasProps[0].idPropriedade) {
            selecionarPropriedadeAtiva(minhasProps[0].idPropriedade);
          }
        }
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao carregar histórico.');
      } finally {
        setCarregando(false);
      }
    }

    carregarBase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    async function carregarClimaPeriodo() {
      if (!propriedadeAtivaId) return;
      setCarregando(true);
      setErro('');

      const hoje = new Date();
      const inicio = new Date();
      inicio.setDate(hoje.getDate() - (diasFiltro - 1));

      try {
        const registros = await listarHistoricoPropriedade(
          propriedadeAtivaId,
          formatarDataIso(inicio),
          formatarDataIso(hoje)
        );
        setHistoricoClima(registros);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro ao buscar clima.');
      } finally {
        setCarregando(false);
      }
    }

    carregarClimaPeriodo();
  }, [propriedadeAtivaId, diasFiltro]);

  async function handleSincronizarPassado() {
    if (!propriedadeAtivaId) return;
    setSincronizando(true);
    setErro('');

    const hoje = new Date();
    const inicio = new Date();
    inicio.setDate(hoje.getDate() - (diasFiltro - 1));

    try {
      const atualizado = await sincronizarHistoricoPassado(
        propriedadeAtivaId,
        formatarDataIso(inicio),
        formatarDataIso(hoje)
      );
      setHistoricoClima(atualizado);
    } catch (err) {
      setErro(
        err instanceof Error ? err.message : 'Erro ao sincronizar histórico climático.'
      );
    } finally {
      setSincronizando(false);
    }
  }

  const totalChuvaPeriodo = useMemo(
    () => historicoClima.reduce((acc, item) => acc + (item.precipitacaoMm || 0), 0),
    [historicoClima]
  );

  const registrosOrdenadosDesc = useMemo(
    () => [...historicoClima].sort((a, b) => b.dataRegistro.localeCompare(a.dataRegistro)),
    [historicoClima]
  );

  const calculosDaPropriedade = useMemo(() => {
    const idsPlantacoesProp = new Set(
      plantacoes
        .filter((pl) => {
          const idProp =
            pl.propriedade && 'idPropriedade' in pl.propriedade
              ? pl.propriedade.idPropriedade
              : undefined;
          return idProp === propriedadeAtivaId;
        })
        .map((pl) => pl.idPlantacao)
    );

    return calculos
      .filter((c) => idsPlantacoesProp.has(c.plantacao?.idPlantacao))
      .sort((a, b) => b.idCalculo - a.idCalculo);
  }, [calculos, plantacoes, propriedadeAtivaId]);

  return (
    <div className="min-h-screen bg-[#EDF7F2] text-[#063B25]">
      <Navbar
        propriedades={propriedades}
        propriedadeAtivaId={propriedadeAtivaId}
        onSelecionarPropriedade={selecionarPropriedadeAtiva}
      />

      <main className="pluvia-container space-y-6">
        {/* Cabeçalho + Seletor 7 / 14 / 30 dias */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Histórico</h1>
            <p className="text-sm text-emerald-800 mt-0.5">
              {propriedadeAtiva ? propriedadeAtiva.nome : 'Nenhuma propriedade selecionada'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSincronizarPassado}
              disabled={sincronizando || !propriedadeAtivaId}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 border border-emerald-200 text-[#063B25] text-xs font-semibold px-4 py-2 rounded-full transition cursor-pointer disabled:opacity-60"
            >
              <RefreshCw size={14} className={sincronizando ? 'animate-spin' : ''} />
              {sincronizando ? 'Atualizando...' : 'Atualizar dados'}
            </button>

            <div className="bg-white rounded-full p-1 border border-emerald-100 shadow-xs flex items-center gap-2">
              {([7, 14, 30] as const).map((dias) => (
                <button
                  key={dias}
                  type="button"
                  onClick={() => setDiasFiltro(dias)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    diasFiltro === dias
                      ? 'bg-[#063B25] text-white'
                      : 'text-[#063B25] hover:bg-emerald-50'
                  }`}
                >
                  {dias} dias
                </button>
              ))}
            </div>
          </div>
        </div>

        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-4">
            {erro}
          </div>
        )}

        {!propriedadeAtiva && !carregando ? (
          <div className="pluvia-card text-center">
            <p className="text-sm text-emerald-800 mb-3">
              Cadastre uma propriedade primeiro para acompanhar o histórico climático.
            </p>
            <Link
              to="/propriedades"
              className="inline-block bg-[#063B25] text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
            >
              Ir para Propriedades
            </Link>
          </div>
        ) : (
          <>
            {/* Gráfico de chuva no período */}
            <section className="pluvia-card">
              <h2 className="text-base font-bold mb-4">
                Chuva nos últimos {diasFiltro} dias
              </h2>

              {carregando ? (
                <div className="h-52 flex items-center justify-center text-emerald-700 gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span className="text-sm">Carregando dados climáticos...</span>
                </div>
              ) : (
                <>
                  <GraficoClima dados={historicoClima} altura={230} />
                  <p className="text-xs text-emerald-900 mt-3">
                    Choveu <strong>{Math.round(totalChuvaPeriodo)} mm</strong> em{' '}
                    {diasFiltro} dias.
                  </p>
                </>
              )}
            </section>

            {/* Grid inferior: Condições de cada dia + Consultas anteriores */}
            <div className="grid-duas-colunas">
              {/* Condições diárias */}
              <section className="pluvia-card">
                <h2 className="text-base font-bold mb-4">Condições de cada dia</h2>

                <div className="max-h-80 overflow-y-auto pr-2">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="text-emerald-700/80 border-b border-emerald-100 sticky top-0 bg-white">
                      <tr>
                        <th className="py-2.5 pr-3 font-medium">Dia</th>
                        <th className="py-2.5 px-3 font-medium">Chuva</th>
                        <th className="py-2.5 px-3 font-medium">Mínima</th>
                        <th className="py-2.5 pl-3 font-medium">Máxima</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-50">
                      {registrosOrdenadosDesc.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-emerald-800/70">
                            Nenhum registro encontrado. Clique em &ldquo;Atualizar dados&rdquo;.
                          </td>
                        </tr>
                      ) : (
                        registrosOrdenadosDesc.map((reg) => (
                          <tr key={reg.id} className="hover:bg-emerald-50/40">
                            <td className="py-2.5 pr-3 font-semibold text-[#063B25]">
                              {formatarDataExtenso(reg.dataRegistro)}
                            </td>
                            <td className="py-2.5 px-3 text-emerald-900">
                              {Math.round(reg.precipitacaoMm)} mm
                            </td>
                            <td className="py-2.5 px-3 text-emerald-800">
                              {Math.round(reg.temperaturaMin)} °C
                            </td>
                            <td className="py-2.5 pl-3 text-emerald-800">
                              {Math.round(reg.temperaturaMax)} °C
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Consultas anteriores (Cálculos Hídricos) */}
              <section className="pluvia-card">
                <h2 className="text-base font-bold">Consultas anteriores</h2>
                <p className="text-xs text-emerald-800/75 mb-4">
                  O que o Pluvia mostrou em cada análise hídrica.
                </p>

                <div className="max-h-80 overflow-y-auto pr-2">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="text-emerald-700/80 border-b border-emerald-100 sticky top-0 bg-white">
                      <tr>
                        <th className="py-2.5 pr-3 font-medium">Dia</th>
                        <th className="py-2.5 px-3 font-medium">Status</th>
                        <th className="py-2.5 px-3 font-medium">Déficit</th>
                        <th className="py-2.5 pl-3 font-medium text-right">Água a guardar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-50">
                      {calculosDaPropriedade.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-emerald-800/70">
                            Nenhuma análise hídrica registrada ainda para esta propriedade.
                          </td>
                        </tr>
                      ) : (
                        calculosDaPropriedade.map((calc) => {
                          const riscoAlto = calc.deficitMm > 15;
                          const riscoModerado = calc.deficitMm > 0 && calc.deficitMm <= 15;

                          return (
                            <tr key={calc.idCalculo} className="hover:bg-emerald-50/40">
                              <td className="py-2.5 pr-3 font-semibold text-[#063B25]">
                                {formatarDataExtenso(calc.dataCalculo)}
                              </td>
                              <td className="py-2.5 px-3">
                                {riscoAlto ? (
                                  <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 border border-red-200 px-2.5 py-0.5 rounded-full font-semibold whitespace-nowrap">
                                    <AlertTriangle size={12} /> Risco alto
                                  </span>
                                ) : riscoModerado ? (
                                  <span className="inline-flex items-center gap-1 bg-[#FDE68A] text-[#78350F] border border-amber-300 px-2.5 py-0.5 rounded-full font-semibold whitespace-nowrap">
                                    <AlertTriangle size={12} /> Risco moderado
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 bg-[#D1FAE5] text-[#065F46] border border-emerald-300 px-2.5 py-0.5 rounded-full font-semibold whitespace-nowrap">
                                    <CheckCircle2 size={12} /> Risco baixo
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-emerald-900 whitespace-nowrap">
                                {calc.deficitMm.toFixed(1)} mm
                              </td>
                              <td className="py-2.5 pl-3 text-right font-semibold text-[#063B25] whitespace-nowrap">
                                {Math.round(calc.volumeLitros).toLocaleString('pt-BR')} L
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default HistoricoPage;