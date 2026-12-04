import { PenLine } from 'lucide-react'
import { useState } from 'react'
import { BarsSpinner, CopyButton, WordsStagger } from '@/components/spell'
import { cn } from '@/lib/cn'
import { areaCls, Field, inputCls, Panel, Primary } from '../ui'

const TIPOS = ['Despacho', 'Decisão', 'Sentença']

export function Minutadora() {
  const [tipo, setTipo] = useState('Decisão')
  const [proc, setProc] = useState('0801234-55.2023.8.10.0001')
  const [instr, setInstr] = useState('')
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')

  return (
    <div className="flex flex-col gap-4">
      <div role="radiogroup" aria-label="Tipo de minuta" className="grid grid-cols-3 gap-2">
        {TIPOS.map((t) => (
          <button key={t} role="radio" aria-checked={tipo === t} onClick={() => setTipo(t)} className={cn('h-11 rounded-full border text-[15px]', tipo === t ? 'border-brand-600 bg-brand-600 text-on-brand' : 'border-line bg-paper-white')}>
            {t}
          </button>
        ))}
      </div>
      <Field label="Número do processo (CNJ)">
        <input value={proc} onChange={(e) => setProc(e.target.value)} inputMode="numeric" className={cn(inputCls, 'font-mono text-[15px]')} />
      </Field>
      <Field label="Instruções para a ANA">
        <textarea value={instr} onChange={(e) => setInstr(e.target.value)} placeholder="Ex.: deferir a tutela, citar o art. 300 do CPC…" className={areaCls} />
      </Field>
      <Primary
        disabled={state === 'busy' || !proc.trim()}
        onClick={() => {
          setState('busy')
          setTimeout(() => setState('done'), 1500)
        }}
      >
        {state === 'busy' ? <BarsSpinner size={16} /> : <PenLine size={16} />} Gerar {tipo.toLowerCase()}
      </Primary>
      {state === 'done' && (
        <Panel className="anim-rise">
          <div className="flex items-center justify-between">
            <p className="text-xs tracking-wide text-slate-gray uppercase">{tipo} · {proc}</p>
            <CopyButton value="Teste concluído." size="sm" />
          </div>
          <WordsStagger className="mt-2 font-serif text-heading-sm">Teste concluído.</WordsStagger>
        </Panel>
      )}
    </div>
  )
}
