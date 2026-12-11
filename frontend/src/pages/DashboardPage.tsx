import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CalendarOff,
  CheckCircle2,
  CloudRain,
  Droplets,
  Loader2,
  MapPin,
  Thermometer,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import GraficoClima from '../components/GraficoClima';
import { obterProdutorLogado } from '../services/produtorService';
import { listarPropriedades } from '../services/propriedadeService';
import { listarPlantacoes } from '../services/plantacaoService';
import {
  listarHistoricoPropriedade,
  sincronizarPrevisaoPropriedade,
} from '../services/climaService';
import { processarCalculoHidrico } from '../services/calculoService';
import type {
  HistoricoClimatico,
  Plantacao,
  Propriedade,
  ResultadoAnaliseHidricaDTO,
} from '../types/pluvia';

const STORAGE_PROP_ATIVA = 'pluvia_propriedade_ativa';

function formatarDataIso(data: Date): string {
  return data.toISOString().split('T')[0];
}

function resumirErroInterface(mensagem: string): string {
  if (
    mensagem.includes('uq_historico_propriedade_data') ||
    mensagem.includes('duplicar valor')
  ) {
    return 'Parte do histórico climático já estava salva no banco e houve conflito ao sincronizar novamente.';
  }
  return mensagem;
}

export function DashboardPage() {
  const produtor = obterProdutorLogado();

  const [propriedades, setPropriedades] = useState<Propriedade[]>([]);
  const [plantacoes, setPlantacoes] = useState<Plantacao[]>([]);
  const [propriedadeAtivaId, setPropriedadeAtivaId] = useState<number | null>(() => {
    const salva = localStorage.getItem(STORAGE_PROP_ATIVA);
    return salva ? Number(salva) : null;
  });

  const [analiseAtual, setAnaliseAtual] =
    useState<ResultadoAnaliseHidricaDTO | null>(null);
  const [previsao7Dias, setPrevisao7Dias] = useState<HistoricoClimatico[]>([]);
  const [ultimos14Dias, setUltimos14Dias] = useState<HistoricoClimatico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const propriedadeAtiva = useMemo(
    () => propriedades.find((p) => p.idPropriedade === propriedadeAtivaId) ?? null,
    [propriedades, propriedadeAtivaId]
  );

  const plantacaoDaPropriedade = useMemo(() => {
    if (!propriedadeAtivaId) return null;
    return (
      plantacoes.find((pl) => {
        const idProp =
          pl.propriedade && 'idPropriedade' in pl.propriedade
            ? pl.propriedade.idPropriedade
            : undefined;
        return idProp === propriedadeAtivaId;
      }) ?? null
    );
  }, [plantacoes, propriedadeAtivaId]);

  function selecionarPropriedadeAtiva(id: number) {
    setPropriedadeAtivaId(id);
    localStorage.setItem(STORAGE_PROP_ATIVA, String(id));
  }

  useEffect(() => {
    async function carregarBase() {
      try {
        const [todasProps, todasPlantacoes] = await Promise.all([
          listarPropriedades(),
          listarPlantacoes(),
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

        if (minhasProps.length > 0) {
          const existeAtiva = minhasProps.some(
            (p) => p.idPropriedade === propriedadeAtivaId
          );
          if (!existeAtiva && minhasProps[0].idPropriedade) {
            selecionarPropriedadeAtiva(minhasProps[0].idPropriedade);
          }
        } else {
          setCarregando(false);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Erro ao carregar dados.';
        setErro(resumirErroInterface(msg));
        setCarregando(false);
      }
    }

    carregarBase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    async function carregarPainelPropriedade() {
      if (!propriedadeAtivaId) return;

      setCarregando(true);
      setErro('');

      const hoje = new Date();
      const daqui6Dias = new Date();
      daqui6Dias.setDate(hoje.getDate() + 6);

      const ha13Dias = new Date();
      ha13Dias.setDate(hoje.getDate() - 13);

      const hojeIso = formatarDataIso(hoje);
      const fim7Iso = formatarDataIso(daqui6Dias);
      const inicio14Iso = formatarDataIso(ha13Dias);

      try {
        if (plantacaoDaPropriedade?.idPlantacao) {
          try {
            const resultado = await processarCalculoHidrico(
              plantacaoDaPropriedade.idPlantacao,
              hojeIso,
              fim7Iso
            );
            setAnaliseAtual(resultado);
          } catch (errCalculo) {
            setAnaliseAtual(null);
            const msgCalculo =
              errCalculo instanceof Error
                ? errCalculo.message
                : 'Não foi possível processar o cálculo hídrico.';
            setErro(resumirErroInterface(msgCalculo));
          }
        } else {
          setAnaliseAtual(null);
          await sincronizarPrevisaoPropriedade(propriedadeAtivaId, 7).catch(
            () => []
          );
        }

        const [dados7, dados14] = await Promise.all([
          listarHistoricoPropriedade(propriedadeAtivaId, hojeIso, fim7Iso).catch(
            () => []
          ),
          listarHistoricoPropriedade(
            propriedadeAtivaId,
            inicio14Iso,
            hojeIso
          ).catch(() => []),
        ]);

        setPrevisao7Dias(
          [...dados7].sort((a, b) => a.dataRegistro.localeCompare(b.dataRegistro))
        );
        setUltimos14Dias(
          [...dados14].sort((a, b) => a.dataRegistro.localeCompare(b.dataRegistro))
        );
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : 'Não foi possível carregar a análise climática.';
        setErro(resumirErroInterface(msg));
      } finally {
        setCarregando(false);
      }
    }

    carregarPainelPropriedade();
  }, [propriedadeAtivaId, plantacaoDaPropriedade]);

  const chuva7DiasMm = useMemo(
    () => previsao7Dias.reduce((acc, d) => acc + (d.precipitacaoMm || 0), 0),
    [previsao7Dias]
  );

  const chuva14DiasMm = useMemo(
    () => ultimos14Dias.reduce((acc, d) => acc + (d.precipitacaoMm || 0), 0),
    [ultimos14Dias]
  );

  const tempMaxima7Dias = useMemo(() => {
    if (previsao7Dias.length === 0) return null;
    return Math.max(...previsao7Dias.map((d) => d.temperaturaMax));
  }, [previsao7Dias]);

  const nivelRisco = analiseAtual?.nivelRisco ?? 'BAIXO';
  const litrosGuardar = Math.round(analiseAtual?.calculo.volumeLitros ?? 0);
  const caixasMilLitros = Math.ceil(litrosGuardar / 1000);

  const estiloBannerRisco = {
    ALTO: {
      container: 'bg-[#FECACA] border-[#F87171] text-[#7F1D1D]',
      iconeBg: 'bg-[#991B1B] text-white',
      titulo: 'Alto',
    },
    MODERADO: {
      container: 'bg-[#FDE08D] border-[#EAB308] text-[#422006]',
      iconeBg: 'bg-[#5C3A00] text-[#FDE08D]',
      titulo: 'Moderado',
    },
    BAIXO: {
      container: 'bg-[#BBF7D0] border-[#4ADE80] text-[#064E3B]',
      iconeBg: 'bg-[#065F46] text-white',
      titulo: 'Baixo',
    },
  }[nivelRisco];

  return (
    <div className="min-h-screen bg-[#EDF7F2] text-[#063B25]">
      <Navbar
        propriedades={propriedades}
        propriedadeAtivaId={propriedadeAtivaId}
        onSelecionarPropriedade={selecionarPropriedadeAtiva}
      />

      <main className="pluvia-container space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Visão geral</h1>
          {propriedadeAtiva && (
            <p className="text-sm text-emerald-800 flex items-center gap-1.5 mt-1">
              <MapPin size={15} />
              {propriedadeAtiva.nome} · {propriedadeAtiva.municipio},{' '}
              {propriedadeAtiva.estado}
            </p>
          )}
        </div>

        {erro && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-4">
            {erro}
          </div>
        )}

        {!propriedadeAtiva && !carregando ? (
          <div className="pluvia-card text-center space-y-3">
            <h2 className="text-lg font-bold">Bem-vindo ao Pluvia!</h2>
            <p className="text-sm text-emerald-800/80 max-w-md mx-auto">
              Você ainda não tem nenhuma propriedade cadastrada. Adicione sua
              propriedade no mapa para ver a previsão de chuva e o cálculo de
              água.
            </p>
            <Link
              to="/propriedades"
              className="inline-block bg-[#063B25] hover:bg-[#0A4F33] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Cadastrar primeira propriedade
            </Link>
          </div>
        ) : carregando ? (
          <div className="pluvia-card py-16 flex items-center justify-center gap-3 text-emerald-800">
            <Loader2 className="animate-spin" size={24} />
            <span className="font-medium">
              Sincronizando previsão e calculando necessidade hídrica...
            </span>
          </div>
        ) : (
          <>
            {!plantacaoDaPropriedade && (
              <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Esta propriedade ainda não possui uma cultura vinculada para
                  calcular o volume exato de irrigação.
                </span>
                <Link
                  to="/propriedades"
                  className="font-bold underline hover:text-amber-950"
                >
                  Cadastrar cultura em Propriedades →
                </Link>
              </div>
            )}

            <div className="grid-topo-dashboard">
              <section className="pluvia-card flex flex-col justify-between gap-4">
                <div
                  className={`rounded-2xl border p-5 flex items-center gap-4 ${estiloBannerRisco.container}`}
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${estiloBannerRisco.iconeBg}`}
                  >
                    {nivelRisco === 'BAIXO' ? (
                      <CheckCircle2 size={28} />
                    ) : (
                      <AlertTriangle size={28} />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide opacity-80">
                      Risco de estiagem
                    </span>
                    <h2 className="text-3xl font-extrabold leading-tight">
                      {estiloBannerRisco.titulo}
                    </h2>
                    <p className="text-sm mt-0.5 font-medium">
                      {analiseAtual?.mensagemRecomendacao ||
                        'Acompanhe a previsão de chuvas para os próximos dias.'}
                    </p>
                  </div>
                </div>

                <div className="grid-metricas-3">
                  <div className="pluvia-card-soft flex items-center gap-3">
                    <CalendarOff size={22} className="text-[#063B25] shrink-0" />
                    <div>
                      <strong className="block text-base font-bold">
                        {analiseAtual?.diasSecosConsecutivos ?? 0} dias
                      </strong>
                      <span className="text-xs text-emerald-800/80">
                        sem chuva seguida
                      </span>
                    </div>
                  </div>

                  <div className="pluvia-card-soft flex items-center gap-3">
                    <CloudRain size={22} className="text-[#063B25] shrink-0" />
                    <div>
                      <strong className="block text-base font-bold">
                        {Math.round(chuva7DiasMm)} mm
                      </strong>
                      <span className="text-xs text-emerald-800/80">
                        de chuva em 7 dias
                      </span>
                    </div>
                  </div>

                  <div className="pluvia-card-soft flex items-center gap-3">
                    <Thermometer size={22} className="text-[#063B25] shrink-0" />
                    <div>
                      <strong className="block text-base font-bold">
                        {tempMaxima7Dias !== null
                          ? `${Math.round(tempMaxima7Dias)} °C`
                          : '--'}
                      </strong>
                      <span className="text-xs text-emerald-800/80">
                        temperatura máxima
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="pluvia-card-water flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 font-bold text-base">
                    <span className="w-9 h-9 rounded-full bg-[#BAE0F7] flex items-center justify-center shrink-0">
                      <Droplets size={20} />
                    </span>
                    <span>Água para guardar</span>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2 flex-wrap">
                    <strong className="text-4xl font-extrabold tracking-tight">
                      {litrosGuardar.toLocaleString('pt-BR')}
                    </strong>
                    <span className="text-lg font-bold">litros</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#BAE0F7] text-xs">
                  <p className="font-semibold">Estimativa para os próximos 7 dias</p>
                  <p className="opacity-85 mt-0.5">
                    {litrosGuardar > 0
                      ? `Cerca de ${caixasMilLitros} ${
                          caixasMilLitros === 1 ? "caixa d'água" : "caixas d'água"
                        } de 1.000 litros.`
                      : 'Chuva prevista suficiente para suprir a cultura.'}
                  </p>
                </div>
              </section>
            </div>

            <div className="grid-duas-colunas">
              <div className="space-y-6">
                <section className="pluvia-card">
                  <h2 className="text-base font-bold">Chuva nos próximos 7 dias</h2>
                  <p className="text-xs text-emerald-800/75 mb-4">
                    Quanto deve chover e a temperatura máxima de cada dia.
                  </p>

                  <GraficoClima
                    dados={previsao7Dias}
                    mostrarTemperaturaNoEixo
                    altura={235}
                  />

                  <div className="flex items-center gap-6 mt-3 text-xs text-emerald-800">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-xs bg-[#0D8ABC] inline-block" />
                      Chuva em milímetros
                    </span>
                    <span>
                      <strong>°C</strong> Temperatura máxima do dia
                    </span>
                  </div>
                </section>

                <section className="pluvia-card">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold">Chuva nos últimos 14 dias</h2>
                    <Link
                      to="/historico"
                      className="text-xs font-semibold underline text-[#063B25] hover:text-emerald-700"
                    >
                      Ver histórico
                    </Link>
                  </div>

                  <GraficoClima dados={ultimos14Dias} altura={200} />

                  <p className="text-xs text-emerald-900 mt-3">
                    Choveu <strong>{Math.round(chuva14DiasMm)} mm</strong> em 14
                    dias.
                  </p>
                </section>
              </div>

              <section className="pluvia-card space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold">Alertas recentes</h2>
                  <Link
                    to="/historico"
                    className="text-xs font-semibold underline text-[#063B25]"
                  >
                    Ver todos
                  </Link>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl border border-emerald-100 p-4 space-y-1.5">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                        nivelRisco === 'ALTO'
                          ? 'bg-red-100 text-red-800'
                          : nivelRisco === 'MODERADO'
                          ? 'bg-[#FDE68A] text-[#78350F]'
                          : 'bg-[#D1FAE5] text-[#065F46]'
                      }`}
                    >
                      <AlertTriangle size={11} /> Risco {nivelRisco.toLowerCase()}
                    </span>
                    <h3 className="font-bold text-sm text-[#063B25]">
                      {nivelRisco === 'BAIXO'
                        ? 'Condições hídricas favoráveis'
                        : 'Atenção à reserva de água'}
                    </h3>
                    <p className="text-xs text-emerald-800/80 leading-relaxed">
                      {analiseAtual?.mensagemRecomendacao ||
                        'Monitore a previsão de chuva para planejar a irrigação.'}
                    </p>
                  </div>

                  {tempMaxima7Dias !== null && tempMaxima7Dias >= 30 && (
                    <div className="rounded-2xl border border-emerald-100 p-4 space-y-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FDE68A] text-[#78350F]">
                        <AlertTriangle size={11} /> Calor forte
                      </span>
                      <h3 className="font-bold text-sm text-[#063B25]">
                        Temperatura de até {Math.round(tempMaxima7Dias)} °C
                      </h3>
                      <p className="text-xs text-emerald-800/80 leading-relaxed">
                        Regue cedo ou no fim da tarde para reduzir a perda de
                        água por evaporação.
                      </p>
                    </div>
                  )}

                  {analiseAtual && analiseAtual.calculo.deficitMm > 0 && (
                    <div className="rounded-2xl border border-emerald-100 p-4 space-y-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                        <Droplets size={11} /> Irrigação recomendada
                      </span>
                      <h3 className="font-bold text-sm text-[#063B25]">
                        Déficit de {analiseAtual.calculo.deficitMm.toFixed(1)} mm
                      </h3>
                      <p className="text-xs text-emerald-800/80 leading-relaxed">
                        Reserve cerca de {litrosGuardar.toLocaleString('pt-BR')} L
                        para atender a demanda da cultura nos próximos 7 dias.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default DashboardPage;