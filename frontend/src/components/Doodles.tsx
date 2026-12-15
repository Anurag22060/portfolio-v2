/** Small hand-drawn SVG accents. Decorative only (aria-hidden); colour comes from currentColor. */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function Squiggle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" aria-hidden="true" className={className} {...base}>
      <path d="M3 14c10-14 14 12 24 0s14 12 24 0 14 12 24 0 14 12 24 0 10 6 14 2" />
    </svg>
  )
}
export function Star({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...base}>
      <path d="M24 4l4 14 14 2-11 9 3 14-10-8-10 8 3-14L6 20l14-2z" />
    </svg>
  )
}
export function Loop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 60" aria-hidden="true" className={className} {...base}>
      <path d="M4 40C20 4 60 4 50 30S20 40 40 50s40-10 46-34M80 10l6 8-9 3" />
    </svg>
  )
}
export function Burst({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} {...base}>
      <path d="M24 3v10M24 35v10M3 24h10M35 24h10M9 9l7 7M32 32l7 7M39 9l-7 7M16 32l-7 7" />
    </svg>
  )
}
