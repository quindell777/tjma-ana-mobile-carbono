import { lazy } from 'react'
import { cn } from '@/lib/cn'
import type { MarkProps } from '../brand'
import { Presence3D } from '../Presence3D'
import type { AnaState } from '../useChat'

const CarbonScene = lazy(() => import('../scenes/CarbonScene'))

/** Marca m7: quadrado de trama de carbono com um filete laranja diagonal. */
export function Mark({ size = 36, pulse, className }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={cn('shrink-0', pulse && 'motion-safe:animate-pulse', className)} aria-hidden>
      <defs>
        <pattern id="m7w" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#141517" />
          <rect width="3" height="3" fill="#2a2c30" />
          <rect x="3" y="3" width="3" height="3" fill="#2a2c30" />
        </pattern>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="3" fill="url(#m7w)" stroke="#3a3c40" strokeWidth=".8" />
      <line x1="9" y1="31" x2="31" y2="9" stroke="var(--color-brand-600)" strokeWidth="1.6" />
    </svg>
  )
}

export function Plies({ state, className, size }: { state?: AnaState; className?: string; size: number | string }) {
  return <Presence3D Scene={CarbonScene} state={state} className={className} style={{ width: size, height: size }} fallback={<span className="grid size-full place-items-center"><Mark size={typeof size === "number" ? size * 0.45 : 110} /></span>} />
}

export const mono = 'font-mono text-[10.5px] tracking-[0.14em] uppercase text-ash-gray'
export const line = 'border-[0.5px] border-line'
