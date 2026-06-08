import { useState, useEffect } from 'react'
import { Mono } from './Primitives'
import { useScrollSpy } from '../hooks'
import { personal } from '../data'

const NAV_IDS = ['about','skills','projects','education','experience','hackathons','certifications','contact']

export default function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const active = useScrollSpy()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const bd = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)'

  return (
    <>
      <nav
        className={scrolled ? 'nav-glass' : ''}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          height: 60,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 clamp(1rem, 5vw, 3.5rem)',
          borderBottom: scrolled ? `1px solid ${bd}` : 'none',
          transition: 'all 0.35s',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => go('hero')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: 'linear-gradient(135deg, #00e5ff, #0099b8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Mono style={{ fontSize: 12, fontWeight: 700, color: '#0d0d0f' }}>RP</Mono>
          </div>
          <span style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
            color: dark ? '#eef2ff' : '#0f1117',
          }}>
            Rajesh P
          </span>
        </button>

        {/* Desktop links */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {NAV_IDS.map(id => (
            <button
              key={id}
              onClick={() => go(id)}
              style={{
                background: active === id ? 'rgba(0,229,255,0.1)' : 'transparent',
                border: 'none', cursor: 'pointer',
                padding: '5px 12px', borderRadius: 5,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
                color: active === id ? '#00e5ff' : (dark ? '#5a6478' : '#9aa0b4'),
                fontWeight: active === id ? 500 : 400,
                transition: 'all 0.2s',
              }}
            >
              {id}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={toggleDark}
            style={{
              width: 34, height: 34, borderRadius: 7,
              border: `1px solid ${bd}`,
              background: 'transparent', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15,
              transition: 'all 0.2s',
            }}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <a
            href={personal.resume}
            download
            style={{
              background: '#00e5ff', color: '#0d0d0f',
              border: 'none', padding: '7px 14px', borderRadius: 7,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
              fontWeight: 700, cursor: 'pointer', textDecoration: 'none',
              display: 'inline-block', whiteSpace: 'nowrap',
            }}
          >
            ⬇ Resume
          </a>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              width: 34, height: 34, background: 'transparent',
              border: `1px solid ${bd}`, borderRadius: 7,
              cursor: 'pointer', display: 'none',
              flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 5,
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: 16, height: 1.5,
                background: dark ? '#94a3b8' : '#64748b',
                borderRadius: 1, transition: 'all 0.25s',
                transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)'
                  : menuOpen && i === 1 ? 'scaleX(0)'
                  : menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                  : 'none',
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="mobile-panel"
          style={{
            position: 'fixed', top: 60, left: 0, right: 0, zIndex: 999,
            backdropFilter: 'blur(22px)', WebkitBackdropFilter: 'blur(22px)',
            borderBottom: `1px solid ${bd}`,
            padding: '1.5rem 2rem',
            display: 'flex', flexDirection: 'column', gap: '0.9rem',
          }}
        >
          {NAV_IDS.map(id => (
            <button
              key={id}
              onClick={() => go(id)}
              style={{
                background: 'none', border: 'none', textAlign: 'left',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase',
                color: active === id ? '#00e5ff' : (dark ? '#5a6478' : '#9aa0b4'),
                cursor: 'pointer', padding: '3px 0',
              }}
            >
              {id}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
