import { motion } from 'framer-motion'
import type { Experience, Profile } from '../types'
import { HeroScene } from './HeroScene'
import { useResumeAvailable } from './useResume'

const rise = (i: number) => ({
  initial: { y: 14 },
  animate: { y: 0 },
  transition: { duration: 0.6, delay: 0.05 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
})

const btn = 'inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition'
const link = 'underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent'

export function Hero({ profile, experience }: { profile: Profile; experience: Experience[] }) {
  const resume = useResumeAvailable()
  const current = experience[0]
  const role = current?.roles[0]

  return (
    <div id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 right-[-10rem] size-[38rem] rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto grid min-h-[min(calc(100svh-4rem),48rem)] max-w-6xl items-center gap-6 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {role && (
            <motion.p {...rise(0)} className="text-sm font-medium tracking-widest text-accent uppercase">
              {role.title} · {current.company}
            </motion.p>
          )}
          <motion.h1 {...rise(1)} className="display mt-4 text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
            {profile.fullName}
          </motion.h1>
          <motion.p {...rise(2)} className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
            Java full stack developer. I build backends with Spring Boot and PostgreSQL, and the React interfaces that sit on top of them.
          </motion.p>
          <motion.div {...rise(3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={`${btn} bg-accent text-on-accent hover:brightness-110`}>View projects</a>
            {resume && (
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={`${btn} border border-line hover:border-accent hover:text-accent`}>Resume</a>
            )}
            <a href="#contact" className={`${btn} text-muted hover:text-fg`}>Contact</a>
          </motion.div>
          <motion.p {...rise(4)} className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
            <a href={`mailto:${profile.email}`} className={link}>{profile.email}</a>
          </motion.p>
        </div>
        <motion.div {...rise(2)}>
          <HeroScene />
        </motion.div>
      </div>
    </div>
  )
}
