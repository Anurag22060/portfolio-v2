import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Editorial two-column section: a sticky margin label on the left, content on the right. */
export function Section({ id, no, title, children }: { id: string; no: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-28">
          <p className="font-hand text-3xl leading-none text-accent">{no}</p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">{title}</h2>
        </Reveal>
        <div>{children}</div>
      </div>
    </section>
  )
}
