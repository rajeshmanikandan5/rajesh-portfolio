import { useState, useEffect, useRef } from 'react'

/* Intersection-observer reveal */
export function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

/* Active section spy */
export function useScrollSpy() {
  const ids = ['hero','about','skills','projects','education','experience','hackathons','certifications','contact']
  const [active, setActive] = useState('hero')
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + 90
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.offsetTop <= y) { setActive(ids[i]); break }
      }
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return active
}

/* Typewriter */
export function useTypewriter(words: string[], speed = 75, pause = 1600) {
  const [display, setDisplay]   = useState('')
  const [wi, setWi]             = useState(0)
  const [ci, setCi]             = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wi]
    const delay = deleting ? speed / 2 : speed
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(word.slice(0, ci + 1))
        if (ci + 1 === word.length) setTimeout(() => setDeleting(true), pause)
        else setCi(c => c + 1)
      } else {
        setDisplay(word.slice(0, ci - 1))
        if (ci - 1 === 0) {
          setDeleting(false)
          setWi(w => (w + 1) % words.length)
          setCi(0)
        } else {
          setCi(c => c - 1)
        }
      }
    }, delay)
    return () => clearTimeout(t)
  }, [display, wi, ci, deleting, words, speed, pause])

  return display
}
