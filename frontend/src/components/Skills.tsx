import type { SkillGroup } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <Section id="skills" no="03" title="Tools I use">
      <div className="divide-y divide-line">
        {skills.map((g) => (
          <Reveal key={g.group}>
            <div className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <h3 className="font-serif text-xl tracking-tight">{g.group}</h3>
              <p className="text-lg leading-relaxed text-muted">{g.skills.join(', ')}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
