import { Reveal, Tag, Mono, SectionHeader } from './Primitives'
import { projects } from '../data'

export default function Projects({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'
  const bd      = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'

  return (
    <section
      id="projects"
      className="section-alt"
      style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}
    >
      <SectionHeader dark={dark} eyebrow="Featured Work" title="Selected" accent="Projects" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1}>
            <div
              className="proj-card"
              style={{
                background: dark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                border: `1px solid ${bd}`,
                borderRadius: 14, overflow: 'hidden',
                display: 'flex', flexDirection: 'column', height: '100%',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = p.accent
                e.currentTarget.style.boxShadow = dark
                  ? '0 20px 60px rgba(0,0,0,0.4)'
                  : '0 20px 60px rgba(0,0,0,0.1)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = bd
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Top stripe */}
              <div style={{ height: 2, background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />

              <div style={{ padding: '1.8rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ fontSize: 30 }}>{p.icon}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    <Mono style={{
                      fontSize: 9, letterSpacing: '0.08em', padding: '2px 8px',
                      borderRadius: 3,
                      background: `${p.statusColor}18`, color: p.statusColor,
                      border: `1px solid ${p.statusColor}30`,
                    }}>
                      {p.status}
                    </Mono>
                    <span className="hero-num" style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: '2.2rem', fontWeight: 800, lineHeight: 1,
                    }}>
                      {p.num}
                    </span>
                  </div>
                </div>

                <Mono style={{
                  fontSize: 9, letterSpacing: '0.14em',
                  textTransform: 'uppercase', color: p.accent, marginBottom: 5,
                }}>
                  {p.type}
                </Mono>
                <div style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: '1.1rem', fontWeight: 700,
                  color: heading, marginBottom: 5, lineHeight: 1.3,
                }}>
                  {p.title}
                </div>
                <Mono style={{ fontSize: 10, color: text, marginBottom: 12 }}>{p.subtitle}</Mono>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.75, color: text, flex: 1, marginBottom: 18 }}>
                  {p.desc}
                </p>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                  {p.tech.map(t => <Tag key={t} label={t} color={p.accent} />)}
                </div>

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1, padding: '8px 0',
                      border: `1px solid ${bd}`, borderRadius: 7,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 10, letterSpacing: '0.06em', color: text,
                      textAlign: 'center', textDecoration: 'none', transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = bd; e.currentTarget.style.color = text }}
                  >
                    ⌥ GitHub
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        flex: 1, padding: '8px 0', borderRadius: 7,
                        background: p.accent, color: '#0d0d0f',
                        border: 'none',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 10, letterSpacing: '0.06em', fontWeight: 700,
                        textAlign: 'center', textDecoration: 'none',
                      }}
                    >
                      ↗ Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
