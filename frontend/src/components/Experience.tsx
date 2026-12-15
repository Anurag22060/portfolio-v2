import { formatMonth } from '../lib'
import type { Experience as Exp } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Experience({ experience }: { experience: Exp[] }) {
  return (
    <Section id="experience" no="02" title="Experience" alt>
      <div className="divide-y divide-line">
        {experience.map((e) => (
          <Reveal key={e.company}>
            <article className="py-9 first:pt-0">
              <h3 className="display text-2xl sm:text-3xl">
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
                      {r.endDate === null && <span className="ml-2 text-xs font-medium tracking-wide text-accent uppercase">Current</span>}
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
