import { BellRing, Plus } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { Divided, Field, inputCls, Label, Panel, Primary, Row, Toggle } from '../ui'

const FREQ = ['Diário', 'Semanal', 'Mensal']
const seed = [
  { id: 1, title: 'Prazos vencendo em 5 dias', freq: 'Diário', on: true },
  { id: 2, title: 'Novos documentos não lidos', freq: 'Diário', on: true },
  { id: 3, title: 'Resumo da produtividade', freq: 'Semanal', on: false },
]

export function Alertas() {
  const [alerts, setAlerts] = useState(seed)
  const [title, setTitle] = useState('')
  const [freq, setFreq] = useState('Diário')
  return (
    <div className="flex flex-col gap-4">
      <Label>Agendados</Label>
      <Panel>
        <Divided>
          {alerts.map((a) => (
            <Row key={a.id} icon={<BellRing size={18} />} title={a.title} sub={a.freq} right={<Toggle on={a.on} onChange={(v) => setAlerts((l) => l.map((x) => (x.id === a.id ? { ...x, on: v } : x)))} label={a.title} />} />
          ))}
        </Divided>
      </Panel>
      <Label>Novo alerta</Label>
      <Panel className="flex flex-col gap-3">
        <Field label="O que acompanhar">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex.: processos conclusos há mais de 30 dias" className={inputCls} />
        </Field>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Frequência">
          {FREQ.map((f) => (
            <button key={f} role="radio" aria-checked={freq === f} onClick={() => setFreq(f)} className={cn('h-10 rounded-full border text-sm', freq === f ? 'border-brand-600 bg-brand-50 text-brand-800' : 'border-line')}>{f}</button>
          ))}
        </div>
        <Primary disabled={!title.trim()} onClick={() => { setAlerts((l) => [...l, { id: Date.now(), title: title.trim(), freq, on: true }]); setTitle('') }}>
          <Plus size={16} /> Agendar
        </Primary>
      </Panel>
    </div>
  )
}
