import { Link, Outlet, useLocation } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { MarkContext, useThemeClass } from '../brand'
import { fixedCol, Frame } from '../Frame'
import { useChat } from '../useChat'
import { Mark, mono } from './brand'
import { BASE } from './config'

const STATE = { idle: 'PRONTA', thinking: 'PROCESSANDO', responding: 'RESPONDENDO' }

/** m7 · Carbono — painéis deslizantes; uma faixa de status fina leva à ANA. */
export function Shell() {
  useThemeClass('theme-m7', '#0a0b0c')
  const chat = useChat()
  const { pathname } = useLocation()
  const inChat = pathname.endsWith('/assistente')
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="#050505" className="weave">
        <main className="flex flex-1 flex-col pb-16">
          <Outlet context={chat} />
        </main>
        {!inChat && (
          <Link to={BASE + '/assistente'} className={cn(fixedCol, 'safe-bottom bottom-0 z-40 flex items-center gap-3 border-t-[0.5px] border-line bg-canvas/90 px-5 py-3.5 backdrop-blur-xl')}>
            <span className={cn('size-1.5 rounded-full bg-brand-600', chat.anaState !== 'idle' && 'motion-safe:animate-ping')} />
            <span className={cn(mono, 'text-ink-black')}>ANA · {STATE[chat.anaState]}</span>
            <span className="ml-auto text-[14px] font-w300 text-slate-gray">Conversar →</span>
          </Link>
        )}
      </Frame>
    </MarkContext.Provider>
  )
}
