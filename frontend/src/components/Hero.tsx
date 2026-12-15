import { motion } from 'framer-motion'
import type { Experience, Profile, SkillGroup } from '../types'
import { useResumeAvailable } from './useResume'

const rise = (i: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
})

const btn = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition'

export function Hero({ profile, experience, skills }: { profile: Profile; experience: Experience[]; skills: SkillGroup[] }) {
  const resume = useResumeAvailable()
  const current = experience[0]
  const role = current?.roles[0]
  const [first, ...rest] = profile.fullName.split(' ')
  const marquee = skills.flatMap((g) => g.skills)

  return (
    <div id="top" className="relative overflow-hidden border-b border-line">
      {/* soft accent glow + faint grid: decorative only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -top-40 -right-32 size-[34rem] rounded-full bg-accent/25 blur-[110px]" />
        <div className="animate-float absolute -bottom-52 -left-40 size-[30rem] rounded-full bg-accent/15 blur-[120px] [animation-delay:-7s]" />
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          style={{
            backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[min(calc(100svh-4rem),52rem)] max-w-6xl flex-col justify-center px-5 pt-16 pb-24 sm:px-8">
        {role && (
          <motion.p {...rise(0)} className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-card/70 px-4 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {role.title} at {current.company}
          </motion.p>
        )}
        <motion.h1 {...rise(1)} className="font-serif text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
          {first}
          <br />
          <span className="text-accent italic">{rest.join(' ')}</span>
        </motion.h1>
        <motion.p {...rise(2)} className="mt-8 max-w-xl text-xl text-muted sm:text-2xl">
          {profile.headline}. Spring Boot, PostgreSQL and React, built, tested and deployed end to end.
        </motion.p>
        <motion.div {...rise(3)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className={`${btn} bg-accent text-bg hover:brightness-110`}>
            View projects <span aria-hidden="true">↓</span>
          </a>
          {resume && (
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={`${btn} border border-line hover:border-accent hover:text-accent`}>
              Resume
            </a>
          )}
          <a href="#contact" className={`${btn} text-muted hover:text-fg`}>Get in touch →</a>
        </motion.div>
        <motion.div {...rise(4)} className="mt-14 flex gap-5 text-sm text-muted">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">GitHub</a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-accent hover:underline">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:text-accent hover:underline">{profile.email}</a>
        </motion.div>
      </div>

      <div aria-hidden="true" className="relative overflow-hidden border-t border-line bg-bg/60 py-4 backdrop-blur">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-sm tracking-wide text-muted">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
