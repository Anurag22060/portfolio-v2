import { hueFor, initials } from '../lib'
import type { Project } from '../types'

/** Screenshot if the project has one, otherwise a generated cover (so new projects look good with zero design work). */
export function ProjectCover({ project, className = '' }: { project: Project; className?: string }) {
  if (project.imageUrl) {
    return <img src={project.imageUrl} alt={`${project.name} screenshot`} width={1440} height={810} loading="lazy" decoding="async" className={`object-cover object-top ${className}`} />
  }
  const hue = hueFor(project.slug)
  return (
    <div
      aria-hidden="true"
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 75% 55% / 0.9), hsl(${(hue + 50) % 360} 80% 45% / 0.9))` }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
      <span className="relative font-serif text-6xl text-white/95 italic drop-shadow sm:text-7xl">{initials(project.name)}</span>
    </div>
  )
}
