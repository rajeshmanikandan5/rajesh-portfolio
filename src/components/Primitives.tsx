import React, { CSSProperties } from 'react'
import { useInView } from '../hooks'

/* ── Tag chip ── */
export function Tag({ label, color = '#00e5ff' }: { label: string; color?: string }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 10,
      letterSpacing: '0.04em',
      padding: '2px 8px',
      borderRadius: 3,
      background: `${color}18`,
      color,
      border: `1px solid ${color}30`,
      whiteSpace: 'nowrap',
      display: 'inline-block',
    }}>
      {label}
    </span>
  )
}

/* ── Mono text ── */
export function Mono({ children, style = {} }: { children: React.ReactNode; style?: CSSProperties }) {
  return (
    <span style={{ fontFamily: "'JetBrains Mono', monospace", ...style }}>
      {children}
    </span>
  )
}

/* ── Scroll-reveal wrapper ── */
export function Reveal({
  children,
  delay = 0,
  style = {},
}: {
  children: React.ReactNode
  delay?: number
  style?: CSSProperties
}) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(28px)',
        transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

/* ── Section eyebrow + heading ── */
export function SectionHeader({
  eyebrow,
  title,
  accent,
  dark,
}: {
  eyebrow: string
  title: string
  accent: string
  dark: boolean
}) {
  return (
    <>
      <Reveal>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#00e5ff',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 10,
        }}>
          <span style={{ display: 'block', width: 24, height: 1, background: '#00e5ff' }} />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '2.8rem',
          color: dark ? '#eef2ff' : '#0f1117',
        }}>
          {title}{' '}
          <span style={{ color: '#00e5ff', fontStyle: 'italic' }}>{accent}</span>
          <span style={{ color: '#00e5ff' }}>.</span>
        </h2>
      </Reveal>
    </>
  )
}

/* ── Animated skill bar ── */
export function SkillBar({
  skill,
  dark,
  delay,
}: {
  skill: { name: string; pct: number; cat: string; color: string }
  dark: boolean
  delay: number
}) {
  const [ref, inView] = useInView()
  const textColor  = dark ? '#c8d0e0' : '#3c4256'
  const trackColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)'

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateX(-12px)',
        transition: `opacity 0.5s ${delay}s, transform 0.5s ${delay}s`,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: textColor }}>{skill.name}</span>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Mono style={{ fontSize: 9, letterSpacing: '0.08em', color: skill.color }}>
            {skill.cat}
          </Mono>
          <Mono style={{ fontSize: 10, color: dark ? '#5a6478' : '#9aa0b4' }}>
            {skill.pct}%
          </Mono>
        </div>
      </div>
      <div style={{ height: 3, background: trackColor, borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: inView ? `${skill.pct}%` : '0%',
          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
          borderRadius: 2,
          transition: `width 1.2s ${delay + 0.12}s cubic-bezier(0.4, 0, 0.2, 1)`,
        }} />
      </div>
    </div>
  )
}
