import { TableProperties, BarChart3 } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { Label, Panel } from '../ui'

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
const geradas = [42, 51, 38, 64, 58, 12, 9]
const assinadas = [30, 44, 31, 52, 49, 10, 6]
const SPLIT = [
  { label: 'Minutadora', value: 54, color: 'var(--chart-1)' },
  { label: 'Assistente', value: 31, color: 'var(--chart-2)' },
  { label: 'Analisador', value: 15, color: 'var(--chart-3)' },
]

function Kpi({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <Panel className="flex flex-col gap-1">
      <span className="text-[13px] text-slate-gray">{label}</span>
      <span className="font-serif text-heading tabular-nums">{value}</span>
      <span className="text-xs text-success-700">{delta}</span>
    </Panel>
  )
}

/** Indicadores para tela pequena: KPIs, colunas da semana (2 séries) e a divisão por ferramenta — com tabela. */
export function Indicadores() {
  const [table, setTable] = useState(false)
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...geradas)
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <Kpi label="Minutas na semana" value="274" delta="▲ 15,7% vs. anterior" />
        <Kpi label="Taxa de assinatura" value="81%" delta="▲ 3,1 p.p." />
      </div>
      <Panel>
        <div className="flex items-center justify-between">
          <p className="text-[15px] font-w480">Minutas por dia</p>
          <button onClick={() => setTable((t) => !t)} aria-pressed={table} className="flex h-8 items-center gap-1.5 rounded-full bg-mist-gray px-3 text-xs">
            {table ? <BarChart3 size={14} /> : <TableProperties size={14} />} {table ? 'Gráfico' : 'Tabela'}
          </button>
        </div>
        <div className="mt-2 flex gap-4 text-xs text-slate-gray">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: 'var(--chart-1)' }} /> Geradas</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: 'var(--chart-2)' }} /> Assinadas</span>
        </div>
        {table ? (
          <table className="mt-3 w-full text-[14px] tabular-nums">
            <thead><tr className="text-left text-xs text-slate-gray"><th className="py-1 font-normal">Dia</th><th className="text-right font-normal">Geradas</th><th className="text-right font-normal">Assinadas</th></tr></thead>
            <tbody>{DAYS.map((d, i) => <tr key={d} className="border-t border-line"><td className="py-2">{d}</td><td className="text-right">{geradas[i]}</td><td className="text-right">{assinadas[i]}</td></tr>)}</tbody>
          </table>
        ) : (
          <div className="relative mt-4 flex h-40 items-end justify-between gap-2" onPointerLeave={() => setHover(null)}>
            {DAYS.map((d, i) => (
              <button key={d} onPointerEnter={() => setHover(i)} onClick={() => setHover(i)} className="flex h-full flex-1 flex-col items-center justify-end gap-1" aria-label={`${d}: ${geradas[i]} geradas, ${assinadas[i]} assinadas`}>
                <span className="flex w-full flex-1 items-end justify-center gap-[2px]">
                  <span className="w-[42%] max-w-3 rounded-t-[4px]" style={{ height: `${(geradas[i] / max) * 100}%`, background: 'var(--chart-1)', opacity: hover === null || hover === i ? 1 : 0.35 }} />
                  <span className="w-[42%] max-w-3 rounded-t-[4px]" style={{ height: `${(assinadas[i] / max) * 100}%`, background: 'var(--chart-2)', opacity: hover === null || hover === i ? 1 : 0.35 }} />
                </span>
                <span className="text-[11px] text-slate-gray">{d}</span>
              </button>
            ))}
            {hover !== null && (
              <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-card-sm bg-paper-white px-3 py-1.5 text-xs shadow-popover tabular-nums">
                <b className="font-w480">{DAYS[hover]}</b> · {geradas[hover]} geradas · {assinadas[hover]} assinadas
              </div>
            )}
          </div>
        )}
      </Panel>
      <Label>Uso por ferramenta</Label>
      <Panel>
        <div className="flex h-4 gap-[2px] overflow-hidden rounded-full">
          {SPLIT.map((s) => <span key={s.label} style={{ width: `${s.value}%`, background: s.color }} />)}
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {SPLIT.map((s) => (
            <li key={s.label} className="flex items-center gap-2 text-[14px]">
              <span className="size-2.5 rounded-sm" style={{ background: s.color }} />
              <span className="flex-1">{s.label}</span>
              <span className={cn('font-w480 tabular-nums')}>{s.value}%</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
