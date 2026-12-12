import { ArrowUpRight, ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useApp } from '../context/appContext'
import { t, tr } from '../data/content'
import { projects } from '../data/projects'
import ProjectVisual from '../components/ProjectVisual'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { lang } = useApp()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />
  const p = t(lang).projects

  return (
    <article className="mx-auto max-w-4xl px-5 pb-12 pt-32">
      <Link to={{ pathname: '/', hash: '#projetos' }} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg">
        <ChevronLeft size={16} /> {p.back}
      </Link>
      <p className="mt-8 text-sm font-semibold text-accent">{tr(project.category, lang)}</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">{tr(project.title, lang)}</h1>
      <ProjectVisual project={project} className="mt-8" />
      <h2 className="mt-10 text-2xl font-bold">{p.about}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">{tr(project.description, lang)}</p>
      <h2 className="mt-10 text-2xl font-bold">{p.stack}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
      </div>
      {project.links.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-bold">{p.links}</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a key={l.href + l.label.pt} href={l.href} target="_blank" rel="noreferrer" className="btn text-accent">
                {tr(l.label, lang)} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </>
      )}
    </article>
  )
}
