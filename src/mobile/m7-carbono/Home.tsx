import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { QUICK_ASKS } from '../kit'
import { fmt, greeting, shortPerfil, tasksFor, totals } from '../pje'
import { GROUPS, TOOLS } from '../tools'
import { line, Mark, mono, Plies } from './brand'
import { BASE } from './config'

const PANELS = ['PJe', 'ANA', 'Apps'] as const

/** Início m7: três painéis lado a lado (deslize ou toque no indicador). */
export function Home() {
  const navigate = useNavigate()
  const track = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [q, setQ] = useState('')
  const ask = (text: string) => navigate(BASE + '/assistente', { state: { ask: text } })
  useEffect(() => {
    const el = track.current
    if (!el) return
    const on = () => setPage(Math.round(el.scrollLeft / el.clientWidth))
    el.addEventListener('scroll', on, { passive: true })
    return () => el.removeEventListener('scroll', on)
  }, [])
  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })
  function submit(e: FormEvent) {
    e.preventDefault()
    if (q.trim()) ask(q.trim())
  }
  return (
    <div className="flex flex-1 flex-col">
      <header className="safe-top sticky top-0 z-30 bg-canvas/85 px-5 pt-3 pb-2 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5"><Mark size={26} /><span className="text-[17px] font-w300 tracking-[0.3em]">ANA</span></span>
          <Link to={BASE + '/meu-status'} className={mono}>Meu status</Link>
        </div>
        <div role="tablist" aria-label="Painéis" className="mt-3 grid grid-cols-3">
          {PANELS.map((p, i) => (
            <button key={p} role="tab" aria-selected={page === i} onClick={() => go(i)} className="flex flex-col gap-1.5 text-left">
              <span className={cn('h-px w-full transition-colors', page === i ? 'bg-brand-600' : 'bg-line')} />
              <span className={cn(mono, page === i && 'text-ink-black')}>{String(i + 1).padStart(2, '0')} {p}</span>
            </button>
          ))}
        </div>
      </header>

      <div ref={track} className="no-scrollbar flex flex-1 snap-x snap-mandatory overflow-x-auto">
        {/* 01 · PJe */}
        <section aria-label="PJe" className="w-full shrink-0 snap-start px-5 pt-4 pb-6">
          <h1 className="text-[32px] leading-[1.05]">{greeting()},<br /><em>Helena.</em></h1>
          <div className={cn(line, 'relative mt-5 overflow-hidden rounded-[4px] bg-paper-white/60')}>
            <Plies size={250} className="mx-auto" />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 border-t-[0.5px] border-line bg-canvas/70 backdrop-blur-md">
              <div className="border-r-[0.5px] border-line p-3">
                <p className={mono}>1º grau</p>
                <p className="mt-1 text-[26px] font-w200 tabular-nums">{fmt(totals.primeiro)}</p>
              </div>
              <div className="p-3">
                <p className={mono}>2º grau</p>
                <p className="mt-1 text-[26px] font-w200 tabular-nums">{fmt(totals.segundo)}</p>
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[{ l: 'Assinar', n: totals.assinar }, { l: 'Minhas', n: totals.minhas }].map((s) => (
              <div key={s.l} className={cn(line, 'flex items-baseline justify-between rounded-[4px] p-3')}>
                <span className={mono}>{s.l}</span>
                <span className="text-[20px] font-w300 text-brand-600 tabular-nums">{fmt(s.n)}</span>
              </div>
            ))}
          </div>
          <p className={cn(mono, 'mt-6 mb-1')}>Maiores filas · 1º grau</p>
          <ul>
            {tasksFor('1').slice(0, 5).map((t, i) => (
              <li key={t.label + t.perfil} className="border-b-[0.5px] border-line">
                <button onClick={() => ask(`Resuma a tarefa "${t.label}" (${t.grauTitle})`)} className="flex w-full items-center gap-3 py-3 text-left">
                  <span className="font-mono text-[11px] text-ash-gray">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-w300">{t.label}</span>
                    <span className="block truncate text-[12px] text-ash-gray">{shortPerfil(t.perfil)}</span>
                  </span>
                  <span className="text-[15px] tabular-nums">{fmt(t.count)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 · ANA */}
        <section aria-label="ANA" className="w-full shrink-0 snap-start px-5 pt-4 pb-6">
          <h2 className="text-[32px] leading-[1.05]">O que a <em>ANA</em><br />faz por você agora?</h2>
          <form onSubmit={submit} className={cn(line, 'mt-6 flex items-center rounded-[4px] bg-paper-white')}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Escreva uma pergunta" aria-label="Pergunta para a ANA" className="h-12 flex-1 bg-transparent px-4 text-[16px] font-w300 outline-none placeholder:text-smoke-gray" />
            <button className="h-12 border-l-[0.5px] border-line px-4 font-mono text-[12px] tracking-[0.12em] text-brand-600">ENVIAR</button>
          </form>
          <p className={cn(mono, 'mt-8 mb-1')}>Atalhos</p>
          <ul>
            {QUICK_ASKS.map((x, i) => (
              <li key={x} className="border-b-[0.5px] border-line">
                <button onClick={() => ask(x)} className="flex w-full items-baseline gap-3 py-3.5 text-left">
                  <span className="font-mono text-[11px] text-brand-600">Q{i + 1}</span>
                  <span className="text-[16px] font-w300">{x}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* 03 · Apps */}
        <section aria-label="Apps" className="w-full shrink-0 snap-start px-5 pt-4 pb-6">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <div key={g} className="mb-6">
              <p className={cn(mono, 'mb-2')}>{GROUPS[g]}</p>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border-[0.5px] border-line bg-line">
                {TOOLS.filter((t) => t.group === g).map((t) => (
                  <Link key={t.slug} to={`${BASE}/${t.slug}`} className="flex min-h-[92px] flex-col justify-between bg-canvas p-3 active:bg-paper-white">
                    <t.icon size={18} strokeWidth={1.2} className="text-brand-600" />
                    <span className="text-[14.5px] leading-tight font-w300">{t.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}
