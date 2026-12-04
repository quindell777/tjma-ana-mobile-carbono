import { Component, Suspense, type ComponentType, type CSSProperties, type LazyExoticComponent, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { hasWebGL, useReducedMotion } from '@/components/three/support'
import type { AnaState } from './useChat'

export interface SceneProps { state: AnaState; reduced: boolean }

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

const LABEL: Record<AnaState, string> = { idle: 'ANA pronta', thinking: 'ANA analisando', responding: 'ANA respondendo' }

/** Moldura comum das cenas 3D: carrega sob demanda, cai para a marca estática sem WebGL. */
export function Presence3D({ Scene, fallback, state = 'idle', className, style }: { Scene: LazyExoticComponent<ComponentType<SceneProps>>; fallback: ReactNode; state?: AnaState; className?: string; style?: CSSProperties }) {
  const reduced = useReducedMotion()
  return (
    <div role="img" aria-label={LABEL[state]} className={cn('relative', className)} style={style}>
      {hasWebGL() ? (
        <Boundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Scene state={state} reduced={reduced} />
          </Suspense>
        </Boundary>
      ) : (
        fallback
      )}
    </div>
  )
}
