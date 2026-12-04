import { Check, FileStack, Upload } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { Ghost, Label, Panel, Primary } from '../ui'

type Item = { name: string; progress: number }
const sample = ['0801234-55.2023.8.10.0001.pdf', '0812345-11.2022.8.10.0001.pdf', '0823456-90.2024.8.10.0001.pdf', '0834567-02.2021.8.10.0001.pdf']

/** Fila de análise: os arquivos ficam no aparelho (nada é enviado) e a barra simula o processamento. */
export function AnalisadorLotes() {
  const [items, setItems] = useState<Item[]>([])
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!items.some((i) => i.progress < 100)) return
    const t = setInterval(() => {
      setItems((list) => {
        const idx = list.findIndex((i) => i.progress < 100)
        if (idx < 0) return list
        return list.map((it, k) => (k === idx ? { ...it, progress: Math.min(100, it.progress + 17) } : it))
      })
    }, 220)
    return () => clearInterval(t)
  }, [items])

  const done = items.length > 0 && items.every((i) => i.progress === 100)
  return (
    <div className="flex flex-col gap-4">
      <Panel className="flex flex-col items-center gap-3 border-2 border-dashed border-line py-8 text-center shadow-none">
        <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand-700"><FileStack size={24} /></span>
        <p className="text-[15px] text-slate-gray">Selecione os autos (PDF) para a ANA ler em lote.</p>
        <input ref={input} type="file" accept="application/pdf" multiple hidden onChange={(e) => setItems(Array.from(e.target.files ?? []).map((f) => ({ name: f.name, progress: 0 })))} />
        <div className="flex gap-2">
          <Primary onClick={() => input.current?.click()}><Upload size={16} /> Escolher arquivos</Primary>
          <Ghost onClick={() => setItems(sample.map((name) => ({ name, progress: 0 })))}>Usar exemplo</Ghost>
        </div>
      </Panel>
      {items.length > 0 && <Label>{done ? 'Lote concluído' : `Analisando ${items.length} processos`}</Label>}
      {items.map((it) => (
        <Panel key={it.name} className="anim-rise">
          <div className="flex items-center gap-3">
            <span className={cn('grid size-8 shrink-0 place-items-center rounded-full', it.progress === 100 ? 'bg-brand-600 text-on-brand' : 'bg-mist-gray text-slate-gray')}>
              {it.progress === 100 ? <Check size={15} /> : <FileStack size={15} />}
            </span>
            <p className="min-w-0 flex-1 truncate font-mono text-[13px]">{it.name}</p>
            <span className="text-[13px] text-slate-gray tabular-nums">{it.progress}%</span>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-mist-gray">
            <div className="h-1.5 rounded-full bg-brand-500 transition-[width]" style={{ width: `${it.progress}%` }} />
          </div>
          {it.progress === 100 && <p className="mt-2 text-[13px] text-success-700">Teste concluído.</p>}
        </Panel>
      ))}
    </div>
  )
}
