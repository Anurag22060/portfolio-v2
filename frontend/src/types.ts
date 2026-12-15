// Mirrors the Spring Boot API responses (see backend *Response records).
export interface Education { title: string; institution: string; period: string; score: string | null }
export interface Certification { name: string; issuer: string }
export interface Profile {
  fullName: string
  headline: string
  email: string
  githubUrl: string
  linkedinUrl: string
  education: Education[]
  certifications: Certification[]
}
export interface Role { title: string; startDate: string; endDate: string | null }
export interface Experience { company: string; kind: 'JOB' | 'INTERNSHIP'; roles: Role[]; bullets: string[] }
export interface SkillGroup { group: string; skills: string[] }
export interface Project {
  slug: string
  name: string
  tagline: string
  description: string
  liveUrl: string | null
  repoUrl: string | null
  imageUrl: string | null
  note: string | null
  technologies: string[]
  highlights: string[]
}
export interface Content {
  profile: Profile
  experience: Experience[]
  skills: SkillGroup[]
  projects: Project[]
}
