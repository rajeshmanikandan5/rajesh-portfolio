import { useState } from 'react'
import { Reveal, Mono, SectionHeader } from './Primitives'
import { personal } from '../data'

export default function Contact({ dark }: { dark: boolean }) {
  const text    = dark ? '#c8d0e0' : '#3c4256'
  const heading = dark ? '#eef2ff' : '#0f1117'
  const bd      = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)'
  const cardBg  = dark ? 'rgba(255,255,255,0.025)' : '#ffffff'

  const [form, setForm]   = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent]   = useState(false)

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '11px 14px',
    background: dark ? 'rgba(255,255,255,0.04)' : '#ffffff',
    border: `1px solid ${bd}`, borderRadius: 8,
    color: heading, fontFamily: "'Lato', sans-serif",
    fontSize: 14, outline: 'none', transition: 'border-color 0.2s',
  }

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = '#00e5ff')
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = bd)

  const handleSend = () => {
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4500)
  }

  const links = [
    { ic: '📧', label: 'Email',    val: personal.email,                    href: `mailto:${personal.email}` },
    { ic: '📞', label: 'Phone',    val: personal.phone,                    href: `tel:${personal.phone}` },
    { ic: '⌥',  label: 'GitHub',  val: 'github.com/rajeshmanikandan5',    href: personal.github },
    { ic: '💼', label: 'LinkedIn', val: 'linkedin.com/in/rajeshp',         href: personal.linkedin },
    { ic: '📄', label: 'Resume',  val: 'Download PDF ↓',                   href: personal.resume },
  ]

  return (
    <section
      id="contact"
      className="section-alt"
      style={{ padding: '7rem clamp(1.5rem, 8vw, 7rem)' }}
    >
      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '5rem', alignItems: 'start' }}>

        {/* Left info */}
        <div>
          <SectionHeader dark={dark} eyebrow="Get In Touch" title="Let's" accent="Connect" />
          <Reveal delay={0.1}>
            <p style={{ fontSize: '0.96rem', lineHeight: 1.9, color: text, marginBottom: 32 }}>
              Open to internships, hackathon collabs, AI projects, and full-stack roles.
              Whether you're a recruiter, fellow dev, or startup founder — I'd love to talk.
            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {links.map(l => (
              <Reveal key={l.label}>
                <a
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  download={l.label === 'Resume' ? true : undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '11px 14px', background: cardBg,
                    border: `1px solid ${bd}`, borderRadius: 10,
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#00e5ff'; e.currentTarget.style.transform = 'translateX(4px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = bd; e.currentTarget.style.transform = 'none' }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: 'rgba(0,229,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, flexShrink: 0,
                  }}>
                    {l.ic}
                  </div>
                  <div>
                    <Mono style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: text, display: 'block', marginBottom: 1 }}>
                      {l.label}
                    </Mono>
                    <div style={{ fontSize: 13, color: heading }}>{l.val}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Form */}
        <Reveal delay={0.15}>
          <div style={{
            background: cardBg, border: `1px solid ${bd}`,
            borderRadius: 16, padding: '2.5rem',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #00e5ff, transparent)' }} />
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '1.1rem', fontWeight: 700, color: heading, marginBottom: '1.8rem' }}>
              Send a Message
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Name + Email row */}
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {([['Name', 'Your name', 'name'], ['Email', 'you@email.com', 'email']] as [string, string, keyof typeof form][]).map(([label, ph, key]) => (
                  <div key={key}>
                    <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: text, display: 'block', marginBottom: 5 }}>
                      {label}
                    </label>
                    <input
                      value={form[key]}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      placeholder={ph}
                      style={inputStyle}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>
                ))}
              </div>

              {/* Subject */}
              <div>
                <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: text, display: 'block', marginBottom: 5 }}>
                  Subject
                </label>
                <input
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder="Internship / Collaboration / Project"
                  style={inputStyle}
                  onFocus={focusInput}
                  onBlur={blurInput}
                />
              </div>

              {/* Message */}
              <div>
                <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: text, display: 'block', marginBottom: 5 }}>
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the opportunity or project..."
                  rows={5}
                  style={{ ...inputStyle, resize: 'none' }}
                  onFocus={focusInput}
                  onBlur={blurInput}
                />
              </div>

              <button
                onClick={handleSend}
                style={{
                  padding: '13px 0', border: 'none', borderRadius: 8, cursor: 'pointer',
                  background: sent ? 'linear-gradient(135deg, #22c55e, #16a34a)' : '#00e5ff',
                  color: '#0d0d0f',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700,
                  transition: 'all 0.3s',
                  boxShadow: sent ? '0 0 24px rgba(34,197,94,0.3)' : '0 0 24px rgba(0,229,255,0.2)',
                }}
              >
                {sent ? '✓ Message Sent!' : 'Send Message →'}
              </button>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
