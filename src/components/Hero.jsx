import { ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiFigma, SiGit, SiN8N, SiPython, SiReact, SiTailwindcss } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { useApp } from '../context/appContext'
import { t } from '../data/content'
import { profile } from '../data/profile'

const stack = [['React', SiReact], ['Python', SiPython], ['Tailwind CSS', SiTailwindcss], ['n8n', SiN8N], ['Figma', SiFigma], ['Git', SiGit]]

export default function Hero() {
  const { lang } = useApp()
  const h = t(lang).hero

  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-32">
      <div className="grid gap-4 md:grid-cols-6">
        <div className="card flex flex-col justify-between p-7 md:col-span-4 md:row-span-2 md:p-10">
          <div>
            <p className="font-mono text-sm text-accent">{h.hello}</p>
            <h1 className="mt-3 text-6xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
              Davi <span className="text-accent">Lobo</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium">{h.role}</p>
            <p className="mt-3 max-w-xl text-muted">{h.text}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={{ pathname: '/', hash: '#projetos' }} className="btn btn-primary">{h.cta} <ArrowDown size={15} /></Link>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn"><FaGithub size={16} /> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn"><FaLinkedin size={16} /> LinkedIn</a>
          </div>
        </div>

        <div className="card flex flex-col justify-between p-6 md:col-span-2 md:row-span-2">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
            {h.studying}
          </p>
          <p className="my-6 font-display text-2xl font-semibold leading-snug">{h.term}</p>
          <p className="font-mono text-xs text-muted">CEUMA · 2026 → 2031</p>
        </div>

        <div className="card flex flex-wrap items-center gap-x-3 gap-y-3 p-5 md:col-span-6">
          <span className="mr-2 font-mono text-xs uppercase tracking-wider text-muted">{h.stack}</span>
          {stack.map(([name, Icon]) => (
            <span key={name} className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 text-sm">
              <Icon size={15} className="text-accent" aria-hidden="true" /> {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
