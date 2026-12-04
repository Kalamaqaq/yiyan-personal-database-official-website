import { motion } from 'framer-motion'

/* ============================================================
 * 孟菲斯装饰件：几何色块 · 波点 · 锯齿 · 光泽
 * ============================================================ */

export type Hue = 'pink' | 'cyan' | 'yellow'
export const HUE_VAR: Record<Hue, string> = {
  pink: 'var(--color-neon-pink)',
  cyan: 'var(--color-neon-cyan)',
  yellow: 'var(--color-neon-yellow)',
}

type ShapeKind = 'square' | 'circle' | 'triangle' | 'cross' | 'zigzag' | 'squiggle' | 'dots' | 'ring'

export function Shape({
  kind,
  hue = 'pink',
  size = 28,
  rotate = 0,
  filled = true,
  opacity = 1,
  delay = 0,
  float = true,
}: {
  kind: ShapeKind
  hue?: Hue
  size?: number
  rotate?: number
  filled?: boolean
  opacity?: number
  delay?: number
  float?: boolean
}) {
  const color = HUE_VAR[hue]
  const inner = () => {
    switch (kind) {
      case 'square':
        return (
          <div
            style={{
              width: size,
              height: size,
              background: filled ? color : 'transparent',
              border: filled ? 'none' : `3px solid ${color}`,
              transform: `rotate(${rotate}deg)`,
            }}
          />
        )
      case 'circle':
        return (
          <div
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              background: filled ? color : 'transparent',
              border: filled ? 'none' : `3px solid ${color}`,
            }}
          />
        )
      case 'ring':
        return (
          <div
            style={{
              width: size,
              height: size,
              borderRadius: '50%',
              border: `${Math.max(3, size / 7)}px solid ${color}`,
            }}
          />
        )
      case 'triangle':
        return (
          <div
            style={{
              width: size,
              height: size,
              background: filled ? color : 'transparent',
              clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              border: filled ? 'none' : `3px solid ${color}`,
              transform: `rotate(${rotate}deg)`,
            }}
          />
        )
      case 'cross':
        return (
          <svg width={size} height={size} viewBox="0 0 40 40">
          <g stroke={color} strokeWidth="6" strokeLinecap="round">
            <line x1="8" y1="8" x2="32" y2="32" />
            <line x1="32" y1="8" x2="8" y2="32" />
          </g>
        </svg>
        )
      case 'zigzag':
        return (
          <svg width={size * 1.7} height={size * 0.55} viewBox="0 0 120 40">
          <polyline
            points="2,34 22,6 42,34 62,6 82,34 102,6 118,28"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        )
      case 'squiggle':
        return (
          <svg width={size * 2} height={size * 0.8} viewBox="0 0 160 64">
          <path
            d="M6 44 C 26 4, 46 4, 66 44 S 106 84, 126 44 S 154 12, 158 24"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        )
      case 'dots':
        return (
          <div
            style={{
              width: size * 2,
              height: size * 2,
              backgroundImage: `radial-gradient(${color} 2px, transparent 2px)`,
              backgroundSize: `${size / 2.2}px ${size / 2.2}px`,
            }}
          />
        )
      default:
        return null
    }
  }

  return (
    <motion.span
      aria-hidden="true"
      style={{ display: 'inline-block', opacity, lineHeight: 0 }}
      animate={float ? { y: [0, -12, 0], rotate: [rotate, rotate + 5, rotate] } : undefined}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {inner()}
    </motion.span>
  )
}

/* ---------- 页面背景层 ---------- */
export function Backdrop({ variant = 0 }: { variant?: number }) {
  const sets = [
    [
      { kind: 'square', hue: 'pink', top: '9%', left: '5%', size: 34, rotate: -14 },
      { kind: 'circle', hue: 'cyan', top: '22%', right: '7%', size: 52 },
      { kind: 'triangle', hue: 'yellow', top: '58%', left: '9%', size: 40, rotate: 12 },
      { kind: 'ring', hue: 'pink', top: '76%', right: '12%', size: 62 },
      { kind: 'zigzag', hue: 'cyan', top: '44%', left: '44%', size: 30 },
      { kind: 'cross', hue: 'yellow', top: '88%', left: '30%', size: 26 },
      { kind: 'dots', hue: 'cyan', top: '14%', left: '62%', size: 18 },
    ],
    [
      { kind: 'circle', hue: 'yellow', top: '12%', left: '10%', size: 44 },
      { kind: 'square', hue: 'cyan', top: '30%', right: '9%', size: 40, rotate: 18 },
      { kind: 'ring', hue: 'pink', top: '62%', left: '6%', size: 54 },
      { kind: 'triangle', hue: 'cyan', top: '80%', right: '16%', size: 36, rotate: -20 },
      { kind: 'cross', hue: 'pink', top: '50%', left: '52%', size: 22 },
      { kind: 'dots', hue: 'yellow', top: '20%', left: '40%', size: 16 },
    ],
  ] as const

  const items = sets[variant % sets.length]

  return (
    <div className="mp-backdrop" aria-hidden="true">
      <div className={`mp-dots ${variant % 2 ? 'mp-dots--pink' : ''}`} />
      <div className="mp-grid" />
      {items.map((it, i) => (
        <motion.div
          key={i}
          className="mp-backdrop__item"
          style={{
            top: it.top,
            left: (it as { left?: string }).left,
            right: (it as { right?: string }).right,
          }}
          animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
          transition={{
            duration: 8 + i * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          <Shape kind={it.kind} hue={it.hue} size={it.size} rotate={(it as { rotate?: number }).rotate ?? 0} />
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- 锯齿分隔 ---------- */
export function ZigzagDivider({ hue = 'cyan' }: { hue?: Hue }) {
  const color = HUE_VAR[hue]
  return (
    <div className="mp-zigzag-row" aria-hidden="true">
      <svg viewBox="0 0 1200 24" preserveAspectRatio="none" style={{ width: '100%', height: 22, display: 'block' }}>
        <path
          d="M0 20 L20 4 L40 20 L60 4 L80 20 L100 4 L120 20 L140 4 L160 20 L180 4 L200 20 L220 4 L240 20 L260 4 L280 20 L300 4 L320 20 L340 4 L360 20 L380 4 L400 20 L420 4 L440 20 L460 4 L480 20 L500 4 L520 20 L540 4 L560 20 L580 4 L600 20 L620 4 L640 20 L660 4 L680 20 L700 4 L720 20 L740 4 L760 20 L780 4 L800 20 L820 4 L840 20 L860 4 L880 20 L900 4 L920 20 L940 4 L960 20 L980 4 L1000 20 L1020 4 L1040 20 L1060 4 L1080 20 L1100 4 L1120 20 L1140 4 L1160 20 L1180 4 L1200 20"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
