import Hero from './components/Hero.jsx'
import HeroTiles from './components/HeroTiles.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import Navigation from './components/Navigation.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

function App() {
  return (
    <main id="top">
      <Navigation />
      <Hero />
      <HeroTiles />
      <div className="page-sections">
        <About />
        <Education />
        <Skills />
        <Projects />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}

export default App
