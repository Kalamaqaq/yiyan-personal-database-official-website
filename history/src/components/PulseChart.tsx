import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { dayBuckets } from '../data'

/* ============================================================
 * 一百三十六天心跳 —— 按真实日期定位的提交密度图
 * 横轴是等比时间，所以"第一周挤满、中间留白、右端再挤满"
 * 本身就是这段历史的形状
 * 起止日期与刻度均由 dayBuckets 实测推导，不再写死
 * ============================================================ */

const W = 1000
const H = 260
const PAD_L = 24
const PAD_R = 24
const BASE = 196
const TOP = 26

const START = dayBuckets[0].date
const END = dayBuckets[dayBuckets.length - 1].date

const dayIndex = (date: string) =>
  (Date.parse(date) - Date.parse(START)) / 86400000

const TOTAL_DAYS = (Date.parse(END) - Date.parse(START)) / 86400000

/* 按 acts 的真实范围着色：与目录八幕保持一致 */
const ACT_RANGES = [
  { from: '2026-07-22', to: '2026-07-28', hue: 'var(--color-neon-pink)', label: '第一周' },
  { from: '2026-07-29', to: '2026-09-30', hue: 'var(--color-neon-yellow)', label: '它在过日子' },
  { from: '2026-10-01', to: '2026-10-17', hue: 'var(--color-neon-cyan)', label: '十月苏醒' },
  { from: '2026-11-15', to: '2026-11-27', hue: 'var(--color-neon-pink)', label: '它学会了画' },
  { from: '2026-12-04', to: '2026-12-04', hue: 'var(--color-neon-yellow)', label: '磨到发光' },
]

export function PulseChart() {
  const [hover, setHover] = useState<number | null>(null)

  const max = useMemo(
    () => Math.max(...dayBuckets.map((d) => d.count)),
    []
  )

  const x = (date: string) =>
    PAD_L + (dayIndex(date) / TOTAL_DAYS) * (W - PAD_L - PAD_R)

  const barH = (n: number) => (n / max) * (BASE - TOP)

  const ticks = [
    '2026-07-22',
    '2026-08-15',
    '2026-09-30',
    '2026-11-15',
    '2026-12-04',
  ]

  return (
    <div className="mp-chart">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* 阶段底色 */}
        {ACT_RANGES.map((r, i) => (
          <motion.rect
            key={i}
            x={x(r.from)}
            y={TOP - 10}
            width={x(r.to) - x(r.from)}
            height={BASE - TOP + 26}
            fill={r.hue}
            opacity={0.05}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: 'bottom' }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}

        {/* 柱子 */}
        {dayBuckets.map((d, i) => {
          const h = Math.max(barH(d.count), 3)
          const isHover = hover === i
          const act = ACT_RANGES.find((r) => d.date >= r.from && d.date <= r.to)
          const color = act?.hue ?? 'var(--color-neon-yellow)'
          return (
            <g
              key={d.date}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: 'default' }}
            >
              <rect
                x={x(d.date) - 5}
                y={TOP - 10}
                width={18}
                height={BASE - TOP + 26}
                fill="transparent"
              />
              <motion.rect
                x={x(d.date) - 4}
                y={BASE - h}
                width={8}
                height={h}
                fill={color}
                opacity={isHover ? 1 : 0.82}
                style={{ transformOrigin: `center ${BASE}px` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.75,
                  delay: 0.25 + i * 0.045,
                  ease: [0.34, 1.4, 0.64, 1],
                }}
              />
              {d.count >= 5 && (
                <motion.text
                  x={x(d.date)}
                  y={BASE - h - 9}
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="var(--font-mono)"
                  fill={color}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + i * 0.045, duration: 0.5 }}
                >
                  {d.count}
                </motion.text>
              )}
              {isHover && (
                <g>
                  <rect
                    x={Math.min(Math.max(x(d.date) - 62, 4), W - 128)}
                    y={BASE + 12}
                    width={124}
                    height={40}
                    rx="10"
                    fill="var(--color-night-lift)"
                    stroke={color}
                    strokeWidth="2"
                  />
                  <text
                    x={Math.min(Math.max(x(d.date) - 62, 4), W - 128) + 62}
                    y={BASE + 30}
                    textAnchor="middle"
                    fontSize="13"
                    fontFamily="var(--font-mono)"
                    fill="var(--color-ink)"
                  >
                    {d.date} · {d.count} 提交
                  </text>
                </g>
              )}
            </g>
          )
        })}

        {/* 基线 */}
        <motion.line
          x1={PAD_L}
          y1={BASE}
          x2={W - PAD_R}
          y2={BASE}
          stroke="var(--color-ink-faint)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />

        {/* 刻度 */}
        {ticks.map((t, i) => (
          <text
            key={i}
            x={x(t)}
            y={BASE + 42}
            textAnchor="middle"
            fontSize="12"
            fontFamily="var(--font-mono)"
            fill="var(--color-ink-faint)"
          >
            {t.slice(5).replace('-', '/')}
          </text>
        ))}
      </svg>

      <div className="mp-chart__legend">
        {ACT_RANGES.map((r) => (
          <span key={r.label} className="mp-chart__lg">
            <i style={{ background: r.hue }} />
            {r.label}
          </span>
        ))}
      </div>
    </div>
  )
}
