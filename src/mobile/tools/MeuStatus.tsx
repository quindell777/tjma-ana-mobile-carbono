import { FileText, MessageCircle, Sparkles } from 'lucide-react'
import { Divided, Label, Panel, Row } from '../ui'

const used = 128_400
const limit = 200_000

/** Anel de consumo + números do mês. */
export function MeuStatus() {
  const pct = used / limit
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="flex flex-col gap-5">
      <Panel className="flex items-center gap-5">
        <svg viewBox="0 0 120 120" className="size-32 shrink-0 -rotate-90" role="img" aria-label={`${Math.round(pct * 100)}% da cota usada`}>
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-mist-gray)" strokeWidth="12" />
          <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-brand-600)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
        </svg>
        <div>
          <p className="font-serif text-heading tabular-nums">{Math.round(pct * 100)}%</p>
          <p className="text-[15px] text-slate-gray">da cota mensal de tokens</p>
          <p className="mt-1 text-[13px] text-ash-gray tabular-nums">{(used / 1000).toFixed(1)}k de {limit / 1000}k</p>
        </div>
      </Panel>
      <Label>Este mês</Label>
      <Panel>
        <Divided>
          <Row icon={<FileText size={18} />} title="Minutas geradas" right={<span className="font-w480 tabular-nums">142</span>} />
          <Row icon={<MessageCircle size={18} />} title="Conversas com a ANA" right={<span className="font-w480 tabular-nums">87</span>} />
          <Row icon={<Sparkles size={18} />} title="Horas economizadas (estimativa)" right={<span className="font-w480 tabular-nums">36h</span>} />
        </Divided>
      </Panel>
    </div>
  )
}
