import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { SceneProps } from '../Presence3D'
import { SceneCanvas, SPEED, themeColors } from './common'

/** Textura de sarja 2x2 de fibra de carbono, desenhada em canvas. */
function useWeave() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const cell = 16
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const horiz = ((x + y) >> 1) % 2 === 0
        const grad = horiz ? g.createLinearGradient(x * cell, 0, x * cell + cell, 0) : g.createLinearGradient(0, y * cell, 0, y * cell + cell)
        grad.addColorStop(0, '#1a1b1e')
        grad.addColorStop(0.5, '#6a6e76')
        grad.addColorStop(1, '#1a1b1e')
        g.fillStyle = grad
        g.fillRect(x * cell, y * cell, cell, cell)
      }
    }
    const t = new THREE.CanvasTexture(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(2, 2.5)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [])
}

/** m7 · Carbono — três lâminas de fibra de carbono; entre elas, um filete laranja que acende ao pensar. */
function Plies({ state, reduced }: SceneProps) {
  const C = useMemo(themeColors, [])
  const weave = useWeave()
  const root = useRef<THREE.Group>(null)
  const plies = useRef<(THREE.Group | null)[]>([])
  const seams = useRef<(THREE.MeshStandardMaterial | null)[]>([])
  const gap = useRef(0.16)
  const speed = useRef(1)
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    speed.current += ((reduced ? 0 : SPEED[state]) - speed.current) * 0.05
    gap.current += ((state === 'thinking' ? 0.42 : state === 'responding' ? 0.28 : 0.16) - gap.current) * 0.06
    if (root.current && !reduced) root.current.rotation.y += dt * 0.25 * speed.current
    plies.current.forEach((p, i) => {
      if (!p) return
      p.position.y = (i - 1) * gap.current
      p.rotation.y = (i - 1) * (state === 'thinking' ? 0.22 : 0.08)
    })
    const glow = state === 'idle' ? 0.6 : 2.2 + Math.sin(t * 8) * 0.8
    seams.current.forEach((m) => m && (m.emissiveIntensity += (glow - m.emissiveIntensity) * 0.15))
  })
  return (
    <group position={[0, 0.25, 0]}>
    <group ref={root} rotation={[0.42, 0.5, 0]}>
      {[0, 1, 2].map((i) => (
        <group key={i} ref={(el) => { plies.current[i] = el }}>
          <RoundedBox args={[1.5, 0.08, 1.9]} radius={0.035} smoothness={4}>
            <meshPhysicalMaterial map={weave} metalness={0.2} roughness={0.38} clearcoat={1} clearcoatRoughness={0.08} />
          </RoundedBox>
          {i < 2 && (
            <mesh position={[0, 0.06, 0.96]}>
              <boxGeometry args={[1.4, 0.008, 0.008]} />
              <meshStandardMaterial ref={(m) => { seams.current[i] = m }} color={C.b600} emissive={C.b600} emissiveIntensity={0.6} toneMapped={false} />
            </mesh>
          )}
        </group>
      ))}
    </group>
    </group>
  )
}

export default function CarbonScene(props: SceneProps) {
  return (
    <SceneCanvas camera={{ position: [0, 0.3, 4.6], fov: 40 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 4, 3]} intensity={1.4} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} position={[0, 5, 1]} scale={[8, 0.6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-5, 0, 0]} scale={[0.6, 6, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.2} position={[5, 1, -1]} scale={[0.6, 6, 1]} color="#ff9a6a" />
      </Environment>
      <Plies {...props} />
    </SceneCanvas>
  )
}
