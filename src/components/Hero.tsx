import { useState, useEffect } from 'react'
import { Mono } from './Primitives'
import { useTypewriter } from '../hooks'
import { personal } from '../data'

const ROLES = ['Full-Stack Developer', 'Python Engineer', 'AI Builder', 'Django Expert', 'React Developer']

export default function Hero({ dark }: { dark: boolean }) {
  const [mounted, setMounted] = useState(false)
  const typed = useTypewriter(ROLES, 75, 1600)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120)
    return () => clearTimeout(t)
  }, [])

  const anim = (d: number): React.CSSProperties => ({
    opacity:    mounted ? 1 : 0,
    transform:  mounted ? 'none' : 'translateY(30px)',
    transition: `opacity 0.8s ${d}s ease, transform 0.8s ${d}s ease`,
  })

  const text   = dark ? '#c8d0e0' : '#3c4256'
  const subtle = dark ? '#5a6478' : '#9aa0b4'
  const bd     = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)'

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '110px clamp(1.5rem, 8vw, 7rem) 80px',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Background layers */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div
          className="grid-overlay"
          style={{ position: 'absolute', inset: 0 }}
        />
        <div style={{
          position: 'absolute', top: '-15%', right: '-8%',
          width: 560, height: 560, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', left: '-5%',
          width: 380, height: 380, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }} />
        {/* Scan line */}
        <div style={{
          position: 'absolute', top: '30%', width: '35%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.25), transparent)',
          animation: 'scanLine 7s linear infinite',
        }} />
      </div>

      <div style={{ position: 'relative', maxWidth: 860 }}>
        {/* Status */}
        <div style={{ ...anim(0.1), display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <div className="pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#00e5ff', flexShrink: 0 }} />
          <Mono style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: subtle }}>
            Open to Opportunities · Madurai, TN
          </Mono>
        </div>

        {/* Name */}
        <h1 style={{
          ...anim(0.22),
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(2.8rem, 8vw, 6rem)',
          fontWeight: 800,
          lineHeight: 0.95,
          letterSpacing: '-0.03em',
          marginBottom: 20,
          color: dark ? '#eef2ff' : '#0f1117',
        }}>
          Rajesh<br />
          <span style={{ color: '#00e5ff' }}>P</span>
          <span className="muted" style={{ opacity: 0.25 }}>.</span>
        </h1>

        {/* Typewriter */}
        <div style={{ ...anim(0.35), marginBottom: 24, height: 28, display: 'flex', alignItems: 'center' }}>
          <Mono style={{ fontSize: 'clamp(0.85rem, 2vw, 1.05rem)', color: '#00e5ff', letterSpacing: '0.02em' }}>
            &gt; {typed}
            <span className="cursor" style={{ color: '#00e5ff' }}>_</span>
          </Mono>
        </div>

        {/* Role tags */}
        <div style={{ ...anim(0.45), display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 28 }}>
          {['🐍 Python', '⚛️ React', '🎸 Django', '🤖 AI/LLM', '🎓 CSE · Anna Univ'].map(t => (
            <span key={t} className="tag-ghost" style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, padding: '4px 12px', borderRadius: 4,
              border: '1px solid', letterSpacing: '0.03em',
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p style={{
          ...anim(0.52),
          maxWidth: 560, fontSize: '1rem', lineHeight: 1.85,
          color: text, fontWeight: 300, marginBottom: 36,
        }}>
          Building{' '}
          <strong style={{ color: dark ? '#c7d2fe' : '#4338ca', fontWeight: 600 }}>
            AI-powered full-stack systems
          </strong>{' '}
          that bridge engineering precision with human impact. Product-minded engineer
          targeting internships at AI-first & product-based companies.
        </p>

        {/* CTAs */}
        <div className="hero-cta" style={{ ...anim(0.62), display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 60 }}>
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              padding: '11px 26px', background: '#00e5ff', color: '#0d0d0f',
              border: 'none', borderRadius: 8,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
              fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: '0 0 24px rgba(0,229,255,0.25)',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 36px rgba(0,229,255,0.45)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 24px rgba(0,229,255,0.25)')}
          >
            View Projects →
          </button>

          <a
            href={personal.resume}
            download
            style={{
              padding: '11px 26px',
              border: `1px solid ${bd}`, background: 'transparent',
              color: text, borderRadius: 8,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
              fontWeight: 500, textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00e5ff'; e.currentTarget.style.color = '#00e5ff' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = bd; e.currentTarget.style.color = text }}
          >
            ⬇ Download CV
          </a>

          {([['⌥ GitHub', personal.github], ['💼 LinkedIn', personal.linkedin]] as [string, string][]).map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '11px 18px',
                border: `1px solid ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.09)'}`,
                background: 'transparent', color: subtle,
                borderRadius: 8,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase',
                fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#00e5ff'; e.currentTarget.style.color = '#00e5ff' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.09)'; e.currentTarget.style.color = subtle }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="hero-stats" style={{ ...anim(0.75), display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
          {([['7.78', 'CGPA'], ['3+', 'Projects'], ['2', 'Internships'], ['3+', 'Hackathons']] as [string, string][]).map(([n, l]) => (
            <div key={l}>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '2rem', fontWeight: 800,
                color: '#00e5ff', lineHeight: 1,
              }}>
                {n}
              </div>
              <Mono style={{
                fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
                color: subtle, display: 'block', marginTop: 4,
              }}>
                {l}
              </Mono>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
