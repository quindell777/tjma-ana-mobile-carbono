import { Network, Plus } from 'lucide-react'
import { useState } from 'react'
import { areaCls, Label, Panel, Primary } from '../ui'

const seed = [
  { id: 1, title: 'Entendimento da turma sobre tema 1.033', body: 'Prazo prescricional conta da ciência inequívoca do ato.', tag: 'Jurisprudência' },
  { id: 2, title: 'Padrão do gabinete para tutela de urgência', body: 'Sempre citar art. 300 do CPC e periculum in mora concreto.', tag: 'Estilo' },
  { id: 3, title: 'Lista de procuradores do município', body: 'Atualizada em novembro; usar nas intimações.', tag: 'Referência' },
]

/** Notas que a ANA pode usar como contexto (com @ no chat). */
export function Synapses() {
  const [notes, setNotes] = useState(seed)
  const [text, setText] = useState('')
  return (
    <div className="flex flex-col gap-4">
      <Panel className="flex flex-col gap-3">
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Nova nota: um entendimento, um padrão, uma referência…" aria-label="Nova nota" className={areaCls} />
        <Primary
          disabled={!text.trim()}
          onClick={() => {
            setNotes((n) => [{ id: Date.now(), title: text.trim().split('\n')[0].slice(0, 60), body: text.trim(), tag: 'Nova' }, ...n])
            setText('')
          }}
        >
          <Plus size={16} /> Salvar nota
        </Primary>
      </Panel>
      <Label>{notes.length} notas conectadas</Label>
      {notes.map((n) => (
        <Panel key={n.id} className="anim-rise flex gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700"><Network size={18} /></span>
          <div className="min-w-0">
            <p className="text-[15px] font-w480">{n.title}</p>
            <p className="text-[14px] text-slate-gray">{n.body}</p>
            <span className="mt-2 inline-block rounded-full bg-mist-gray px-2.5 py-0.5 text-xs text-slate-gray">{n.tag}</span>
          </div>
        </Panel>
      ))}
    </div>
  )
}
