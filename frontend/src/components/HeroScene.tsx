import { Suspense, lazy, useEffect, useRef, useState } from 'react'

// three.js is large: load it in its own chunk, after the page is interactive.
const StackScene = lazy(() => import('./StackScene'))

function hasWebGL(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

export function HeroScene() {
  const box = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [coarse] = useState(() => matchMedia('(pointer: coarse)').matches)

  useEffect(() => {
    if (!hasWebGL()) return
    // Start loading three.js only after the page has finished loading and the browser is idle.
    let t: ReturnType<typeof setTimeout>
    const start = () => {
      t = setTimeout(() => {
        if ('requestIdleCallback' in window) requestIdleCallback(() => setReady(true), { timeout: 3000 })
        else setReady(true)
      }, coarse ? 8000 : 3500)
    }
    // Real visitors who start scrolling or moving the mouse get the scene right away.
    const early = () => setReady(true)
    addEventListener('pointermove', early, { once: true, passive: true })
    addEventListener('scroll', early, { once: true, passive: true })
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    return () => {
      clearTimeout(t)
      removeEventListener('load', start)
      removeEventListener('pointermove', early)
      removeEventListener('scroll', early)
    }
  }, [coarse])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={box} className="relative h-[24rem] w-full sm:h-[30rem] lg:h-[36rem]">
      <div aria-hidden="true" className="absolute inset-0 animate-[fade_0.8s_ease-out]">
        {ready && (
          <Suspense fallback={null}>
            <StackScene active={inView} reduced={reduced} coarse={coarse} />
          </Suspense>
        )}
      </div>
      <p className="pointer-events-none absolute right-2 bottom-2 text-xs text-muted sm:right-8">
        {coarse ? 'Tap to separate the layers' : 'Drag to rotate · hover to separate the layers'}
      </p>
    </div>
  )
}
