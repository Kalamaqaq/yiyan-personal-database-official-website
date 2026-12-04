import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Hue } from './Memphis'

/* ============================================================
 * 界面展示卡 —— 没有真机截图，就用 HTML 把界面搭出来
 * 只画布局和气质，不假装是截图
 * ============================================================ */

export function PhoneFrame({
  children,
  label,
  accent = 'cyan',
  delay = 0,
}: {
  children: ReactNode
  label: string
  accent?: Hue
  delay?: number
}) {
  return (
    <motion.div
      className="mp-phone"
      style={{ borderColor: `var(--color-neon-${accent})` }}
      initial={{ opacity: 0, y: 34, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, rotate: 0.5 }}
    >
      <div className="mp-phone__bar">
        <span /><span /><span />
      </div>
      <div className="mp-phone__screen">{children}</div>
      <div className="mp-phone__label mp-mono">{label}</div>
    </motion.div>
  )
}

export function UIInput({ placeholder, accent = 'cyan' }: { placeholder: string; accent?: Hue }) {
  return (
    <div className="mp-ui-input" style={{ borderColor: `var(--color-neon-${accent})` }}>
      <span>{placeholder}</span>
    </div>
  )
}

export function UIButton({ text, accent = 'pink' }: { text: string; accent?: Hue }) {
  return <div className="mp-ui-btn" style={{ background: `var(--color-neon-${accent})` }}>{text}</div>
}

export function UICard({
  title,
  meta,
  accent = 'cyan',
  starred,
}: {
  title: string
  meta?: string
  accent?: Hue
  starred?: boolean
}) {
  return (
    <div className="mp-ui-card" style={{ borderColor: `var(--color-neon-${accent})` }}>
      <div className="mp-ui-card__t">{title}</div>
      {meta && <div className="mp-ui-card__m mp-mono">{meta}</div>}
      {starred && <i className="mp-ui-star" style={{ background: 'var(--color-neon-yellow)' }} />}
    </div>
  )
}

export function UITag({ text, accent = 'pink' }: { text: string; accent?: Hue }) {
  return (
    <span className="mp-ui-tag mp-mono" style={{ background: `var(--color-neon-${accent})` }}>
    {text}
    </span>
  )
}

export function UIRow({ text, done, accent = 'cyan' }: { text: string; done?: boolean; accent?: Hue }) {
  return (
    <div className="mp-ui-row">
      <i className="mp-ui-box" style={{ borderColor: `var(--color-neon-${accent})`, background: done ? `var(--color-neon-${accent})` : 'transparent' }} />
      <span style={{ textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.45 : 1 }}>{text}</span>
    </div>
  )
}

export function UINav({ items, active = 0, accent = 'pink' }: { items: string[]; active?: number; accent?: Hue }) {
  return (
    <div className="mp-ui-nav">
      {items.map((it, i) => (
        <span key={it} className="mp-ui-nav__i" style={{ color: i === active ? `var(--color-neon-${accent})` : 'var(--color-ink-faint)' }}>
          {it}
        </span>
      ))}
    </div>
  )
}

export function UIWheel({ items, accent = 'yellow' }: { items: string[]; accent?: Hue }) {
  return (
    <svg viewBox="0 0 160 160" style={{ width: '100%', display: 'block' }}>
    {items.map((_, i) => {
      const n = items.length
      const a0 = (i / n) * Math.PI * 2 - Math.PI / 2
      const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2
      const hues = ['var(--color-neon-pink)', 'var(--color-neon-cyan)', 'var(--color-neon-yellow)']
      return (
        <path
          key={i}
          d={`M80,80 L${80 + 74 * Math.cos(a0)},${80 + 74 * Math.sin(a0)} A74,74 0 0,1 ${80 + 74 * Math.cos(a1)},${80 + 74 * Math.sin(a1)} Z`}
          fill={hues[i % 3]}
          opacity={0.85 - i * 0.08}
        />
      )
    })}
    <circle cx="80" cy="80" r="14" fill="var(--color-night)" stroke={`var(--color-neon-${accent})`} strokeWidth="4" />
  </svg>
  )
}
