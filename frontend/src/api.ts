import { useEffect, useState } from 'react'
import fallback from './data/fallback.json'
import type { Content } from './types'

// Empty in dev (Vite proxies /api). In production set VITE_API_URL to the backend origin.
export const API_URL: string = import.meta.env.VITE_API_URL ?? ''

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(`${API_URL}/api/v1/${path}`, { signal })
  if (!res.ok) throw new Error(`${path}: ${res.status}`)
  return res.json() as Promise<T>
}

/**
 * Renders the bundled snapshot immediately so the page is never blank (the free backend can take
 * 30-60 s to wake up), then swaps in live API data if it arrives.
 */
export function useContent(): Content {
  const [content, setContent] = useState<Content>(fallback as Content)

  useEffect(() => {
    const ctrl = new AbortController()
    const timeout = setTimeout(() => ctrl.abort(), 70_000)
    Promise.all([
      getJson<Content['profile']>('profile', ctrl.signal),
      getJson<Content['experience']>('experience', ctrl.signal),
      getJson<Content['skills']>('skills', ctrl.signal),
      getJson<Content['projects']>('projects', ctrl.signal),
    ])
      .then(([profile, experience, skills, projects]) => setContent({ profile, experience, skills, projects }))
      .catch(() => {
        /* keep the bundled snapshot */
      })
      .finally(() => clearTimeout(timeout))
    return () => {
      ctrl.abort()
      clearTimeout(timeout)
    }
  }, [])

  return content
}
