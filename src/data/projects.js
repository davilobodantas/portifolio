import campusnav from '../assets/campusnav.png'

// image: captura real | portrait: imagem em pé (tela de celular) | diagram: ilustração em código
export const projects = [
  {
    slug: 'campusnav',
    category: { pt: 'Desafio acadêmico', en: 'Academic challenge' },
    title: { pt: 'CampusNav', en: 'CampusNav' },
    description: {
      pt: 'Projeto em equipe para melhorar a localização dos espaços do CEUMA, ajudando pessoas que sentem dificuldade de se locomover pela universidade a encontrar o caminho até cada setor.',
      en: 'Team project to make it easier to find spaces at CEUMA, helping people who have difficulty getting around the university find their way to each department.',
    },
    image: campusnav,
    portrait: true,
    tags: ['Trabalho em equipe', 'UX/UI', 'Mobile-first', 'Acessibilidade'],
    links: [],
  },
]
