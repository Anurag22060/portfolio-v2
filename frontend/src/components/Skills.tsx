import type { SkillGroup } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <Section id="skills" eyebrow="Skills" title="What I build with.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.07} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-card p-6">
              <h3 className="mb-4 font-serif text-xl tracking-tight">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 text-sm transition hover:border-accent hover:text-accent">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
