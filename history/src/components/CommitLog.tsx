import { motion } from 'framer-motion'
import type { Commit } from '../data'
import type { Hue } from './Memphis'

/* ============================================================
 * 提交流水 —— 直接用 git log 原文
 * 版本号和说明拆开，增删行数用霓虹色标出
 * ============================================================ */

const HUE_VAR: Record<Hue, string> = {
  pink: 'var(--color-neon-pink)',
  cyan: 'var(--color-neon-cyan)',
  yellow: 'var(--color-neon-yellow)',
}

export function splitMsg(m: string): { ver: string | null; body: string } {
  const match = m.match(/^(v?\d+(?:\.\d+)*)\s*[:：]\s*(.*)$/)
  if (match) return { ver: match[1].startsWith('v') ? match[1] : 'v' + match[1], body: match[2] }
  const bare = m.match(/^(v?\d+(?:\.\d+)*)$/)
  if (bare) return { ver: bare[1].startsWith('v') ? bare[1] : 'v' + bare[1], body: '' }
  return { ver: null, body: m }
}

export function CommitLog({
  items,
  accent = 'cyan',
  compact = false,
}: {
  items: Commit[]
  accent?: Hue
  compact?: boolean
}) {
  const hue = HUE_VAR[accent]

  return (
    <div className={`mp-log ${compact ? 'mp-log--compact' : ''}`}>
      <div className="mp-log__spine" style={{ background: hue }} aria-hidden="true" />
      {items.map((c, i) => {
        const { ver, body } = splitMsg(c.m)
        return (
          <motion.div
            className="mp-log__row"
            key={c.h + i}
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mp-log__dot" style={{ borderColor: hue, background: 'var(--color-night)' }} />
            <span className="mp-log__time mp-mono">{c.t}</span>
            <span className="mp-log__body">
              {ver && <b className="mp-log__ver" style={{ color: hue }}>{ver}</b>}
              {body || <i className="mp-log__none">（无描述）</i>}
            </span>
            <span className="mp-log__stat mp-mono">
              <em style={{ color: 'var(--color-neon-cyan)' }}>+{c.ins.toLocaleString('en-US')}</em>
              {c.del > 0 && <em style={{ color: 'var(--color-neon-pink)' }}>−{c.del.toLocaleString('en-US')}</em>}
              <em className="mp-log__files">{c.files} 文件</em>
            </span>
          </motion.div>
        )
      })}
    </div>
  )
}
