import { useEffect, useMemo, useState } from 'react'
import { AppContext } from './appContext'

function readStorage(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback
  } catch {
    return fallback
  }
}

export default function AppProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage('lang', 'pt'))
  const [theme, setTheme] = useState(() => readStorage('theme', 'dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    try {
      localStorage.setItem('theme', theme)
      localStorage.setItem('lang', lang)
    } catch {
      /* armazenamento indisponível: segue sem persistir */
    }
  }, [theme, lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    }),
    [lang, theme],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
