import { useEffect, useState } from 'react'

/** The Resume button only appears once a real PDF exists at /resume.pdf (drop it in frontend/public). */
export function useResumeAvailable(): boolean {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((r) => setOk(r.ok && (r.headers.get('content-type') ?? '').includes('pdf')))
      .catch(() => setOk(false))
  }, [])
  return ok
}
