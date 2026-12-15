import { formatMonth } from '../lib'
import type { Experience as Exp } from '../types'
import { Reveal } from './Reveal'
import { Squiggle } from './Doodles'
import { Section } from './Section'

export function Experience({ experience }: { experience: Exp[] }) {
  return (
    <Section id="experience" no="2" title="Where I've worked" band="ink" decor={<Squiggle className="absolute top-20 right-8 hidden w-40 text-accent sm:block" />}>
      <div className="divide-y divide-line">
        {experience.map((e) => (
          <Reveal key={e.company}>
            <article className="py-9 first:pt-0">
              <h3 className="display text-3xl sm:text-4xl">
                {e.company}
                <span className="ml-3 align-middle font-sans text-sm font-normal text-muted">
                  {e.kind === 'JOB' ? '' : 'internship'}
                </span>
              </h3>
              <ol className="mt-5 space-y-3">
                {e.roles.map((r) => (
                  <li key={r.title + r.startDate} className="grid gap-x-8 gap-y-0.5 sm:grid-cols-[11rem_1fr]">
                    <span className="text-sm text-muted tabular-nums">
                      {formatMonth(r.startDate)} – {formatMonth(r.endDate)}
                    </span>
                    <span>
                      {r.title}
                      {r.endDate === null && <span className="ml-2 font-hand text-2xl text-accent">← now</span>}
                    </span>
                  </li>
                ))}
              </ol>
              {e.bullets.length > 0 && (
                <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
