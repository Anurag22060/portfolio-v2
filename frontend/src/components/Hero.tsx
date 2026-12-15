import { motion } from 'framer-motion'
import type { Experience, Profile } from '../types'
import { Badge } from './Badge'
import { Burst, Squiggle } from './Doodles'
import { HeroScene } from './HeroScene'
import { useResumeAvailable } from './useResume'

const rise = (i: number) => ({
  initial: { y: 16 },
  animate: { y: 0 },
  transition: { duration: 0.7, delay: 0.05 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
})

const btn = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition'

export function Hero({ profile, experience }: { profile: Profile; experience: Experience[] }) {
  const resume = useResumeAvailable()
  const current = experience[0]
  const role = current?.roles[0]
  const [first, ...rest] = profile.fullName.split(' ')

  return (
    <div id="top" className="band-tomato relative overflow-hidden">
      <Burst className="absolute top-24 left-[46%] hidden size-12 rotate-12 text-ink lg:block" />
      <Squiggle className="absolute bottom-10 left-6 hidden w-40 text-ink/80 sm:block" />
      <Badge text="JAVA · SPRING BOOT · REACT · POSTGRES · " className="absolute top-8 right-5 z-10 hidden rotate-12 sm:grid lg:top-12 lg:right-12" />
      <div className="relative mx-auto grid min-h-[min(calc(100svh-4rem),50rem)] max-w-6xl items-center gap-4 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.p {...rise(0)} className="font-hand -rotate-2 text-5xl text-ink">hi, I'm</motion.p>
          <motion.h1 {...rise(1)} className="display mt-1 text-6xl leading-[0.92] sm:text-7xl xl:text-[6.5rem]">
            {first}<br />{rest.join(' ')}
            <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true" className="mt-2 block h-3.5 w-3/4 text-cream">
              <path d="M3 12C60 3 120 16 170 8s90-5 127 2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </motion.h1>
          <motion.p {...rise(2)} className="mt-9 max-w-lg text-xl leading-relaxed font-medium">
            I build backends in Java and Spring Boot, and the React screens that sit on top of them.
            {role && <> Right now I'm a {role.title} at {current.company}.</>}
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={`${btn} bg-ink text-cream shadow-[4px_4px_0_0_var(--cream)] hover:-translate-y-0.5`}>See what I've built</a>
            {resume && (
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={`${btn} border-2 border-ink hover:bg-ink hover:text-cream`}>Resume</a>
            )}
            <a href="#contact" className={`${btn} underline underline-offset-4`}>or say hello →</a>
          </motion.div>
          <motion.p {...rise(4)} className="mt-12 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-cream">GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-cream">LinkedIn</a>
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-cream">{profile.email}</a>
          </motion.p>
        </div>
        <motion.div {...rise(2)}>
          <HeroScene />
        </motion.div>
      </div>
    </div>
  )
}
