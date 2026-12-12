import { SiHtml5, SiPython, SiReact, SiN8N, SiGit, SiGithub, SiVercel, SiFigma, SiJupyter, SiGoogle } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import { BarChart3, Braces, Cpu } from 'lucide-react'

export const skillGroups = [
  { title: { pt: 'Linguagens e fundamentos web', en: 'Languages and web fundamentals' }, items: [['HTML5', SiHtml5], ['CSS3', FaCss3Alt], ['Python', SiPython]] },
  { title: { pt: 'Bibliotecas de desenvolvimento', en: 'Development libraries' }, items: [['React', SiReact]] },
  {
    title: { pt: 'Inteligência artificial e LLMs', en: 'Artificial intelligence and LLMs' },
    subtitle: { pt: 'Integração de modelos e inferência', en: 'Model integration and inference' },
    items: [['Google Gemma', SiGoogle], ['Groq API', Cpu]],
  },
  { title: { pt: 'Automação e integração de sistemas', en: 'Automation and systems integration' }, items: [['n8n', SiN8N], ['APIs REST', Braces]] },
  { title: { pt: 'Análise de dados e UX/UI', en: 'Data analysis and UX/UI' }, items: [['Power BI', BarChart3], ['JupyterLab', SiJupyter], ['Figma', SiFigma]] },
  {
    title: { pt: 'Ferramentas e infraestrutura', en: 'Tools and infrastructure' },
    items: [['Git', SiGit], ['GitHub', SiGithub], ['Visual Studio Code', VscVscode], ['Vercel', SiVercel]],
  },
]
