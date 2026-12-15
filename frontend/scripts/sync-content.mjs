// Refreshes src/data/fallback.json from a running API:  npm run sync-content [-- http://host:port]
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const base = (process.argv[2] ?? process.env.API_URL ?? 'http://localhost:8080').replace(/\/$/, '')
const get = async (p) => {
  const res = await fetch(`${base}/api/v1/${p}`)
  if (!res.ok) throw new Error(`${p} -> ${res.status}`)
  return res.json()
}
const [profile, experience, skills, projects] = await Promise.all(
  ['profile', 'experience', 'skills', 'projects'].map(get),
)
const out = new URL('../src/data/fallback.json', import.meta.url)
writeFileSync(out, JSON.stringify({ profile, experience, skills, projects }, null, 2) + '\n')
console.log(`Wrote ${fileURLToPath(out)} from ${base}`)
