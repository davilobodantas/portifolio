import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/appContext'
import { t, tr } from '../data/content'
import { projects } from '../data/projects'
import SectionTitle from './SectionTitle'
import ProjectVisual from './ProjectVisual'

export default function Projects() {
  const { lang } = useApp()
  const single = projects.length === 1

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={3} id="projetos">{t(lang).projects.title}</SectionTitle>
      <div className={single ? '' : 'grid gap-5 md:grid-cols-2 lg:grid-cols-3'}>
        {projects.map((p, i) => (
          <article key={p.slug} className={`card flex gap-6 overflow-hidden p-5 md:p-8 ${single ? 'flex-col md:flex-row-reverse md:items-center md:gap-10' : 'flex-col'}`}>
            <div className={single ? 'md:w-5/12 md:shrink-0' : ''}>
              <ProjectVisual project={p} />
            </div>
            <div className="flex flex-1 flex-col">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                {String(i + 1).padStart(2, '0')} · {tr(p.category, lang)}
              </p>
              <h3 className={`mt-3 font-semibold leading-tight ${single ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{tr(p.title, lang)}</h3>
              <p className="mt-4 flex-1 leading-7 text-muted">{tr(p.description, lang)}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-bg/60 px-3 py-1 text-xs text-muted">{tag}</span>)}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to={`/projetos/${p.slug}`} className="btn btn-primary">{t(lang).projects.details} <ArrowUpRight size={14} /></Link>
                {p.links.map((l) => (
                  <a key={l.href + l.label.pt} href={l.href} target="_blank" rel="noreferrer" className="btn">
                    {tr(l.label, lang)} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
