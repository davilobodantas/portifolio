import { MapPin } from 'lucide-react'
import { useApp } from '../context/appContext'
import { t } from '../data/content'
import logo from '../assets/ceuma-logo.png'
import SectionTitle from './SectionTitle'

export default function Education() {
  const { lang } = useApp()
  const e = t(lang).edu
  const steps = [
    [e.start, e.startV, true],
    [e.current, e.currentV, true],
    [e.end, e.endV, false],
  ]
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={2} id="formacao">{e.title}</SectionTitle>
      <article className="card p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <img src={logo} alt="Logo da Universidade CEUMA" width="64" height="64" className="h-16 w-16 rounded-xl object-contain" />
          <div>
            <h3 className="text-2xl font-semibold sm:text-3xl">{e.course}</h3>
            <p className="mt-1 text-muted">{e.school}</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><MapPin size={13} className="text-accent" /> {e.place}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs text-accent sm:ml-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {e.status}
          </span>
        </div>

        <ol className="relative mt-10 grid gap-6 sm:grid-cols-3">
          <span className="absolute left-0 right-0 top-[7px] hidden h-px bg-line sm:block" aria-hidden="true" />
          <span className="absolute left-0 top-[7px] hidden h-px w-1/3 bg-accent sm:block" aria-hidden="true" />
          {steps.map(([label, value, done]) => (
            <li key={label} className="relative">
              <span className={`relative block h-3.5 w-3.5 rounded-full border-2 ${done ? 'border-accent bg-accent' : 'border-line bg-surface'}`} />
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">{label}</p>
              <p className="mt-1 font-display text-lg font-semibold">{value}</p>
            </li>
          ))}
        </ol>
      </article>
    </section>
  )
}
