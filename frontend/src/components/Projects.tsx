import { useEffect, useRef, useState } from 'react'
import type { Project } from '../types'
import { ProjectCover } from './ProjectCover'
import { Reveal } from './Reveal'
import { Loop, Star } from './Doodles'
import { Section } from './Section'
import { Tilt } from './Tilt'

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>
      ))}
    </ul>
  )
}

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const flip = index % 2 === 1
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Tilt className="relative rounded-xl">
          <span aria-hidden="true" className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 ${flip ? 'rotate-3' : '-rotate-3'} bg-butter/90 shadow-sm`} />
          <button
            type="button"
            onClick={onOpen}
            aria-label={`${project.name}: open details`}
            className={`block w-full overflow-hidden rounded-xl border-2 border-fg bg-card shadow-[10px_10px_0_0_var(--accent)] ${flip ? 'rotate-1' : '-rotate-1'}`}
          >
            <ProjectCover project={project} className="aspect-[16/9] w-full" />
          </button>
        </Tilt>
      </div>
      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="font-hand text-4xl text-accent">project {index + 1}</p>
        <h3 className="display mt-1 text-4xl sm:text-5xl">{project.name}</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.tagline}</p>
        <p className="mt-5 text-sm leading-relaxed text-muted/90">{project.technologies.slice(0, 7).join(' · ')}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <button type="button" onClick={onOpen} className="rounded-full border-2 border-fg bg-fg px-5 py-2.5 font-semibold text-bg shadow-[3px_3px_0_0_var(--accent)] transition hover:-translate-y-0.5">
            How it works
          </button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline decoration-2 underline-offset-4 hover:text-accent">
              Open the live site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
    document.documentElement.style.overflow = project ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
      aria-labelledby="project-title"
      className="band-paper m-auto max-h-[90svh] w-[min(46rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-xl border-2 border-fg p-0 shadow-[10px_10px_0_0_var(--accent)]"
    >
      {project && (
        <div>
          <ProjectCover project={project} className="aspect-[16/7] w-full" />
          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 id="project-title" className="display text-3xl sm:text-4xl">{project.name}</h3>
              <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted hover:border-accent hover:text-accent">✕</button>
            </div>
            <p className="text-lg text-muted">{project.description}</p>
            {project.note && (
              <p className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm">{project.note}</p>
            )}
            {project.highlights.length > 0 && (
              <div>
                <h4 className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">Highlights</h4>
                <ul className="space-y-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />{h}</li>
                  ))}
                </ul>
              </div>
            )}
            <Chips items={project.technologies} />
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-bg hover:brightness-110">Visit live site ↗</a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-6 py-2.5 text-sm hover:border-accent hover:text-accent">Source code ↗</a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Projects({ projects }: { projects: Project[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const open = projects.find((p) => p.slug === openSlug) ?? null
  return (
    <Section id="projects" no="1" title="Things I've built" band="paper" decor={<><Star className="absolute top-16 right-10 hidden size-14 rotate-12 text-accent sm:block" /><Loop className="absolute bottom-24 left-4 hidden w-24 text-accent lg:block" /></>}>
      <div className="space-y-24 sm:space-y-32">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <ProjectRow project={p} index={i} onOpen={() => setOpenSlug(p.slug)} />
          </Reveal>
        ))}
      </div>
      <ProjectDialog project={open} onClose={() => setOpenSlug(null)} />
    </Section>
  )
}
