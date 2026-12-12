import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useApp } from '../context/appContext'
import { t } from '../data/content'
import { profile } from '../data/profile'
import useGithubRepos from '../hooks/useGithubRepos'
import SectionTitle from './SectionTitle'

export default function GithubRepos() {
  const { lang } = useApp()
  const g = t(lang).github
  const { status, repos, retry } = useGithubRepos(profile.githubUser, 6)
  const fmt = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', { dateStyle: 'medium' })

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={4} id="github">{g.title}</SectionTitle>
      <p className="-mt-4 mb-6 text-muted">{g.text}</p>

      {status === 'loading' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label={g.loading}>
          {[0, 1, 2].map((i) => <div key={i} className="card h-36 animate-pulse" />)}
        </div>
      )}

      {status === 'error' && (
        <div className="card flex flex-wrap items-center justify-between gap-4 p-5 text-sm text-muted" role="alert">
          <span>{g.error}</span>
          <button type="button" onClick={retry} className="btn">{g.retry}</button>
        </div>
      )}

      {status === 'success' && repos.length === 0 && <p className="text-muted">{g.empty}</p>}

      {status === 'success' && repos.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noreferrer" className="card group flex h-full flex-col p-5 transition-colors hover:border-accent/60">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="truncate font-mono text-base font-medium">{r.name}</h3>
                  <ArrowUpRight size={16} className="shrink-0 text-muted transition-colors group-hover:text-accent" />
                </div>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-muted">{r.description || g.noDesc}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
                  {r.language && (
                    <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" /> {r.language}</span>
                  )}
                  <span className="inline-flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>
                  <span className="inline-flex items-center gap-1"><GitFork size={12} /> {r.forks_count}</span>
                </div>
                <p className="mt-2 text-xs text-muted">{g.updated} {fmt.format(new Date(r.updated_at))}</p>
              </a>
            </li>
          ))}
        </ul>
      )}

      <a href={profile.github} target="_blank" rel="noreferrer" className="btn mt-6"><FaGithub size={16} /> {g.all} <ArrowUpRight size={14} /></a>
    </section>
  )
}
