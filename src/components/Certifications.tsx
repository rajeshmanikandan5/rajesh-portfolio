import { Reveal, Mono, SectionHeader } from './Primitives'
import { certifications, achievements } from '../data'

export default function Certifications({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'
  const bd      = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'
  const cardBg  = dark ? 'rgba(255,255,255,0.02)' : '#ffffff'

  return (
    <section id="certifications" style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}>
      <SectionHeader dark={dark} eyebrow="Credentials" title="Certifications &" accent="Achievements" />

      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

        {/* ── Certs ── */}
        <div>
          <Reveal>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '1.1rem', fontWeight: 700,
              color: heading, marginBottom: '1.4rem',
            }}>
              Certifications
            </div>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.06}>
                <div
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '1rem 1.2rem', background: cardBg,
                    border: `1px solid ${bd}`, borderRadius: 10, transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#00e5ff')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = bd)}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, flexShrink: 0,
                    background: 'rgba(0,229,255,0.08)',
                    border: '1px solid rgba(0,229,255,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                  }}>
                    {c.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: heading, lineHeight: 1.3 }}>
                      {c.name}
                    </div>
                    <Mono style={{ fontSize: 10, color: text, display: 'block', marginTop: 2 }}>
                      {c.issuer} · {c.year}
                    </Mono>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ── Achievements ── */}
        <div>
          <Reveal>
            <div style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '1.1rem', fontWeight: 700,
              color: heading, marginBottom: '1.4rem',
            }}>
              Achievements
            </div>
          </Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {achievements.map((a, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    padding: '1rem 1.2rem', background: cardBg,
                    border: `1px solid ${bd}`, borderRadius: 10, transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#00e5ff')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = bd)}
                >
                  <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{a.icon}</span>
                  <span style={{ fontSize: 13, color: text, lineHeight: 1.7 }}>{a.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
