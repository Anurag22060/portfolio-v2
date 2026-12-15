import type { Profile } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Education({ profile }: { profile: Profile }) {
  return (
    <Section id="education" no="4" title="School & certificates" band="paper">
      <div className="divide-y divide-line">
        {profile.education.map((e) => (
          <Reveal key={e.title}>
            <div className="grid gap-x-8 gap-y-1 py-6 first:pt-0 sm:grid-cols-[11rem_1fr_auto]">
              <span className="text-sm text-muted tabular-nums">{e.period}</span>
              <div>
                <h3 className="font-medium">{e.title}</h3>
                <p className="text-sm text-muted">{e.institution}</p>
              </div>
              {e.score && <span className="inline-block h-fit -rotate-3 rounded-full border-2 border-accent px-4 py-1 font-hand text-2xl leading-tight text-accent">{e.score}</span>}
            </div>
          </Reveal>
        ))}
        <Reveal>
          <div className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[11rem_1fr]">
            <span className="text-sm text-muted">Certificates</span>
            <ul className="space-y-1.5">
              {profile.certifications.map((c) => (
                <li key={c.name}>
                  {c.name} <span className="text-sm text-muted">· {c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
