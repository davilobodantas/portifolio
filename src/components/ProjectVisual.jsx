import { ArrowRight } from 'lucide-react'
import { SiBitcoin, SiN8N, SiTelegram } from 'react-icons/si'
import { useApp } from '../context/appContext'
import { t, tr } from '../data/content'

const icons = [SiBitcoin, SiN8N, SiTelegram]

export default function ProjectVisual({ project, className = '' }) {
  const { lang } = useApp()
  const alt = `Captura de tela do projeto ${tr(project.title, lang)}`

  // Imagem em pé (tela de celular): mostra inteira, centralizada.
  if (project.image && project.portrait) {
    return (
      <div className={`flex justify-center overflow-hidden rounded-lg border border-line bg-bg p-4 ${className}`}>
        <img src={project.image} alt={alt} loading="lazy" className="max-h-[460px] w-auto max-w-full rounded-xl border border-line object-contain shadow-lg" />
      </div>
    )
  }
  if (project.image) {
    return <img src={project.image} alt={alt} loading="lazy" className={`aspect-[16/9] w-full rounded-lg border border-line object-cover object-top ${className}`} />
  }
  return (
    <div className={`relative grid aspect-[16/9] w-full place-items-center rounded-lg border border-line bg-bg ${className}`} style={{ backgroundImage: 'radial-gradient(rgb(var(--line)) 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
      <div className="flex items-center gap-3 sm:gap-5">
        {project.diagram.map((name, i) => {
          const Icon = icons[i]
          return (
            <div key={name} className="flex items-center gap-3 sm:gap-5">
              <div className="flex flex-col items-center gap-2">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface text-accent"><Icon size={20} /></span>
                <span className="text-xs font-medium text-accent">{name}</span>
              </div>
              {i < project.diagram.length - 1 && <ArrowRight size={14} className="mb-5 text-muted" />}
            </div>
          )
        })}
      </div>
      <span className="absolute bottom-2 right-3 text-[11px] text-muted">{t(lang).projects.illustrative}</span>
    </div>
  )
}
