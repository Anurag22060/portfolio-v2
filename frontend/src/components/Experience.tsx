import { formatMonth } from '../lib'
import type { Experience as Exp } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Experience({ experience }: { experience: Exp[] }) {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked, and how the role grew.">
      <div className="space-y-6">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.05}>
            <article className="grid gap-6 rounded-2xl border border-line bg-card p-6 sm:p-8 md:grid-cols-[14rem_1fr]">
              <div>
                <h3 className="font-serif text-2xl tracking-tight">{e.company}</h3>
                <p className="mt-1 text-sm text-muted">{e.kind === 'JOB' ? 'Full-time' : 'Internship'}</p>
              </div>
              <div>
                <ol className="relative space-y-5 border-l border-line pl-6">
                  {e.roles.map((r, idx) => {
                    const current = r.endDate === null
                    return (
                      <li key={r.title + r.startDate} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute top-1.5 -left-[1.9rem] size-2.5 rounded-full border-2 ${current ? 'border-accent bg-accent' : 'border-line bg-card'}`}
                        />
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className={`font-medium ${idx === 0 ? '' : 'text-fg/90'}`}>{r.title}</span>
                          {current && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent">Current</span>}
                        </p>
                        <p className="text-sm text-muted">
                          {formatMonth(r.startDate)} – {formatMonth(r.endDate)}
                        </p>
                      </li>
                    )
                  })}
                </ol>
                {e.bullets.length > 0 && (
                  <ul className="mt-6 space-y-2 text-muted">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
