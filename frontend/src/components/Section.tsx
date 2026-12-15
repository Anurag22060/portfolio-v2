import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export type Band = 'paper' | 'ink' | 'butter' | 'teal' | 'tomato'

/** A full-width coloured band with an editorial margin label (sticker number + title) on the left. */
export function Section({
  id, no, title, band, children, decor,
}: { id: string; no: string; title: string; band: Band; children: ReactNode; decor?: ReactNode }) {
  return (
    <section id={id} className={`band-${band} relative overflow-hidden`}>
      {decor}
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <Reveal className="self-start lg:sticky lg:top-28">
          <span className="inline-grid size-14 -rotate-6 place-items-center rounded-full border-2 border-fg font-hand text-3xl leading-none">
            {no}
          </span>
          <h2 className="display mt-4 text-4xl leading-[1.02] sm:text-5xl">{title}</h2>
        </Reveal>
        <div>{children}</div>
      </div>
    </section>
  )
}
