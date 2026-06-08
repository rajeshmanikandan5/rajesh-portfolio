import { useState, useEffect } from 'react'
import Nav            from './components/Nav'
import Hero           from './components/Hero'
import About          from './components/About'
import Skills         from './components/Skills'
import Projects       from './components/Projects'
import Education      from './components/Education'
import Experience     from './components/Experience'
import Certifications from './components/Certifications'
import Contact        from './components/Contact'
import Footer         from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(true)

  /* Sync body class for CSS theme targeting */
  useEffect(() => {
    document.body.className = dark ? 'dark' : 'light'
  }, [dark])

  const toggleDark = () => setDark(d => !d)

  return (
    <>
      <Nav dark={dark} toggleDark={toggleDark} />
      <Hero           dark={dark} />
      <About          dark={dark} />
      <Skills         dark={dark} />
      <Projects       dark={dark} />
      <Education      dark={dark} />
      <Experience     dark={dark} />
      <Certifications dark={dark} />
      <Contact        dark={dark} />
      <Footer         dark={dark} />
    </>
  )
}
