import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import type { HistoricoClimatico } from '../types/pluvia';

interface GraficoClimaProps {
  dados: HistoricoClimatico[];
  mostrarTemperaturaNoEixo?: boolean;
  altura?: number;
}

function formatarDiaMes(dataIso: string): string {
  const partes = dataIso.split('-');
  if (partes.length !== 3) return dataIso;
  return `${partes[2]}/${partes[1]}`;
}

export function GraficoClima({
  dados,
  mostrarTemperaturaNoEixo = false,
  altura = 220,
}: GraficoClimaProps) {
  const dadosFormatados = dados.map((item) => ({
    ...item,
    diaFormatado: formatarDiaMes(item.dataRegistro),
    chuvaLabel: `${Math.round(item.precipitacaoMm)} mm`,
  }));

  if (dadosFormatados.length === 0) {
    return (
      <div className="h-44 flex items-center justify-center text-sm text-emerald-800/70 bg-emerald-50/50 rounded-xl">
        Sem registros climáticos para este período.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: altura }}>
      <ResponsiveContainer>
        <BarChart
          data={dadosFormatados}
          margin={{ top: 22, right: 12, left: -20, bottom: mostrarTemperaturaNoEixo ? 18 : 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2EFE9" />
          <XAxis
            dataKey="diaFormatado"
            axisLine={false}
            tickLine={false}
            tick={({ x, y, payload, index }) => {
              const registro = dadosFormatados[index];
              return (
                <g transform={`translate(${x},${y})`}>
                  <text
                    x={0}
                    y={0}
                    dy={14}
                    textAnchor="middle"
                    fill="#063B25"
                    fontSize={12}
                    fontWeight={500}
                  >
                    {payload.value}
                  </text>
                  {mostrarTemperaturaNoEixo && registro && (
                    <text
                      x={0}
                      y={0}
                      dy={30}
                      textAnchor="middle"
                      fill="#4B6B5D"
                      fontSize={11}
                    >
                      {Math.round(registro.temperaturaMax)} °C
                    </text>
                  )}
                </g>
              );
            }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#4B6B5D', fontSize: 11 }}
            unit=" mm"
          />
          <Tooltip
            formatter={(value) => [`${Number(value).toFixed(1)} mm`, 'Chuva']}
            labelFormatter={(label) => `Data: ${label}`}
            contentStyle={{
              borderRadius: '12px',
              borderColor: '#CBE3D7',
              fontSize: '13px',
            }}
          />
          <Bar
            dataKey="precipitacaoMm"
            fill="#0D8ABC"
            radius={[8, 8, 0, 0]}
            maxBarSize={42}
          >
            {mostrarTemperaturaNoEixo && (
              <LabelList
                dataKey="chuvaLabel"
                position="top"
                fill="#063B25"
                fontSize={11}
                fontWeight={600}
              />
            )}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default GraficoClima;