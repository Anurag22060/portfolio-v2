import { MotionConfig } from 'framer-motion'
import { useContent } from './api'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Tape } from './components/Tape'

const YEAR = new Date().getFullYear()

export default function App() {
  const { profile, experience, skills, projects } = useContent()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
        Skip to projects
      </a>
      <Header name={profile.fullName} />
      <main>
        <Hero profile={profile} experience={experience} />
        <Tape words={skills.flatMap((g) => g.skills).slice(0, 10)} />
        <Projects projects={projects} />
        <Experience experience={experience} />
        <Skills skills={skills} />
        <Education profile={profile} />
        <Contact profile={profile} />
      </main>
      <footer className="band-ink py-12 text-center text-sm text-muted">
        <span className="font-hand text-3xl text-fg">thanks for stopping by</span>
        <br />© {YEAR} {profile.fullName}
      </footer>
    </MotionConfig>
  )
}
