import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Coluna de celular: ocupa a tela no aparelho; no computador fica centralizada (até 440px)
 * sobre um fundo do tema. Com `wide`, a partir de 768px ocupa a largura toda (layout de abas).
 */
export function Frame({ children, backdrop, className, style, wide }: { children: ReactNode; backdrop?: string; className?: string; style?: CSSProperties; wide?: boolean }) {
  return (
    <div className="min-h-dvh" style={{ background: backdrop ?? 'var(--color-mist-gray)' }}>
      <div className={cn('relative mx-auto flex min-h-dvh w-full max-w-[440px] flex-col overflow-x-clip bg-canvas sm:shadow-modal', wide && 'md:max-w-none md:shadow-none', className)} style={style}>
        {children}
      </div>
    </div>
  )
}

/** Classe para barras fixas que respeitam a coluna de 440px. */
export const fixedCol = 'fixed inset-x-0 mx-auto w-full max-w-[440px]'
