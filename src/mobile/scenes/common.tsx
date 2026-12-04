import { Canvas, type CanvasProps } from '@react-three/fiber'
import { useState } from 'react'
import { brandColor } from '@/components/three/support'

/** Canvas transparente com entrada suave (o WebGL leva um instante para o primeiro quadro). */
export function SceneCanvas({ children, camera, ...rest }: CanvasProps) {
  const [ready, setReady] = useState(false)
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={camera}
      onCreated={() => requestAnimationFrame(() => setReady(true))}
      style={{ background: 'transparent', opacity: ready ? 1 : 0, transition: 'opacity 600ms ease-out' }}
      {...rest}
    >
      {children}
    </Canvas>
  )
}

/** Paleta da cena lida dos tokens do tema ativo. */
export function themeColors() {
  return {
    b50: brandColor('--color-brand-50', '#eef'),
    b100: brandColor('--color-brand-100', '#dde'),
    b300: brandColor('--color-brand-300', '#99c'),
    b400: brandColor('--color-brand-400', '#77b'),
    b500: brandColor('--color-brand-500', '#55a'),
    b600: brandColor('--color-brand-600', '#449'),
    b700: brandColor('--color-brand-700', '#338'),
    b900: brandColor('--color-brand-900', '#113'),
    sky: brandColor('--color-sky-400', '#4af'),
    indigo: brandColor('--color-indigo-400', '#a6f'),
    paper: brandColor('--color-paper-white', '#fff'),
    ink: brandColor('--color-ink-black', '#111'),
  }
}

/** Alvos por estado da ANA, interpolados a cada quadro. */
export const SPEED = { idle: 1, thinking: 3.2, responding: 1.8 } as const
