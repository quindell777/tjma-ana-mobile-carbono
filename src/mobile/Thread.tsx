import { useEffect, useRef, type ReactNode } from 'react'
import { MessageView, TypingIndicator } from '@/pages/assistente/MessageView'
import type { Chat } from './useChat'

/** Lista de mensagens rolável (rola sozinha ao chegar mensagem). */
export function Thread({ chat, empty, className }: { chat: Chat; empty?: ReactNode; className?: string }) {
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
    // a resposta cresce palavra a palavra: rola de novo quando ela assenta
    const t = setTimeout(() => end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 700)
    return () => clearTimeout(t)
  }, [chat.active.messages.length, chat.typing, chat.activeId])
  const isEmpty = chat.active.messages.length === 0 && !chat.typing
  return (
    <div className={className}>
      {isEmpty && empty}
      <div className="flex flex-col gap-5">
        {chat.active.messages.map((m) => <MessageView key={m.id} message={m} />)}
        {chat.typing && <TypingIndicator />}
      </div>
      <div ref={end} className="h-px" />
    </div>
  )
}
