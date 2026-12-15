const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2025-05" or "2026-09-16" -> "May 2025" / "Sep 2026"; null -> "Present". */
export function formatMonth(iso: string | null): string {
  if (!iso) return 'Present'
  const [y, m] = iso.split('-')
  return `${MONTHS[Number(m) - 1]} ${y}`
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

/** Stable hue from a string so every project gets its own generated cover. */
export function hueFor(key: string): number {
  // Six well-spread hues; picked by hash so a project keeps its colour forever.
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) % 360
  return 10 + (h % 6) * 58
}
