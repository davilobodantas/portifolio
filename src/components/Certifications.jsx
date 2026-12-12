import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/appContext'
import { t, tr } from '../data/content'
import { certificates } from '../data/certificates'
import SectionTitle from './SectionTitle'

export default function Certifications() {
  const { lang } = useApp()
  const c = t(lang).certs
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={5} id="certificacoes">{c.title}</SectionTitle>
      <p className="-mt-4 mb-6 text-muted">{c.text}</p>
      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {certificates.map((cert) => (
          <li key={cert.title}>
            <a href={cert.href} target="_blank" rel="noreferrer" className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-4 transition-colors hover:bg-accent/5 sm:grid-cols-[auto_1fr_auto_auto] sm:px-5">
              <span className="grid h-10 min-w-16 place-items-center rounded-lg bg-accent/10 px-2 font-mono text-[11px] font-bold text-accent">{cert.badge || cert.issuer}</span>
              <span className="min-w-0">
                <span className="block font-medium leading-snug">{cert.title}</span>
                <span className="block text-sm text-muted">{cert.issuer}<span className="sm:hidden"> · {tr(cert.date, lang)}</span></span>
              </span>
              <span className="hidden font-mono text-xs text-muted sm:block">{tr(cert.date, lang)}</span>
              <ArrowUpRight size={16} className="text-muted transition-colors group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
