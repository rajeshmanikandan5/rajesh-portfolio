import { Reveal, Mono, Tag, SectionHeader } from './Primitives'
import { education } from '../data'

export default function Education({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'

  return (
    <section id="education" style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}>
      <SectionHeader dark={dark} eyebrow="Academic Journey" title="Education &" accent="Background" />

      <div style={{ position: 'relative', paddingLeft: '2.2rem' }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute', left: 6, top: 6, bottom: 0, width: 1,
          background: `linear-gradient(to bottom, #00e5ff, ${dark ? 'rgba(0,229,255,0.03)' : 'rgba(0,229,255,0.08)'})`,
        }} />

        {education.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 0.09}>
            <div style={{ position: 'relative', marginBottom: '2.8rem' }}>
              {/* Dot */}
              <div className="tl-dot" style={{
                position: 'absolute', left: '-2.2rem', top: 4,
                width: 13, height: 13, borderRadius: '50%', border: '2px solid',
              }} />

              <Mono style={{
                fontSize: 10, letterSpacing: '0.14em',
                textTransform: 'uppercase', color: '#00e5ff',
                display: 'block', marginBottom: 5,
              }}>
                {edu.period}
              </Mono>
              <div style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '1.05rem', fontWeight: 700,
                color: heading, marginBottom: 2,
              }}>
                {edu.degree}
              </div>
              <div style={{ fontSize: 13, color: text, marginBottom: 7 }}>
                {edu.inst} · {edu.loc}
              </div>
              <p style={{ fontSize: '0.84rem', color: text, lineHeight: 1.7, marginBottom: 10 }}>
                {edu.detail}
              </p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {edu.cgpa && <Tag label={`CGPA: ${edu.cgpa}`} color="#00e5ff" />}
                <Tag
                  label={edu.status}
                  color={edu.status === 'Ongoing' ? '#84cc16' : '#5a6478'}
                />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
