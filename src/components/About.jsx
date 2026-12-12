import { useApp } from '../context/appContext'
import { t } from '../data/content'
import SectionTitle from './SectionTitle'

export default function About() {
  const { lang } = useApp()
  const a = t(lang).about
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <SectionTitle n={1} id="sobre">{a.title}</SectionTitle>
      <p className="max-w-3xl font-display text-xl leading-snug sm:text-2xl md:text-3xl">{a.p1}</p>
    </section>
  )
}
