import Navbar from './components/layout/Navbar/Navbar.jsx'
import Hero from './components/layout/Hero/Hero.jsx'
import About from './components/layout/About/About.jsx'
import Skills from './components/layout/Skills/Skills.jsx'
import Experience from './components/layout/Experience/Experience.jsx'
import Projects from './components/layout/Projects/Projects.jsx'
import Education from './components/layout/Education/Education.jsx'
import Certifications from './components/layout/Certifications/Certifications.jsx'
import Achievements from './components/layout/Achievements/Achievements.jsx'
import Contact from './components/layout/Contact/Contact.jsx'
import Footer from './components/layout/Footer/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
