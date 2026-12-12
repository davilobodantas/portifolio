import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useApp } from '../context/appContext'
import { t } from '../data/content'
import Logo from './Logo'

const links = [
  ['about', 'sobre'],
  ['education', 'formacao'],
  ['projects', 'projetos'],
  ['certs', 'certificacoes'],
  ['contact', 'contato'],
]

export default function Navbar() {
  const { lang, setLang, theme, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)
  const nav = t(lang).nav

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <div className="relative w-full max-w-4xl">
        <div className="flex items-center gap-1 rounded-full border border-line bg-surface/80 p-1.5 shadow-lg shadow-black/10 backdrop-blur-md">
          <Link to="/" onClick={() => setOpen(false)} aria-label="Davi Lobo — início" className="flex items-center gap-2 rounded-full py-0.5 pl-0.5 pr-3">
            <Logo className="h-9 w-9 !rounded-full" />
            <span className="hidden whitespace-nowrap font-display font-semibold lg:inline">Davi Lobo</span>
          </Link>

          <nav className="ml-auto hidden items-center md:flex" aria-label="Principal">
            {links.map(([key, id]) => (
              <Link key={id} to={{ pathname: '/', hash: `#${id}` }} className="whitespace-nowrap rounded-full px-3 py-2 text-sm text-muted transition-colors hover:bg-accent/10 hover:text-fg">
                {nav[key]}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1 md:ml-2">
            <div className="flex rounded-full bg-bg/60 p-0.5 font-mono text-[11px] font-bold" role="group" aria-label="Idioma">
              {['pt', 'en'].map((l) => (
                <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2.5 py-1.5 uppercase transition-colors ${lang === l ? 'bg-accent text-bg' : 'text-muted hover:text-fg'}`}>
                  {l}
                </button>
              ))}
            </div>
            <button type="button" onClick={toggleTheme} aria-label={t(lang).toggleTheme} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-accent/10 hover:text-fg">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-label={t(lang).menu} aria-expanded={open} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-accent/10 md:hidden">
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-line bg-surface p-2 shadow-xl md:hidden" aria-label="Mobile">
            {links.map(([key, id]) => (
              <Link key={id} to={{ pathname: '/', hash: `#${id}` }} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-muted hover:bg-accent/10 hover:text-fg">
                {nav[key]}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
