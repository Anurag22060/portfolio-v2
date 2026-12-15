import { useState } from 'react'
import type { FormEvent } from 'react'
import { API_URL } from '../api'
import type { Profile } from '../types'
import { Reveal } from './Reveal'
import { Star } from './Doodles'
import { Section } from './Section'

type State = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'w-full rounded-lg border-2 border-ink bg-cream px-4 py-3 text-ink outline-none transition placeholder:text-ink/50 focus:shadow-[4px_4px_0_0_var(--butter)]'

export function Contact({ profile }: { profile: Profile }) {
  const [state, setState] = useState<State>('idle')
  const [slow, setSlow] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    setState('sending')
    setError('')
    const slowTimer = setTimeout(() => setSlow(true), 4000)
    const ctrl = new AbortController()
    const abort = setTimeout(() => ctrl.abort(), 70_000)
    try {
      const res = await fetch(`${API_URL}/api/v1/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: ctrl.signal,
      })
      if (res.ok) {
        form.reset()
        setState('sent')
        return
      }
      if (res.status === 429) setError('Too many messages from this connection. Please try again later, or email me directly.')
      else if (res.status === 400) {
        const body = (await res.json().catch(() => null)) as { errors?: Record<string, string> } | null
        setError(Object.values(body?.errors ?? {}).join(' ') || 'Please check the form and try again.')
      } else setError('Something went wrong. Please email me directly instead.')
      setState('error')
    } catch {
      setError('Could not reach the server. Please email me directly instead.')
      setState('error')
    } finally {
      clearTimeout(slowTimer)
      clearTimeout(abort)
      setSlow(false)
    }
  }

  return (
    <Section id="contact" no="5" title="Say hello" band="teal" decor={<Star className="absolute top-16 right-10 hidden size-16 -rotate-12 text-butter sm:block" />}>
      <div className="space-y-14">
        <Reveal>
          <p className="max-w-xl text-lg text-muted">
            Got a project, a role or a question? Email is the quickest way to reach me, or use the form below.
          </p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-block break-all display text-3xl underline decoration-butter decoration-4 underline-offset-8 transition hover:text-butter sm:text-6xl">
            {profile.email}
          </a>
          <p className="mt-6 flex gap-5 text-sm text-muted">
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent">LinkedIn ↗</a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent">GitHub ↗</a>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="max-w-2xl space-y-4" aria-describedby="form-status">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block text-muted">Name</span>
                <input name="name" required maxLength={100} autoComplete="name" className={field} />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-muted">Email</span>
                <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
              </label>
            </div>
            <label className="block text-sm">
              <span className="mb-1.5 block text-muted">Message</span>
              <textarea name="message" required minLength={10} maxLength={2000} rows={6} className={field} />
            </label>
            {/* Honeypot: invisible to people, tempting to bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={state === 'sending'}
                className="rounded-full border-2 border-ink bg-butter px-7 py-3 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                {state === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p id="form-status" role="status" className="text-sm text-muted">
                {state === 'sent' && <span className="font-semibold text-butter">Thanks, your message was sent.</span>}
                {state === 'error' && <span className="font-semibold text-butter">{error}</span>}
                {state === 'sending' && slow && 'The server is waking up, this can take up to a minute.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
