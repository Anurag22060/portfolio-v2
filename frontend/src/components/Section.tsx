import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Section with a quiet margin label (number + title) on the left and content on the right. `alt` shades the background slightly. */
export function Section({ id, no, title, alt = false, children }: { id: string; no: string; title: string; alt?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`border-t border-line ${alt ? 'bg-alt' : ''}`}>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-28">
          <p className="text-sm font-medium tracking-widest text-accent tabular-nums">{no}</p>
          <h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">{title}</h2>
        </Reveal>
        <div>{children}</div>
      </div>
    </section>
  )
}
