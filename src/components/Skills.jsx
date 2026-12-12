import { useApp } from '../context/appContext'
import { t, tr } from '../data/content'
import { skillGroups } from '../data/skills'
import SectionTitle from './SectionTitle'

export default function Skills() {
  const { lang } = useApp()
  const s = t(lang).skills
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={6} id="competencias">{s.title}</SectionTitle>
      <p className="-mt-4 mb-6 text-muted">{s.text}</p>
      <div>
        {skillGroups.map((g) => (
          <div key={g.title.pt} className="grid gap-3 border-t border-line py-5 md:grid-cols-[250px_1fr] md:gap-8">
            <div>
              <h3 className="font-display text-base font-semibold">{tr(g.title, lang)}</h3>
              {g.subtitle && <p className="mt-0.5 text-xs text-muted">{tr(g.subtitle, lang)}</p>}
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {g.items.map(([name, Icon]) => (
                <li key={name} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm transition-colors hover:border-accent/60">
                  <Icon size={16} className="text-accent" aria-hidden="true" /> {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
