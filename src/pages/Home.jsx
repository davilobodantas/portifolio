import Hero from '../components/Hero'
import About from '../components/About'
import Education from '../components/Education'
import Projects from '../components/Projects'
import GithubRepos from '../components/GithubRepos'
import Certifications from '../components/Certifications'
import Skills from '../components/Skills'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Projects />
      <GithubRepos />
      <Certifications />
      <Skills />
      <Contact />
    </>
  )
}
