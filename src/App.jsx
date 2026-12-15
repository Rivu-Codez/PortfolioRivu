import Hero from './components/Hero.jsx'
import HeroTiles from './components/HeroTiles.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Navigation from './components/Navigation.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import { animationCssVars } from './animationConfig.js'
import { useAnimationGuard } from './animationGuard.js'

function AppContent() {
  const { animationsEnabled, notifyRevealStart } = useAnimationGuard()

  return (
    <main id="top" style={animationCssVars} className={animationsEnabled ? '' : 'animations-disabled'}>
      <Navigation animationsEnabled={animationsEnabled} />
      <Hero animationsEnabled={animationsEnabled} />
      <HeroTiles />
      <div className="page-sections">
        <About notifyRevealStart={notifyRevealStart} />
        <Education notifyRevealStart={notifyRevealStart} />
        <Skills notifyRevealStart={notifyRevealStart} />
        <Projects />
        <Contact notifyRevealStart={notifyRevealStart} />
      </div>
      <Footer />
    </main>
  )
}

function App() {
  return <AppContent />
}

export default App
