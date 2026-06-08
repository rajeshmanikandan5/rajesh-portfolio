import { useState } from 'react'
import { Reveal, SectionHeader, SkillBar } from './Primitives'
import { skills } from '../data'

export default function Skills({ dark }: { dark: boolean }) {
  const cats   = ['All', ...Array.from(new Set(skills.map(s => s.cat)))]
  const [filter, setFilter] = useState('All')
  const list   = filter === 'All' ? skills : skills.filter(s => s.cat === filter)
  const bd     = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)'
  const text   = dark ? '#c8d0e0' : '#3c4256'

  return (
    <section id="skills" style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}>
      <SectionHeader dark={dark} eyebrow="Technical Expertise" title="Skills &" accent="Technologies" />

      {/* Filter tabs */}
      <Reveal delay={0.1}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: '2.8rem' }}>
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              style={{
                padding: '5px 14px', borderRadius: 5,
                border: `1px solid ${filter === c ? '#00e5ff' : bd}`,
                background: filter === c ? 'rgba(0,229,255,0.1)' : 'transparent',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase',
                color: filter === c ? '#00e5ff' : text,
                cursor: 'pointer', transition: 'all 0.2s',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div
        className="two-col"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.6rem 4rem' }}
      >
        {list.map((s, i) => (
          <SkillBar key={s.name} skill={s} dark={dark} delay={i * 0.04} />
        ))}
      </div>
    </section>
  )
}
