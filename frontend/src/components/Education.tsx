import type { Profile } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Education({ profile }: { profile: Profile }) {
  return (
    <Section id="education" eyebrow="Education" title="Studies and certifications.">
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
        <Reveal>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-card">
            {profile.education.map((e) => (
              <li key={e.title} className="flex flex-wrap items-start justify-between gap-3 p-6">
                <div>
                  <h3 className="font-medium">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted">{e.institution}</p>
                  <p className="mt-1 text-sm text-muted">{e.period}</p>
                </div>
                {e.score && <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent">{e.score}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-4">
            {profile.certifications.map((c) => (
              <li key={c.name} className="rounded-2xl border border-line bg-card p-6">
                <p className="text-sm text-accent">{c.issuer}</p>
                <h3 className="mt-1 font-serif text-xl tracking-tight">{c.name}</h3>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
