import { Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Navigate, Route, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { toolBySlug } from './tools'
import type { Chat } from './useChat'

/** O Shell de cada versão guarda a conversa e a repassa às telas pelo Outlet. */
export const useChatCtx = () => useOutletContext<Chat>()

/** Ferramenta da rota atual (/:tool). */
export function useTool() {
  const { tool } = useParams()
  return toolBySlug(tool)
}

export const QUICK_ASKS = [
  'Resuma os processos conclusos há mais de 30 dias',
  'Quais prazos vencem esta semana?',
  'Minute um despacho de citação',
  'Liste as tarefas do 2º grau por prioridade',
]

/** Formulário de entrada (simulado: nenhum dado sai do aparelho). */
export function LoginFields({ to, inputCls, buttonCls, labelCls, button = 'Entrar', extra }: { to: string; inputCls: string; buttonCls: string; labelCls?: string; button?: ReactNode; extra?: ReactNode }) {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setTimeout(() => navigate(to), 650)
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <label className="flex flex-col gap-1.5">
        <span className={cn('text-[13px]', labelCls)}>Usuário ou CPF</span>
        <input required autoComplete="username" name="usuario" placeholder="usuario.tjma" className={inputCls} />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className={cn('text-[13px]', labelCls)}>Senha</span>
        <span className="relative">
          <input required type={show ? 'text' : 'password'} autoComplete="current-password" name="senha" placeholder="••••••••" className={cn(inputCls, 'pr-12')} />
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'} className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center opacity-60">
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </span>
      </label>
      {extra}
      <button type="submit" disabled={busy} className={cn('mt-1 inline-flex h-13 items-center justify-center gap-2 text-[16px] font-w480 transition-transform active:scale-[0.98] disabled:opacity-70', buttonCls)}>
        {busy ? <LoaderCircle size={20} className="animate-spin" /> : button}
      </button>
      <p className="text-center text-[12px] opacity-60">Ambiente de demonstração — o acesso é simulado.</p>
    </form>
  )
}

/** Rotas de uma versão: entrada, área logada com início, ANA, extras e /:ferramenta. */
export function versionRoutes(o: { seg: string; Login: () => ReactNode; Shell: () => ReactNode; Home: () => ReactNode; Assistente: () => ReactNode; Tool: () => ReactNode; extra?: Record<string, () => ReactNode> }) {
  const base = o.seg ? `/${o.seg}` : ''
  return (
    <Route path={o.seg || '/'} key={o.seg || 'root'}>
      <Route index element={<Navigate to={`${base}/entrar`} replace />} />
      <Route path="entrar" element={<o.Login />} />
      <Route element={<o.Shell />}>
        <Route path="inicio" element={<o.Home />} />
        <Route path="assistente" element={<o.Assistente />} />
        {Object.entries(o.extra ?? {}).map(([p, E]) => <Route key={p} path={p} element={<E />} />)}
        <Route path=":tool" element={<o.Tool />} />
      </Route>
    </Route>
  )
}
