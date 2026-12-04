import { Check, Gavel, ListChecks, Scale, Search } from 'lucide-react'
import { useState } from 'react'
import { BarsSpinner } from '@/components/spell'
import { cn } from '@/lib/cn'
import { Divided, Label, Panel, Primary, Row, Toggle } from '../ui'

const AGENTS = [
  { id: 'pesq', name: 'Pesquisador de jurisprudência', sub: 'Busca precedentes do TJMA e STJ', icon: Search },
  { id: 'prazo', name: 'Analista de prazos', sub: 'Confere decurso e suspensões', icon: ListChecks },
  { id: 'rev', name: 'Revisor de minutas', sub: 'Aponta inconsistências e citações', icon: Scale },
  { id: 'disp', name: 'Redator do dispositivo', sub: 'Fecha a minuta no padrão do gabinete', icon: Gavel },
]

/** Fluxo de agentes: liga/desliga cada um e executa em sequência. */
export function MultiAgent() {
  const [on, setOn] = useState<Record<string, boolean>>({ pesq: true, prazo: true, rev: true, disp: false })
  const [step, setStep] = useState(-1)
  const active = AGENTS.filter((a) => on[a.id])

  function run() {
    setStep(0)
    active.forEach((_, i) => setTimeout(() => setStep(i + 1), 900 * (i + 1)))
  }

  const running = step >= 0 && step < active.length
  return (
    <div className="flex flex-col gap-5">
      <Label>Agentes do fluxo</Label>
      <Panel>
        <Divided>
          {AGENTS.map((a) => (
            <Row key={a.id} icon={<a.icon size={18} />} title={a.name} sub={a.sub} right={<Toggle on={on[a.id]} onChange={(v) => { setOn((o) => ({ ...o, [a.id]: v })); setStep(-1) }} label={a.name} />} />
          ))}
        </Divided>
      </Panel>
      <Primary onClick={run} disabled={running || active.length === 0}>
        {running ? <BarsSpinner size={16} /> : null} {running ? 'Executando…' : `Executar ${active.length} agentes`}
      </Primary>
      {step >= 0 && (
        <Panel className="anim-rise">
          <ol className="flex flex-col gap-3">
            {active.map((a, i) => (
              <li key={a.id} className="flex items-center gap-3 text-[15px]">
                <span className={cn('grid size-7 place-items-center rounded-full', i < step ? 'bg-brand-600 text-on-brand' : i === step ? 'bg-brand-100 text-brand-700' : 'bg-mist-gray text-ash-gray')}>
                  {i < step ? <Check size={15} /> : i === step ? <BarsSpinner size={12} /> : i + 1}
                </span>
                <span className={cn(i > step && 'text-ash-gray')}>{a.name}</span>
              </li>
            ))}
          </ol>
          {step >= active.length && <p className="mt-4 rounded-card-sm bg-success-50 px-4 py-3 text-[15px] text-success-700">Teste concluído.</p>}
        </Panel>
      )}
    </div>
  )
}
