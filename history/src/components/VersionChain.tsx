import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { acts, tags } from '../data'

/* ============================================================
 * 版本瀑布 —— 60 个标签按真实日期排布
 * 每一天的宽度就是那一天的密度：10/11 那天排了 11 个版本
 * ============================================================ */

const ACT_HUE: Record<number, string> = {
  1: 'var(--color-neon-pink)',
  2: 'var(--color-neon-yellow)',
  3: 'var(--color-neon-cyan)',
  4: 'var(--color-neon-pink)',
  5: 'var(--color-neon-yellow)',
  6: 'var(--color-neon-cyan)',
  7: 'var(--color-neon-pink)',
  8: 'var(--color-neon-yellow)',
}

function actOf(date: string) {
  return acts.find((a) => date >= a.from && date <= a.to)?.id ?? 3
}

export function VersionChain() {
  const [pick, setPick] = useState<string | null>(null)

  const groups = useMemo(() => {
    const m = new Map<string, typeof tags>()
    for (const t of tags) {
      const arr = m.get(t.date) ?? []
      arr.push(t)
      m.set(t.date, arr)
    }
    return [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))
  }, [])

  const maxCount = Math.max(...groups.map((g) => g[1].length))

  return (
    <div className="mp-chain">
      {groups.map(([date, list], gi) => (
        <div className="mp-chain__row" key={date}>
          <div className="mp-chain__date mp-mono">
            {date.slice(5).replace('-', '/')}
            <span className="mp-chain__num">{list.length}</span>
          </div>
          <div className="mp-chain__tags">
            {list.map((t, i) => {
              const hue = ACT_HUE[actOf(t.date)]
              const on = pick === t.tag
              return (
                <motion.button
                  key={t.tag}
                  className={`mp-chain__tag ${on ? 'is-on' : ''}`}
                  style={{ borderColor: hue, color: on ? 'var(--color-night)' : hue, background: on ? hue : 'transparent' }}
                  initial={{ opacity: 0, scale: 0.7, y: 12 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.5,
                    delay: gi * 0.05 + i * 0.035,
                    ease: [0.34, 1.5, 0.64, 1],
                  }}
                  whileHover={{ y: -4, rotate: -2 }}
                  onClick={() => setPick(on ? null : t.tag)}
                >
                  {t.tag}
                  {on && <span className="mp-chain__meta">{t.lines.toLocaleString('en-US')} 行</span>}
                </motion.button>
              )
            })}
          </div>
          <div className="mp-chain__bar" aria-hidden="true">
            <motion.div
              className="mp-chain__fill"
              style={{ background: ACT_HUE[actOf(date)] }}
              initial={{ width: 0 }}
              whileInView={{ width: `${(list.length / maxCount) * 100}%` }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 1, delay: gi * 0.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
