import { ArrowUp, Plus } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/cn'

/** Compositor de mensagem para celular: cresce até 5 linhas, Enter envia (Shift+Enter quebra). */
export function Composer({ onSend, disabled, onPlus, placeholder = 'Mensagem para a ANA', className }: { onSend: (t: string) => void; disabled?: boolean; onPlus?: () => void; placeholder?: string; className?: string }) {
  const [text, setText] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)
  function send() {
    const v = text.trim()
    if (!v || disabled) return
    onSend(v)
    setText('')
    if (ref.current) ref.current.style.height = ''
  }
  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }
  return (
    <div className={cn('flex items-end gap-2 rounded-[26px] border border-line bg-paper-white p-1.5 shadow-popover', className)}>
      {onPlus && (
        <button onClick={onPlus} aria-label="Ferramentas" className="grid size-10 shrink-0 place-items-center rounded-full text-slate-gray hover:bg-mist-gray">
          <Plus size={20} />
        </button>
      )}
      <textarea
        ref={ref}
        rows={1}
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          e.target.style.height = ''
          e.target.style.height = Math.min(e.target.scrollHeight, 132) + 'px'
        }}
        onKeyDown={onKey}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn('max-h-[132px] min-h-10 flex-1 resize-none bg-transparent py-2 text-[16px] leading-6 outline-none', !onPlus && 'pl-3')}
      />
      <button onClick={send} disabled={!text.trim() || disabled} aria-label="Enviar" className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 text-on-brand transition-opacity disabled:opacity-30">
        <ArrowUp size={19} />
      </button>
    </div>
  )
}
