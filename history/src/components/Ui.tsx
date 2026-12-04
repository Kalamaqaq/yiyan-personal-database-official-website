import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { HUE_VAR, Shape, type Hue } from './Memphis'

/* ============================================================
 * 基础界面件 —— 彩色硬阴影 · 20px 胶囊 · 光泽材质
 * ============================================================ */

export function Card({
  children,
  hue = 'cyan',
  gloss = true,
  tilt = 0,
  className = '',
  style,
}: {
  children: ReactNode
  hue?: Hue
  gloss?: boolean
  tilt?: number
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <motion.div
      className={`mp-card ${gloss ? 'mp-gloss' : ''} ${className}`}
      style={{
        borderColor: HUE_VAR[hue],
        boxShadow: `8px 8px 0 0 ${HUE_VAR[hue]}`,
        ...style,
      }}
      initial={{ opacity: 0, y: 30, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: -3, y: -3, boxShadow: `12px 12px 0 0 ${HUE_VAR[hue]}` }}
    >
      {children}
    </motion.div>
  )
}

export function PillButton({
  to,
  children,
  hue = 'pink',
  onClick,
  size = 'md',
}: {
  to?: string
  children: ReactNode
  hue?: Hue
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
}) {
  const pad = size === 'lg' ? '16px 34px' : size === 'sm' ? '8px 18px' : '12px 26px'
  const fs = size === 'lg' ? 17 : size === 'sm' ? 13 : 15
  const cls = `mp-pill mp-pill--${hue}`
  const style = { padding: pad, fontSize: fs }

  if (to) {
    return (
      <motion.span whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
        <Link to={to} className={cls} style={style}>
          {children}
        </Link>
      </motion.span>
    )
  }
  return (
    <motion.button className={cls} style={style} onClick={onClick} whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
      {children}
    </motion.button>
  )
}

/* ---------- 数字卡（带滚动计数） ---------- */
export function Stat({
  value,
  label,
  suffix = '',
  hue = 'yellow',
  note,
}: {
  value: string | number
  label: string
  suffix?: string
  hue?: Hue
  note?: string
}) {
  return (
    <motion.div
      className="mp-stat"
      style={{ borderColor: HUE_VAR[hue] }}
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="mp-stat__value mp-display mp-mono" style={{ color: HUE_VAR[hue] }}>
        {value}
        {suffix && <span className="mp-stat__suffix">{suffix}</span>}
      </div>
      <div className="mp-stat__label">{label}</div>
      {note && <div className="mp-stat__note">{note}</div>}
    </motion.div>
  )
}

/* ---------- 引用块 ---------- */
export function Quote({
  children,
  from,
  hue = 'pink',
}: {
  children: ReactNode
  from?: string
  hue?: Hue
}) {
  return (
    <motion.blockquote
      className="mp-quote"
      style={{ borderLeftColor: HUE_VAR[hue] }}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="mp-quote__text">{children}</p>
      {from && <footer className="mp-quote__from mp-mono">{from}</footer>}
    </motion.blockquote>
  )
}

/* ---------- 小标签 ---------- */
export function Chip({
  children,
  hue = 'cyan',
  filled = false,
}: {
  children: ReactNode
  hue?: Hue
  filled?: boolean
}) {
  return (
    <span
      className="mp-chip mp-mono"
      style={
        filled
          ? { background: HUE_VAR[hue], color: 'var(--color-night)', borderColor: HUE_VAR[hue] }
          : { color: HUE_VAR[hue], borderColor: HUE_VAR[hue] }
      }
    >
      {children}
    </span>
  )
}

/* ---------- 章节标题 ---------- */
export function SectionTitle({
  eyebrow,
  title,
  hue = 'cyan',
  desc,
}: {
  eyebrow: string
  title: string
  hue?: Hue
  desc?: string
}) {
  return (
    <div className="mp-stitle">
      <div className="mp-stitle__row">
        <span className="mp-eyebrow" style={{ color: HUE_VAR[hue] }}>
          {eyebrow}
        </span>
        <Shape kind="zigzag" hue={hue} size={22} />
      </div>
      <h2 className="mp-stitle__h mp-display">{title}</h2>
      {desc && <p className="mp-stitle__desc">{desc}</p>}
    </div>
  )
}
