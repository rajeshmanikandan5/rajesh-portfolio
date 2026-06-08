import { Reveal, Mono, SectionHeader } from './Primitives'
import { personal } from '../data'

export default function About({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'
  const bd      = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'
  const cardBg  = dark ? 'rgba(255,255,255,0.025)' : '#ffffff'

  return (
    <section
      id="about"
      className="section-alt"
      style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}
    >
      <div
        className="about-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1.7fr', gap: '5rem', alignItems: 'start' }}
      >
        {/* Profile card */}
        <Reveal>
          <div style={{
            background: cardBg,
            border: `1px solid ${bd}`,
            borderRadius: 16, padding: '2.2rem',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: 2, background: 'linear-gradient(90deg, #00e5ff, transparent)',
            }} />

            {/* Avatar */}
            <div style={{
              width: 72, height: 72, borderRadius: 14,
              background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(0,229,255,0.4))',
              border: '1px solid rgba(0,229,255,0.35)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 18,
            }}>
              <Mono style={{ fontSize: 26, fontWeight: 700, color: '#00e5ff' }}>RP</Mono>
            </div>

            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '1.25rem', fontWeight: 700,
              color: heading, marginBottom: 3,
            }}>
              Rajesh P
            </div>
            <Mono style={{
              fontSize: 10, color: '#00e5ff',
              letterSpacing: '0.1em', display: 'block',
              marginBottom: 20, textTransform: 'uppercase',
            }}>
              CSE · 3rd Year · Anna University
            </Mono>

            {([
              ['📍', personal.location],
              ['📧', personal.email],
              ['📞', personal.phone],
              ['🎓', `CGPA: ${personal.cgpa}`],
              ['🐍', 'Python · Django · React'],
              ['🤖', 'AI / LLM Integration'],
              ['🟢', 'Open to Opportunities'],
            ] as [string, string][]).map(([ic, val]) => (
              <div key={val} style={{
                display: 'flex', alignItems: 'flex-start',
                gap: 10, marginBottom: 9, fontSize: 13, color: text,
              }}>
                <span style={{ flexShrink: 0, marginTop: 1 }}>{ic}</span>
                <span style={{ wordBreak: 'break-word' }}>{val}</span>
              </div>
            ))}

            {/* Social row */}
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              {([['GitHub', personal.github, '⌥'], ['LinkedIn', personal.linkedin, '💼']] as [string, string, string][]).map(([label, href, ic]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 1, padding: '8px 0',
                    border: `1px solid ${bd}`, borderRadius: 8,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10, letterSpacing: '0.06em',
                    color: text, textAlign: 'center', textDecoration: 'none',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#00e5ff'; e.currentTarget.style.color = '#00e5ff' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = bd; e.currentTarget.style.color = text }}
                >
                  {ic} {label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Text content */}
        <div>
          <SectionHeader dark={dark} eyebrow="About Me" title="Who" accent="I Am" />
          <Reveal delay={0.1}>
            <p style={{ fontSize: '0.97rem', lineHeight: 1.9, color: text, marginBottom: 16 }}>
              {personal.about1}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p style={{ fontSize: '0.97rem', lineHeight: 1.9, color: text, marginBottom: 28 }}>
              {personal.about2}
            </p>
          </Reveal>

          <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {([
              ['🧠', 'AI & LLMs',       'Claude API, NLP pipelines, smart automation'],
              ['🏗️', 'Full-Stack',       'Python/Django APIs + React/TS front-ends'],
              ['🌍', 'Global Ambition',  'Targeting international internships & MS abroad'],
              ['🔬', 'Product Mindset',  'User-first thinking, agile, data-driven decisions'],
            ] as [string, string, string][]).map(([ic, title, desc], i) => (
              <Reveal key={title} delay={0.05 * i}>
                <div
                  style={{
                    padding: '1.2rem', borderRadius: 10,
                    background: dark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                    border: `1px solid ${bd}`, transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(0,229,255,0.35)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = bd)}
                >
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{ic}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: heading, marginBottom: 3 }}>{title}</div>
                  <div style={{ fontSize: 12, color: text, lineHeight: 1.5 }}>{desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
