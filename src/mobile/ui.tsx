import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Peças mínimas das telas mobile; tudo vem dos tokens do tema ativo. */
export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn('rounded-card bg-paper-white p-4 shadow-hairline', className)}>{children}</section>
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('px-1 text-xs font-w480 tracking-[0.08em] text-slate-gray uppercase', className)}>{children}</p>
}

export function Primary({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...p}
      className={cn(
        'inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 text-[15px] font-w480 text-on-brand shadow-brand transition-transform active:scale-[0.98] disabled:opacity-50',
        className,
      )}
    />
  )
}

export function Ghost({ className, ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...p}
      className={cn('inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-paper-white px-4 text-[15px] active:scale-[0.98]', className)}
    />
  )
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn('relative h-7 w-12 shrink-0 rounded-full transition-colors', on ? 'bg-brand-600' : 'bg-mist-gray')}
    >
      <span className={cn('absolute top-1 left-1 size-5 rounded-full bg-paper-white shadow-popover transition-transform', on && 'translate-x-5')} />
    </button>
  )
}

/** Linha de lista estilo nativo: ícone, título, subtítulo, ação à direita. */
export function Row({ icon, title, sub, right, onClick }: { icon?: ReactNode; title: ReactNode; sub?: ReactNode; right?: ReactNode; onClick?: () => void }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag onClick={onClick} className="flex w-full items-center gap-3 py-3 text-left">
      {icon && <span className="grid size-10 shrink-0 place-items-center rounded-card-sm bg-brand-50 text-brand-700">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-w480">{title}</span>
        {sub && <span className="block truncate text-[13px] text-slate-gray">{sub}</span>}
      </span>
      {right}
    </Tag>
  )
}

export function Divided({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line">{children}</div>
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="px-1 text-[13px] text-slate-gray">{label}</span>
      {children}
    </label>
  )
}

export const inputCls = 'h-12 w-full rounded-input border border-line bg-paper-white px-4 text-[16px] outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100'
export const areaCls = 'min-h-32 w-full rounded-input border border-line bg-paper-white p-4 text-[16px] leading-relaxed outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100'
