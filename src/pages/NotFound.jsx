import { Link } from 'react-router-dom'
import { useApp } from '../context/appContext'
import { t } from '../data/content'

export default function NotFound() {
  const { lang } = useApp()
  const n = t(lang).notFound
  return (
    <section className="mx-auto max-w-xl px-5 pb-28 pt-40 text-center">
      <p className="text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">{n.title}</h1>
      <p className="mt-3 text-muted">{n.text}</p>
      <Link to="/" className="btn btn-primary mt-8">{n.home}</Link>
    </section>
  )
}
