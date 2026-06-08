import { Mono } from './Primitives'
import { personal } from '../data'

export default function Footer({ dark }: { dark: boolean }) {
  const bd   = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)'
  const text = dark ? '#3c4256' : '#9aa0b4'

  return (
    <footer style={{
      padding: '2rem clamp(1.5rem, 8vw, 7rem)',
      borderTop: `1px solid ${bd}`,
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
      background: dark ? 'rgba(0,0,0,0.25)' : 'rgba(0,0,0,0.015)',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Mono style={{ fontSize: 11, color: text, letterSpacing: '0.04em' }}>
          © 2025{' '}
          <span style={{ color: '#00e5ff' }}>Rajesh P</span>
          {' '}· Built with React + TypeScript · Deployed on Vercel
        </Mono>
        <Mono style={{ fontSize: 10, color: dark ? '#2a2d38' : '#d0d4e0' }}>
          {personal.email} · {personal.phone}
        </Mono>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {([['⌥', personal.github], ['💼', personal.linkedin], ['📧', `mailto:${personal.email}`]] as [string, string][]).map(([ic, href]) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            style={{
              width: 34, height: 34,
              border: `1px solid ${bd}`, borderRadius: 7,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 15, color: text, textDecoration: 'none',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00e5ff'; e.currentTarget.style.color = '#00e5ff' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = bd; e.currentTarget.style.color = text }}
          >
            {ic}
          </a>
        ))}
      </div>
    </footer>
  )
}
