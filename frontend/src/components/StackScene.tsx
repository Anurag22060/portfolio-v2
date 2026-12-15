import { Html, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { MathUtils } from 'three'
import type { Group } from 'three'

/** "Full stack" as an object: three layers (UI, API, database) that pull apart on hover or tap. */

const LAYERS = [
  { label: 'Frontend', sub: 'React · TypeScript' },
  { label: 'API', sub: 'Spring Boot' },
  { label: 'Database', sub: 'PostgreSQL · Flyway' },
] as const

const PALETTE = {
  dark: { ui: '#ff8a4c', api: '#3b352e', db: '#6a5f52', detail: '#f4efe6' },
  light: { ui: '#d9480f', api: '#2a251f', db: '#9c8c74', detail: '#fff8ee' },
}
type Colors = (typeof PALETTE)['dark']

function useDark() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])
  return dark
}

function Slab({ color, children }: { color: string; children?: React.ReactNode }) {
  return (
    <>
      <RoundedBox args={[4, 0.42, 4]} radius={0.09} smoothness={4}>
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.05} />
      </RoundedBox>
      {children}
    </>
  )
}

function Layer({ index, gap, open, colors }: { index: number; gap: React.RefObject<number>; open: boolean; colors: Colors }) {
  const ref = useRef<Group>(null)
  useFrame(() => {
    if (ref.current) ref.current.position.y = (1 - index) * gap.current
  })
  const d = colors.detail
  const mat = <meshStandardMaterial color={d} roughness={0.5} />
  return (
    <group ref={ref}>
      {index === 0 && (
        <Slab color={colors.ui}>
          <RoundedBox args={[2.2, 0.12, 0.9]} radius={0.04} position={[-0.5, 0.27, -1.1]}>{mat}</RoundedBox>
          <RoundedBox args={[1.2, 0.12, 1.5]} radius={0.04} position={[-1.15, 0.27, 0.5]}>{mat}</RoundedBox>
          <RoundedBox args={[1.5, 0.12, 0.45]} radius={0.04} position={[0.85, 0.27, 0.3]}>{mat}</RoundedBox>
          <RoundedBox args={[1.5, 0.12, 0.45]} radius={0.04} position={[0.85, 0.27, 1.1]}>{mat}</RoundedBox>
        </Slab>
      )}
      {index === 1 && (
        <Slab color={colors.api}>
          {[-1.2, -0.6, 0, 0.6, 1.2].map((x) => (
            <mesh key={x} position={[x, 0.3, 0]}>
              <sphereGeometry args={[0.17, 24, 24]} />
              <meshStandardMaterial color={x === 0 ? colors.ui : d} roughness={0.35} />
            </mesh>
          ))}
          <RoundedBox args={[2.8, 0.05, 0.08]} radius={0.02} position={[0, 0.3, 0]}>{mat}</RoundedBox>
        </Slab>
      )}
      {index === 2 && (
        <Slab color={colors.db}>
          {[0.27, 0.45, 0.63].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <cylinderGeometry args={[1, 1, 0.14, 48]} />
              <meshStandardMaterial color={d} roughness={0.5} />
            </mesh>
          ))}
        </Slab>
      )}
      <Html position={[2.35, 0, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[10, 0]}>
        <div
          className="font-sans text-sm whitespace-nowrap text-fg transition-all duration-500"
          style={{ opacity: open ? 1 : 0, transform: `translateX(${open ? 0 : -8}px)` }}
        >
          <span className="font-hand text-2xl text-accent">{LAYERS[index].label}</span>
          <span className="ml-2 text-muted">{LAYERS[index].sub}</span>
        </div>
      </Html>
    </group>
  )
}

function Stack({ colors, animate }: { colors: Colors; animate: boolean }) {
  const [open, setOpen] = useState(false)
  const gap = useRef(0.62)
  useFrame(() => {
    gap.current = MathUtils.lerp(gap.current, open ? 1.55 : 0.62, 0.08)
  })
  return (
    <group
      rotation={[0, -0.5, 0]}
      onPointerOver={() => setOpen(true)}
      onPointerOut={() => setOpen(false)}
      onClick={() => setOpen((o) => !o)}
      scale={animate ? 1 : 0.95}
    >
      {[0, 1, 2].map((i) => (
        <Layer key={i} index={i} gap={gap} open={open} colors={colors} />
      ))}
    </group>
  )
}

export default function StackScene({ active, reduced, coarse }: { active: boolean; reduced: boolean; coarse: boolean }) {
  const dark = useDark()
  const colors = dark ? PALETTE.dark : PALETTE.light
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [8.4, 5.8, 10], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active && !reduced ? 'always' : 'demand'}
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 9, 6]} intensity={2.4} />
      <directionalLight position={[-6, 2, -4]} intensity={0.7} color={dark ? '#ff9d66' : '#ffd2b0'} />
      <Stack colors={colors} animate={!reduced} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={!coarse}
        autoRotate={!reduced}
        autoRotateSpeed={0.7}
        minPolarAngle={Math.PI / 3.6}
        maxPolarAngle={Math.PI / 2.3}
      />
    </Canvas>
  )
}
