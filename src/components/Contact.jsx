import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useApp } from '../context/appContext'
import { t } from '../data/content'
import { profile } from '../data/profile'

export default function Contact() {
  const { lang } = useApp()
  const c = t(lang).contact
  return (
    <section id="contato" className="mx-auto max-w-6xl px-5 pb-16 pt-14">
      <div className="rounded-3xl border border-line bg-gradient-to-br from-accent/20 via-surface to-surface p-8 md:p-14">
        <p className="font-mono text-sm text-accent">07</p>
        <h2 className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">
          {c.title} <span className="text-accent">{c.highlight}</span>
        </h2>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-2 break-all font-display text-xl font-medium underline decoration-accent/50 underline-offset-8 hover:decoration-accent sm:text-2xl">
          <Mail size={22} className="shrink-0 text-accent" /> {profile.email} <ArrowUpRight size={18} />
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn"><FaGithub size={16} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn"><FaLinkedin size={16} /> LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
