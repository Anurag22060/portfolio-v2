import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import type { Project } from '../types'
import { ProjectCover } from './ProjectCover'
import { Reveal } from './Reveal'
import { Section } from './Section'

const MAX_CHIPS = 5

function Chips({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>
      ))}
      {max && items.length > max && <li className="px-1 py-0.5 text-xs text-muted">+{items.length - max}</li>}
    </ul>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  // Cursor-following spotlight: pure CSS variables, no re-render.
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <article
      onPointerMove={move}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--accent-soft), transparent 60%)' }}
      />
      <ProjectCover project={project} className="aspect-[16/9] w-full" />
      <div className="relative flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="font-serif text-2xl tracking-tight">
            <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:z-20 after:content-['']">
              {project.name}
            </button>
          </h3>
          <p className="mt-2 text-muted">{project.tagline}</p>
        </div>
        <Chips items={project.technologies} max={MAX_CHIPS} />
        <div className="relative z-30 mt-auto flex items-center justify-between pt-2 text-sm">
          <span className="text-accent">Details →</span>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-muted underline-offset-4 hover:text-accent hover:underline">
              Live site ↗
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
      className="m-auto max-h-[90svh] w-[min(46rem,calc(100%-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-card p-0 text-fg shadow-2xl"
    >
      {project && (
        <div>
          <ProjectCover project={project} className="aspect-[16/7] w-full" />
          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h3 id="project-title" className="font-serif text-3xl tracking-tight sm:text-4xl">{project.name}</h3>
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
    <Section id="projects" eyebrow="Selected work" title="Real projects, live and tested.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.1} className="h-full">
            <ProjectCard project={p} onOpen={() => setOpenSlug(p.slug)} />
          </Reveal>
        ))}
      </div>
      <ProjectDialog project={open} onClose={() => setOpenSlug(null)} />
    </Section>
  )
}
