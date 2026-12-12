import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Rola até a âncora (#projetos...) ou volta ao topo ao trocar de rota.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const id = hash.slice(1)
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50)
    return () => clearTimeout(timer)
  }, [pathname, hash])

  return null
}
