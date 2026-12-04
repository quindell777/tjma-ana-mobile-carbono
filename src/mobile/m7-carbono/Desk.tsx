import { ArrowRight, ArrowUpRight, ChevronDown, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { LoginFields, QUICK_ASKS, useChatCtx, useTool } from '../kit'
import { fmt, greeting, shortPerfil, tasksFor, totals } from '../pje'
import { Thread } from '../Thread'
import { GROUPS, TOOLS } from '../tools'
import { useAskFromState } from '../useAsk'
import type { Chat } from '../useChat'
import { Mark, mono, Plies } from './brand'
import { BASE } from './config'

/* Referência: Linear, Vercel e Porsche Design — preto profundo, grade de filetes com marcas
   de canto, rótulos em mono caixa-alta, um único acento de cor e muito alinhamento. */

const code = (slug: string) => `T-${String(TOOLS.findIndex((t) => t.slug === slug) + 1).padStart(2, '0')}`
const STATE = { idle: 'PRONTA', thinking: 'PROCESSANDO', responding: 'RESPONDENDO' }

/** Célula com marcas "+" nos cantos (assinatura visual da grade). */
function Cell({ children, className }: { children: ReactNode; className?: string }) {
  const mark = 'pointer-events-none absolute size-2.5 text-ash-gray before:absolute before:top-1/2 before:left-0 before:h-px before:w-full before:bg-current after:absolute after:top-0 after:left-1/2 after:h-full after:w-px after:bg-current'
  return (
    <div className={cn('relative border-[0.5px] border-line', className)}>
      <span className={cn(mark, '-top-[5px] -left-[5px]')} />
      <span className={cn(mark, '-top-[5px] -right-[5px]')} />
      <span className={cn(mark, '-bottom-[5px] -left-[5px]')} />
      <span className={cn(mark, '-right-[5px] -bottom-[5px]')} />
      {children}
    </div>
  )
}

const TABS = [
  { to: '/inicio', label: 'Painéis', n: '01' },
  { to: '/assistente', label: 'ANA', n: '02' },
  { to: '/indicadores', label: 'Indicadores', n: '03' },
  { to: '/prompts-tjma', label: 'Prompts', n: '04' },
]

/** Barra superior (tablet e computador): abas em mono, menu de apps, status da ANA. */
export function TopNav({ chat }: { chat: Chat }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const c = (e: MouseEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false)
    window.addEventListener('keydown', k)
    window.addEventListener('mousedown', c)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('mousedown', c) }
  }, [open])
  const tab = ({ isActive }: { isActive: boolean }) =>
    cn('relative flex h-14 items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] uppercase transition-colors hover:text-ink-black', isActive ? 'text-ink-black after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-brand-600' : 'text-ash-gray')
  return (
    <div ref={box} className="sticky top-0 z-40">
      <header className="border-b-[0.5px] border-line bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-6 px-6 lg:gap-10 lg:px-10">
          <Link to={BASE + '/inicio'} className="flex items-center gap-2.5"><Mark size={24} /><span className="text-[15px] font-w300 tracking-[0.32em]">ANA</span></Link>
          <span className="h-5 w-px bg-line" />
          <nav aria-label="Principal" className="flex flex-1 items-center gap-6 lg:gap-8">
            {TABS.map((t) => (
              <NavLink key={t.to} to={BASE + t.to} className={tab}><span className="hidden text-ash-gray lg:inline">{t.n}</span>{t.label}</NavLink>
            ))}
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={cn('flex h-14 items-center gap-1.5 font-mono text-[11.5px] tracking-[0.14em] uppercase transition-colors hover:text-ink-black', open ? 'text-ink-black' : 'text-ash-gray')}>
              <span className="hidden text-ash-gray lg:inline">05</span>Apps <ChevronDown size={12} className={cn('transition-transform', open && 'rotate-180')} />
            </button>
          </nav>
          <Link to={BASE + '/assistente'} className="hidden items-center gap-2 rounded-[3px] border-[0.5px] border-line px-3 py-1.5 lg:flex">
            <span className={cn('size-1.5 rounded-full bg-brand-600', chat.anaState !== 'idle' && 'motion-safe:animate-ping')} />
            <span className={cn(mono, 'text-ink-black')}>ANA · {STATE[chat.anaState]}</span>
          </Link>
          <Link to={BASE + '/meu-status'} className={cn(mono, 'hover:text-ink-black')}>Status</Link>
        </div>
      </header>
      <div className={cn('absolute inset-x-0 top-14 border-b-[0.5px] border-line bg-canvas/95 backdrop-blur-xl transition-all duration-200', open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0')}>
        <div className="mx-auto grid max-w-[1320px] grid-cols-3 gap-px bg-line px-6 lg:px-10">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <div key={g} className="bg-canvas py-7 pr-6 first:pl-0 [&:not(:first-child)]:pl-6">
              <p className={mono}>{GROUPS[g]}</p>
              <ul className="mt-4 flex flex-col gap-1">
                {TOOLS.filter((t) => t.group === g).map((t) => (
                  <li key={t.slug}>
                    <Link to={`${BASE}/${t.slug}`} className="group flex items-center gap-3 py-1.5">
                      <span className="font-mono text-[11px] text-ash-gray group-hover:text-brand-600">{code(t.slug)}</span>
                      <span className="text-[16px] font-w300 group-hover:text-ink-black">{t.label}</span>
                      <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {open && <div className="fixed inset-0 top-14 -z-10 bg-black/40" />}
    </div>
  )
}

/** Painéis no computador: os três painéis do celular lado a lado numa grade de filetes. */
export function HomeDesk() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const ask = (text: string) => navigate(BASE + '/assistente', { state: { ask: text } })
  function submit(e: FormEvent) {
    e.preventDefault()
    if (q.trim()) ask(q.trim())
  }
  const stats = [
    { l: '1º grau', n: totals.primeiro, s: 'tarefas abertas' },
    { l: '2º grau', n: totals.segundo, s: 'tarefas abertas' },
    { l: 'Assinar', n: totals.assinar, s: 'documentos', hot: true },
    { l: 'Minhas', n: totals.minhas, s: 'tarefas pessoais', hot: true },
  ]
  return (
    <div className="anim-fade mx-auto max-w-[1320px] px-6 pt-10 pb-20 lg:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col justify-end py-4">
          <p className={mono}>Sistema ANA · TJMA · painel de hoje</p>
          <h1 className="mt-5 text-[56px] leading-[0.98] lg:text-[84px]">{greeting()},<br /><em>Helena.</em></h1>
          <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed font-w300 text-slate-gray">Tudo o que pede atenção no PJe, num só lugar. Peça à ANA o resumo de qualquer fila.</p>
          <div className="mt-8 flex gap-3">
            <Link to={BASE + '/assistente'} className="flex h-11 items-center gap-2 rounded-[3px] bg-brand-600 px-5 font-mono text-[12px] tracking-[0.16em] text-on-brand uppercase hover:bg-brand-700">Abrir ANA <ArrowRight size={14} /></Link>
            <Link to={BASE + '/indicadores'} className="flex h-11 items-center gap-2 rounded-[3px] border-[0.5px] border-line px-5 font-mono text-[12px] tracking-[0.16em] uppercase hover:border-ash-gray">Indicadores</Link>
          </div>
        </div>
        <Cell className="grid place-items-center overflow-hidden bg-paper-white/40">
          <Plies size="min(420px, 70vw)" />
          <span className={cn(mono, 'absolute top-4 left-4')}>C-07 · lâminas</span>
          <span className={cn(mono, 'absolute right-4 bottom-4')}>3 plies · 0.08 mm</span>
        </Cell>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-px border-[0.5px] border-line bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="bg-canvas p-6">
            <p className={mono}>{s.l}</p>
            <p className={cn('mt-3 text-[44px] leading-none font-w200 tabular-nums', s.hot && 'text-brand-600')}>{fmt(s.n)}</p>
            <p className="mt-2 text-[13px] text-ash-gray">{s.s}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-px border-[0.5px] border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        <section className="bg-canvas p-6">
          <p className={mono}>01 · PJe — maiores filas</p>
          <ul className="mt-4">
            {tasksFor('1').slice(0, 6).map((t, i) => (
              <li key={t.label + t.perfil} className="border-b-[0.5px] border-line last:border-0">
                <button onClick={() => ask(`Resuma a tarefa "${t.label}" (${t.grauTitle})`)} className="group flex w-full items-center gap-3 py-3 text-left">
                  <span className="font-mono text-[11px] text-ash-gray group-hover:text-brand-600">{String(i + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-w300">{t.label}</span>
                    <span className="block truncate text-[12px] text-ash-gray">{shortPerfil(t.perfil)}</span>
                  </span>
                  <span className="font-mono text-[14px]">{fmt(t.count)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-canvas p-6">
          <p className={mono}>02 · ANA — pergunte</p>
          <form onSubmit={submit} className="mt-4 flex items-center rounded-[3px] border-[0.5px] border-line bg-paper-white focus-within:border-brand-600">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Escreva uma pergunta" aria-label="Pergunta para a ANA" className="h-12 flex-1 bg-transparent px-4 text-[16px] font-w300 outline-none placeholder:text-smoke-gray" />
            <button className="h-12 border-l-[0.5px] border-line px-4 font-mono text-[11.5px] tracking-[0.14em] text-brand-600">ENVIAR</button>
          </form>
          <ul className="mt-4">
            {QUICK_ASKS.map((x, i) => (
              <li key={x} className="border-b-[0.5px] border-line last:border-0">
                <button onClick={() => ask(x)} className="group flex w-full items-baseline gap-3 py-3 text-left">
                  <span className="font-mono text-[11px] text-brand-600">Q{i + 1}</span>
                  <span className="text-[15px] font-w300 group-hover:text-ink-black">{x}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-canvas p-6 md:col-span-2 xl:col-span-1">
          <p className={mono}>03 · Apps</p>
          <div className="mt-4 grid grid-cols-2 gap-px border-[0.5px] border-line bg-line md:grid-cols-4 xl:grid-cols-2">
            {TOOLS.map((t) => (
              <Link key={t.slug} to={`${BASE}/${t.slug}`} className="group flex min-h-[76px] flex-col justify-between bg-canvas p-3 transition-colors hover:bg-paper-white">
                <span className="flex items-center justify-between">
                  <t.icon size={15} strokeWidth={1.2} className="text-brand-600" />
                  <span className="font-mono text-[10px] text-ash-gray">{code(t.slug)}</span>
                </span>
                <span className="text-[13.5px] leading-tight font-w300">{t.label}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

/** ANA no computador: conversas | conversa | painel de contexto com as lâminas 3D. */
export function AssistenteDesk() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="grid h-[calc(100dvh-56px)] md:grid-cols-[240px_1fr] xl:grid-cols-[260px_1fr_300px]">
      <aside className="flex min-h-0 flex-col border-r-[0.5px] border-line">
        <div className="flex items-center justify-between border-b-[0.5px] border-line px-4 py-3">
          <span className={mono}>Conversas</span>
          <button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-7 place-items-center rounded-[3px] border-[0.5px] border-line hover:border-brand-600"><Plus size={14} strokeWidth={1.3} /></button>
        </div>
        <ul className="no-scrollbar flex-1 overflow-y-auto">
          {chat.conversations.map((c) => (
            <li key={c.id}>
              <button onClick={() => chat.setActiveId(c.id)} className={cn('w-full border-b-[0.5px] border-l-2 border-b-line px-4 py-3 text-left transition-colors', c.id === chat.activeId ? 'border-l-brand-600 bg-paper-white' : 'border-l-transparent hover:bg-paper-white/50')}>
                <span className="block truncate text-[14px] font-w300">{c.title}</span>
                <span className="mt-0.5 block font-mono text-[10.5px] text-ash-gray uppercase">{c.updated} · {c.messageCount} msg</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <section className="flex min-h-0 flex-col">
        <div className="flex h-12 items-center justify-between border-b-[0.5px] border-line px-6">
          <span className="truncate text-[15px] font-w300">{chat.active.title}</span>
          <span className={cn(mono, chat.anaState !== 'idle' && 'text-brand-600')}>ANA · {STATE[chat.anaState]}</span>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Thread
            chat={chat}
            className="mx-auto max-w-[760px] px-6 pt-8 pb-10"
            empty={
              <div className="pt-12">
                <h2 className="text-[48px] leading-none">O que a <em>ANA</em> faz agora?</h2>
                <ul className="mt-8 grid grid-cols-2 gap-px border-[0.5px] border-line bg-line">
                  {QUICK_ASKS.map((x, i) => (
                    <li key={x} className="bg-canvas">
                      <button onClick={() => chat.send(x)} className="flex h-full w-full gap-3 p-5 text-left hover:bg-paper-white">
                        <span className="font-mono text-[11px] text-brand-600">Q{i + 1}</span><span className="text-[15px] font-w300">{x}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
        <div className="border-t-[0.5px] border-line px-6 py-4">
          <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} className="mx-auto max-w-[760px] rounded-[4px] shadow-none" />
        </div>
      </section>
      <aside className="hidden min-h-0 flex-col border-l-[0.5px] border-line xl:flex">
        <div className="weave grid place-items-center border-b-[0.5px] border-line">
          <Plies size={260} state={chat.anaState} />
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <p className={mono}>Estado</p>
          <p className={cn('mt-1 font-mono text-[13px]', chat.anaState === 'idle' ? 'text-ink-black' : 'text-brand-600')}>{STATE[chat.anaState]}</p>
          <p className={cn(mono, 'mt-6')}>Uso da conversa</p>
          <div className="mt-2 h-px bg-line"><div className="h-px bg-brand-600" style={{ width: `${Math.max(2, chat.usage)}%` }} /></div>
          <p className="mt-1 font-mono text-[11px] text-ash-gray">{chat.usage.toFixed(1)}% do limite</p>
          <p className={cn(mono, 'mt-6 mb-2')}>Atalhos</p>
          {['minutadora', 'analisador-lotes', 'anonimizacoes', 'prompts-tjma'].map((s) => {
            const t = TOOLS.find((x) => x.slug === s)!
            return (
              <Link key={s} to={`${BASE}/${s}`} className="group flex items-center gap-3 border-b-[0.5px] border-line py-2.5">
                <span className="font-mono text-[10.5px] text-ash-gray group-hover:text-brand-600">{code(s)}</span>
                <span className="flex-1 text-[14px] font-w300">{t.label}</span>
                <ArrowUpRight size={13} className="text-ash-gray" />
              </Link>
            )
          })}
        </div>
      </aside>
    </div>
  )
}

/** Ferramenta no computador: lista de apps com códigos à esquerda, conteúdo à direita. */
export function ToolDesk() {
  const tool = useTool()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  return (
    <div className="mx-auto grid max-w-[1320px] md:grid-cols-[220px_1fr] lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] overflow-y-auto border-r-[0.5px] border-line py-6 md:block">
        {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
          <div key={g} className="mb-6">
            <p className={cn(mono, 'px-6 lg:px-10')}>{GROUPS[g]}</p>
            <ul className="mt-2">
              {TOOLS.filter((t) => t.group === g).map((t) => (
                <li key={t.slug}>
                  <NavLink to={`${BASE}/${t.slug}`} className={({ isActive }) => cn('flex items-center gap-3 border-l-2 py-2 pr-4 pl-[22px] text-[14px] font-w300 transition-colors lg:pl-[38px]', isActive ? 'border-brand-600 bg-paper-white text-ink-black' : 'border-transparent text-slate-gray hover:text-ink-black')}>
                    <span className="font-mono text-[10.5px] text-ash-gray">{code(t.slug)}</span>{t.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>
      <article key={tool.slug} className="anim-fade min-w-0 px-6 py-10 lg:px-14">
        <div className="flex items-center gap-3">
          <tool.icon size={20} strokeWidth={1.1} className="text-brand-600" />
          <span className={mono}>{code(tool.slug)} · {GROUPS[tool.group]}</span>
        </div>
        <h1 className="mt-4 text-[48px] leading-none lg:text-[60px]">{tool.label}</h1>
        <p className="mt-4 mb-10 max-w-[640px] border-b-[0.5px] border-line pb-8 text-[17px] font-w300 text-slate-gray">{tool.desc}</p>
        <div className="max-w-[760px]"><tool.Screen /></div>
      </article>
    </div>
  )
}

/** Entrada no computador: trama de carbono com as lâminas e especificações; formulário à direita. */
export function LoginDesk() {
  const specs = [['Modelo', 'ANA C-07'], ['Acervo', 'PJe 1º e 2º grau'], ['Ferramentas', '12'], ['Ambiente', 'Demonstração']]
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.2fr_1fr]">
      <div className="weave relative flex flex-col justify-between border-r-[0.5px] border-line p-10">
        <div className="flex items-center justify-between"><Mark size={28} /><span className={mono}>TJMA · C-07</span></div>
        <div className="grid place-items-center"><Plies size="min(480px, 60vh, 80vw)" /></div>
        <div>
          <h1 className="text-[110px] leading-none font-w200 tracking-[0.16em]">ANA</h1>
          <div className="mt-6 grid grid-cols-4 gap-px border-[0.5px] border-line bg-line">
            {specs.map(([k, v]) => (
              <div key={k} className="bg-canvas/80 p-3">
                <p className={mono}>{k}</p>
                <p className="mt-1 text-[14px] font-w300">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-10 py-16">
        <div className="w-full max-w-[380px]">
          <div className="flex items-center gap-3"><span className="h-px w-8 bg-brand-600" /><p className={mono}>Acesso restrito</p></div>
          <h2 className="mt-4 mb-10 text-[44px] leading-none">Entrar</h2>
          <LoginFields
            to={BASE + '/inicio'}
            labelCls={mono}
            inputCls="h-12 w-full rounded-[3px] border-[0.5px] border-line bg-paper-white/70 px-4 text-[16px] font-w300 outline-none focus:border-brand-600"
            buttonCls="rounded-[3px] bg-brand-600 font-mono text-[13px] tracking-[0.2em] text-on-brand hover:bg-brand-700"
            button="ENTRAR"
          />
        </div>
      </div>
    </div>
  )
}
