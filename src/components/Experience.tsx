import { Reveal, Mono, Tag, SectionHeader } from './Primitives'
import { experience, hackathons } from '../data'

function Timeline<T>({
  items,
  dark,
  renderItem,
}: {
  items: T[]
  dark: boolean
  renderItem: (item: T) => React.ReactNode
}) {
  return (
    <div style={{ position: 'relative', paddingLeft: '2.2rem' }}>
      <div style={{
        position: 'absolute', left: 6, top: 6, bottom: 0, width: 1,
        background: `linear-gradient(to bottom, #00e5ff, ${dark ? 'rgba(0,229,255,0.03)' : 'rgba(0,229,255,0.08)'})`,
      }} />
      {items.map((item, i) => (
        <Reveal key={i} delay={i * 0.09}>
          <div style={{ position: 'relative', marginBottom: '2.8rem' }}>
            <div className="tl-dot" style={{
              position: 'absolute', left: '-2.2rem', top: 4,
              width: 13, height: 13, borderRadius: '50%', border: '2px solid',
            }} />
            {renderItem(item)}
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function Experience({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'

  return (
    <section
      id="experience"
      className="section-alt"
      style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}
    >
      <div className="two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>

        {/* ── Internships ── */}
        <div>
          <SectionHeader dark={dark} eyebrow="Professional" title="Internship" accent="Experience" />
          <Timeline dark={dark} items={experience} renderItem={exp => (
            <>
              <Mono style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#00e5ff', display: 'block', marginBottom: 5 }}>
                {exp.period}
              </Mono>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.05rem', fontWeight: 700, color: heading, marginBottom: 2 }}>
                {exp.role}
              </div>
              <div style={{ fontSize: 12, color: text, marginBottom: 8 }}>
                {exp.company} · {exp.type}
              </div>
              <p style={{ fontSize: '0.84rem', color: text, lineHeight: 1.75, marginBottom: 10 }}>
                {exp.desc}
              </p>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {exp.tech.map(t => <Tag key={t} label={t} color="#00e5ff" />)}
              </div>
            </>
          )} />
        </div>

        {/* ── Hackathons ── */}
        <div id="hackathons">
          <SectionHeader dark={dark} eyebrow="Competitions" title="Hackathons &" accent="Events" />
          <Timeline dark={dark} items={hackathons} renderItem={h => (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 18 }}>{h.badge}</span>
                <Tag label={h.level} color="#818cf8" />
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1rem', fontWeight: 700, color: heading, marginBottom: 2 }}>
                {h.name}
              </div>
              <Mono style={{ fontSize: 10, color: '#84cc16', letterSpacing: '0.06em', display: 'block', marginBottom: 7 }}>
                {h.result}
              </Mono>
              <p style={{ fontSize: '0.84rem', color: text, lineHeight: 1.75, marginBottom: 10 }}>
                {h.desc}
              </p>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {h.tech.map(t => <Tag key={t} label={t} color="#818cf8" />)}
              </div>
            </>
          )} />
        </div>

      </div>
    </section>
  )
}
