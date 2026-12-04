import { cn } from '@/lib/cn'
import { useMark } from '@/mobile/brand'

/** Marca da ANA: a versão ativa fornece a sua via MarkContext; sem ela, uma esfera em CSS. */
export function AnaMark({ size = 36, pulse = false, className }: { size?: number; pulse?: boolean; className?: string }) {
  const Mark = useMark()
  if (Mark) return <Mark size={size} pulse={pulse} className={className} />
  return (
    <span
      aria-hidden
      className={cn('relative inline-block shrink-0 rounded-full', pulse && 'motion-safe:animate-pulse', className)}
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle at 32% 28%, #ffffff 0%, var(--color-brand-100) 12%, var(--color-brand-400) 38%, var(--color-brand-600) 68%, var(--color-brand-900) 100%)',
      }}
    />
  )
}
