import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { apks, tags } from '../data'

/* ============================================================
 * 生长曲线 —— 三个视角看同一件事
 * 代码行数 / 源文件数 / 安装包体积，全部按真实日期定位
 * ============================================================ */

const W = 1000
const H = 320
const PAD_L = 58
const PAD_R = 28
const PAD_T = 34
const PAD_B = 46

type Series = {
  key: 'lines' | 'files' | 'size'
  label: string
  hue: string
  unit: string
  points: { date: string; value: number; label: string }[]
  milestones: string[]
  fmt: (v: number) => string
}

export function GrowthCurve() {
  const [tab, setTab] = useState<'lines' | 'files' | 'size'>('lines')
  const [hover, setHover] = useState<number | null>(null)

  const series = useMemo<Record<Series['key'], Series>>(
    () => ({
      lines: {
        key: 'lines',
        label: '代码行数',
        hue: 'var(--color-neon-pink)',
        unit: '行',
        points: tags.map((t) => ({ date: t.date, value: t.lines, label: t.tag })),
        milestones: ['v0.1', 'v1.2', 'v2.0.0', 'v2.12.0', 'v3.0.0', 'v4.0.0', 'v5.0.0', 'v5.3.0'],
        fmt: (v) => Math.round(v).toLocaleString('en-US'),
      },
      files: {
        key: 'files',
        label: '源文件数',
        hue: 'var(--color-neon-cyan)',
        unit: '个',
        points: tags.map((t) => ({ date: t.date, value: t.files, label: t.tag })),
        milestones: ['v0.1', 'v1.2', 'v2.0.0', 'v2.4.0', 'v3.4.0', 'v4.0.0', 'v5.0.0', 'v5.3.0'],
        fmt: (v) => String(Math.round(v)),
      },
      size: {
        key: 'size',
        label: '安装包体积',
        hue: 'var(--color-neon-yellow)',
        unit: 'MB',
        points: apks.map((a) => ({ date: a.date, value: a.size / 1048576, label: 'v' + a.ver })),
        milestones: ['v2.1.3', 'v2.13.2', 'v2.13.3', 'v3.0.0', 'v4.0.0', 'v5.0.0', 'v5.3.0'],
        fmt: (v) => v.toFixed(2),
      },
    }),
    []
  )

  const s = series[tab]
  const pts = s.points

  const times = pts.map((p) => Date.parse(p.date))
  const tMin = Math.min(...times)
  const tMax = Math.max(...times)
  const tSpan = tMax - tMin || 1

  const vals = pts.map((p) => p.value)
  const vMax = Math.max(...vals)
  const vMin = Math.min(...vals)
  const vPad = (vMax - vMin) * 0.12 || 1
  const hi = vMax + vPad
  const lo = Math.max(0, vMin - vPad)

  const px = (date: string) =>
    PAD_L + ((Date.parse(date) - tMin) / tSpan) * (W - PAD_L - PAD_R)
  const py = (v: number) =>
    PAD_T + (1 - (v - lo) / (hi - lo || 1)) * (H - PAD_T - PAD_B)

  const linePath = pts.map((p, i) => `${i ? 'L' : 'M'}${px(p.date).toFixed(1)},${py(p.value).toFixed(1)}`).join(' ')
  const areaPath = `${linePath} L${px(pts[pts.length - 1].date).toFixed(1)},${(H - PAD_B).toFixed(1)} L${px(pts[0].date).toFixed(1)},${(H - PAD_B).toFixed(1)} Z`

  const ticks = ['2026-07-22', '2026-08-15', '2026-09-30', '2026-11-15', '2026-12-04']

  return (
    <div className="mp-curve">
      <div className="mp-curve__tabs">
        {(Object.keys(series) as Series['key'][]).map((k) => (
          <button
            key={k}
            className={`mp-curve__tab ${tab === k ? 'is-on' : ''}`}
            style={tab === k ? { background: series[k].hue, color: 'var(--color-night)' } : undefined}
            onClick={() => { setTab(k); setHover(null) }}
          >
            {series[k].label}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const y = PAD_T + f * (H - PAD_T - PAD_B)
          const v = hi - (hi - lo) * f
          return (
            <g key={f}>
              <line x1={PAD_L} y1={y} x2={W - PAD_R} y2={y} stroke="rgba(245,240,255,0.07)" strokeWidth="1" />
              <text x={PAD_L - 10} y={y + 4} textAnchor="end" fontSize="11" fontFamily="var(--font-mono)" fill="var(--color-ink-faint)">
                {series[tab].fmt(v)}
              </text>
            </g>
          )
        })}

        <motion.path
          d={areaPath}
          fill={s.hue}
          opacity={0.12}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        />

        <motion.path
          d={linePath}
          fill="none"
          stroke={s.hue}
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
        />

        {pts.map((p, i) => {
          const isMs = s.milestones.includes(p.label)
          if (!isMs && hover !== i) return null
          return (
            <g key={p.label}>
              <motion.circle
                cx={px(p.date)}
                cy={py(p.value)}
                r={isMs ? 7 : 5.5}
                fill="var(--color-night)"
                stroke={s.hue}
                strokeWidth="3.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: isMs ? 1.1 + i * 0.02 : 0, duration: 0.4, ease: [0.34, 1.5, 0.64, 1] }}
              />
              <text
                x={px(p.date)}
                y={py(p.value) - (isMs ? 18 : 15)}
                textAnchor="middle"
                fontSize="12"
                fontFamily="var(--font-mono)"
                fill={s.hue}
              >
                {p.label} · {s.fmt(p.value)}
              </text>
            </g>
          )
        })}

        {ticks.map((t, i) => (
          <text
            key={i}
            x={px(t)}
            y={H - PAD_B + 26}
            textAnchor="middle"
            fontSize="12"
            fontFamily="var(--font-mono)"
            fill="var(--color-ink-faint)"
          >
            {t.slice(5).replace('-', '/')}
          </text>
        ))}

        {pts.map((p, i) => (
          <rect
            key={'h' + p.label}
            x={px(p.date) - (W - PAD_L - PAD_R) / (pts.length * 2)}
            y={PAD_T}
            width={(W - PAD_L - PAD_R) / pts.length}
            height={H - PAD_T - PAD_B}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          />
        ))}
      </svg>

      {hover != null && (
        <div className="mp-curve__tip mp-mono">
          {pts[hover].label} · {s.fmt(pts[hover].value)} {s.unit} · {pts[hover].date}
        </div>
      )}
    </div>
  )
}
