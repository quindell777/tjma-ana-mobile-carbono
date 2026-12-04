import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BookTitle, CopyButton, PerspectiveBook } from '@/components/spell'
import { cn } from '@/lib/cn'
import { myCollections, tjmaCollections, type Cover } from '@/data/prompts'
import { inputCls, Label, Panel } from '../ui'

const covers: Record<Cover, string> = {
  navy: 'bg-brand-900 text-paper-white',
  deep: 'bg-brand-700 text-paper-white',
  brand: 'bg-brand-500 text-on-brand',
  sky: 'bg-sky-400 text-paper-white',
  indigo: 'bg-indigo-400 text-paper-white',
  paper: 'bg-paper-white text-ink-black',
}

/** Estante horizontal (livros 3D em CSS) + prompts da coleção aberta. */
export function Prompts({ source }: { source: 'meus' | 'tjma' }) {
  const collections = source === 'meus' ? myCollections : tjmaCollections
  const [openId, setOpenId] = useState(collections[0].id)
  const [q, setQ] = useState('')
  const open = collections.find((c) => c.id === openId)!
  const prompts = useMemo(() => open.prompts.filter((p) => !q || `${p.title} ${p.text}`.toLowerCase().includes(q.toLowerCase())), [open, q])

  return (
    <div className="flex flex-col gap-4">
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pt-2 pb-4">
        {collections.map((c) => (
          <button key={c.id} onClick={() => setOpenId(c.id)} className={cn('shrink-0 snap-start transition-transform', c.id === openId ? '-translate-y-1' : 'opacity-80')} aria-pressed={c.id === openId}>
            <PerspectiveBook size="sm" textured className={covers[c.cover]}>
              <BookTitle className="text-[13px] leading-tight">{c.title}</BookTitle>
            </PerspectiveBook>
          </button>
        ))}
      </div>
      <div>
        <h2 className="font-serif text-heading-sm">{open.title}</h2>
        <p className="text-[15px] text-slate-gray">{open.description}</p>
      </div>
      <label className="relative">
        <Search size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-ash-gray" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar prompt" aria-label="Buscar prompt" className={cn(inputCls, 'pl-11')} />
      </label>
      <Label>{prompts.length} prompts</Label>
      {prompts.map((p) => (
        <Panel key={p.id} className="anim-rise">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[15px] font-w480">{p.title}</p>
            <CopyButton value={p.text} size="sm" />
          </div>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-gray">{p.text}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.tags.map((t) => <span key={t} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700">{t}</span>)}
          </div>
        </Panel>
      ))}
    </div>
  )
}
