import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Navbar from './components/Navbar.jsx'
import useTheme from './hooks/useTheme.js'
import About from './sections/About.jsx'
import Achievements from './sections/Achievements.jsx'
import Contact from './sections/Contact.jsx'
import Education from './sections/Education.jsx'
import Hero from './sections/Hero.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import { interfaceText } from './data/profile.js'
import { LazyMotion } from 'framer-motion'

const loadAnimationFeatures = () => import('./animation-features.js').then((module) => module.default)

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <LazyMotion features={loadAnimationFeatures} strict>
      <>
      <a className="skip-link" href="#main-content">{interfaceText.skipToContent}</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" aria-label={interfaceText.portfolio}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
        <BackToTop />
      </>
    </LazyMotion>
  )
}
