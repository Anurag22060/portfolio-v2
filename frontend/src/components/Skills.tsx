import type { SkillGroup } from '../types'
import { Reveal } from './Reveal'
import { Burst } from './Doodles'
import { Section } from './Section'

export function Skills({ skills }: { skills: SkillGroup[] }) {
  return (
    <Section id="skills" no="3" title="Tools I use" band="butter" decor={<Burst className="absolute top-16 right-12 hidden size-16 rotate-6 text-ink sm:block" />}>
      <div className="divide-y divide-line">
        {skills.map((g) => (
          <Reveal key={g.group}>
            <div className="grid gap-2 py-6 first:pt-0 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-8">
              <h3 className="font-hand -rotate-1 text-3xl leading-none">{g.group}</h3>
              <p className="display text-2xl leading-snug sm:text-3xl">{g.skills.join(', ')}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
