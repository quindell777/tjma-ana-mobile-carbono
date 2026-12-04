import { ArrowLeft, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { fixedCol } from '../Frame'
import { QUICK_ASKS, useChatCtx } from '../kit'
import { Thread } from '../Thread'
import { useAskFromState } from '../useAsk'
import { mono, Plies } from './brand'
import { BASE } from './config'

const STATE = { idle: 'PRONTA', thinking: 'PROCESSANDO', responding: 'RESPONDENDO' }

/** ANA m7: as lâminas de carbono se abrem e o filete acende enquanto ela pensa. */
export function Assistente() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="flex flex-1 flex-col">
      <header className="safe-top sticky top-0 z-30 flex items-center gap-2 border-b-[0.5px] border-line bg-canvas/85 px-3 py-1 backdrop-blur-xl">
        <Link to={BASE + '/inicio'} aria-label="Voltar aos painéis" className="grid size-9 place-items-center"><ArrowLeft size={18} strokeWidth={1.3} /></Link>
        <Plies size={54} state={chat.anaState} />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-w300 tracking-[0.2em]">ANA</p>
          <p className={cn(mono, chat.anaState !== 'idle' && 'text-brand-600')}>{STATE[chat.anaState]}</p>
        </div>
        <button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-9 place-items-center rounded-[3px] border-[0.5px] border-line"><Plus size={16} strokeWidth={1.3} /></button>
      </header>
      <Thread
        chat={chat}
        className="flex-1 px-4 pt-5 pb-24"
        empty={
          <ul className="pt-6">
            {QUICK_ASKS.map((q, i) => (
              <li key={q} className="border-b-[0.5px] border-line">
                <button onClick={() => chat.send(q)} className="flex w-full gap-3 py-3.5 text-left">
                  <span className="font-mono text-[11px] text-brand-600">Q{i + 1}</span>
                  <span className="text-[16px] font-w300">{q}</span>
                </button>
              </li>
            ))}
          </ul>
        }
      />
      <div className={cn(fixedCol, 'safe-bottom bottom-0 z-30 border-t-[0.5px] border-line bg-canvas/90 px-3 py-2.5 backdrop-blur-xl')}>
        <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} className="rounded-[4px] shadow-none" />
      </div>
    </div>
  )
}
