import { useApp } from '../context/appContext'
import { t } from '../data/content'

export default function Footer() {
  const { lang } = useApp()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-5 py-6 font-mono text-xs text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} Davi Lobo</span>
        <span>{t(lang).footer.right}</span>
      </div>
    </footer>
  )
}
