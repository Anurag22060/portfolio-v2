import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <Reveal>
        <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">{eyebrow}</p>
        <h2 className="mb-12 max-w-2xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}
