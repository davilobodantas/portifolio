# Portfólio — Davi Lobo

Portfólio profissional de **Davi Lobo**, estudante de Engenharia de Software (CEUMA) com foco em desenvolvimento web, IA e automação. Aplicação React completa, responsiva, bilíngue (PT/EN), com tema claro/escuro e consumo da API pública do GitHub.

🔗 **Deploy:** https://portifolio-indol-alpha-70.vercel.app
📦 **Repositório:** https://github.com/davilobodantas/portifolio

## Prints de tela

| Desktop | Mobile |
| --- | --- |
| ![Home — desktop](docs/screenshots/desktop-home.png) | ![Home — mobile](docs/screenshots/mobile-home.png) |
| ![Projetos — desktop](docs/screenshots/desktop-projetos.png) | ![Projetos — mobile](docs/screenshots/mobile-projetos.png) |

## Funcionalidades

- Seções: Sobre mim, Formação acadêmica, Projetos, Repositórios do GitHub, Certificações, Competências e Contato.
- **API pública (GitHub)**: lista os repositórios mais recentes de `davilobodantas` via `https://api.github.com/users/{usuario}/repos`, com estados de carregamento, erro (com botão de tentar de novo) e lista vazia.
- **React Router**: `/` (home), `/projetos/:slug` (detalhe do projeto) e `*` (página 404).
- Alternância de idioma (PT/EN) e de tema (claro/escuro), com preferência salva no navegador.
- Layout responsivo (mobile-first), navegação por teclado, foco visível e respeito a `prefers-reduced-motion`.
- **SPA fallback** configurado para Vercel e Netlify: links diretos como `/projetos/campusnav` não retornam 404.

## Tecnologias utilizadas

React 18 · Vite 6 · Tailwind CSS 3 · React Router 6 · Lucide React · React Icons · ESLint 9 · Vercel

## Como rodar localmente

Pré-requisito: Node.js 18+.

```bash
git clone https://github.com/davilobodantas/portifolio.git
cd portifolio
npm install
npm run dev                 # http://localhost:5173
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run lint` | Verifica erros e avisos do ESLint |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Testa o build de produção localmente |

## Personalização

Todo o conteúdo fica em `src/data/`: `profile.js` (links e e-mail), `projects.js`, `certificates.js`, `skills.js` e `content.js` (textos PT/EN).

## Deploy

**Vercel (recomendado):** importe o repositório em vercel.com/new. O Vite é detectado automaticamente (build `npm run build`, saída `dist`). O arquivo `vercel.json` redireciona todas as rotas para `index.html`.

**Netlify:** o `netlify.toml` e o arquivo `public/_redirects` (`/* /index.html 200`) já estão no projeto.

### Checklist de produção

- [x] `npm run build` sem erros
- [x] `npm run lint` sem erros ou avisos
- [ ] Link direto `/projetos/campusnav` abre sem 404
- [ ] Responsividade testada (celular e desktop)
- [ ] Repositórios do GitHub carregam no site publicado
- [ ] Menu e navegação por âncoras funcionando

## Reflexão: o impacto de um projeto documentado e publicado

**Qual o impacto de ter um projeto documentado e publicado no portfólio?**
Um projeto publicado prova que o código funciona fora da minha máquina: o recrutador abre o link, usa a aplicação e vê o resultado real. A documentação mostra o que fiz, por que fiz e como outra pessoa consegue rodar o projeto, o que revela organização, comunicação e maturidade técnica. Passar pelo ciclo completo (desenvolver, corrigir avisos de build, configurar rotas e fazer deploy) também mostra que sei entregar um produto, e não só escrever código.

**Por que o README é a primeira coisa que um recrutador lê?**
Porque é a porta de entrada do repositório e o jeito mais rápido de avaliar o trabalho. Quem recruta olha muitos perfis e tem poucos minutos para cada um. Em segundos, o README responde o que o projeto faz, quais tecnologias usa, se está no ar e se o autor sabe explicar o que construiu. Um README claro, com prints e instruções que funcionam, passa profissionalismo e cuidado com quem vai ler; um repositório sem ele tende a ser descartado antes de qualquer arquivo de código ser aberto.

## Autor

**Davi Lobo** — Engenharia de Software, Universidade CEUMA · São Luís, MA

[GitHub](https://github.com/davilobodantas) · [LinkedIn](https://www.linkedin.com/in/davi-lobo-dantas-94457a3b0/)
