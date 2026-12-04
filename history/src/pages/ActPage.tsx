import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { acts, commitsOfAct, tagsOfAct } from '../data'
import { actStory, type Block } from '../data/story'
import type { ActMeta } from '../data'
import type { Hue } from '../components/Memphis'
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal'
import { Card, Chip } from '../components/Ui'
import { PulseChart } from '../components/PulseChart'
import { GrowthCurve } from '../components/GrowthCurve'
import { VersionChain } from '../components/VersionChain'
import { CommitLog } from '../components/CommitLog'
import { ZigzagDivider } from '../components/Memphis'

export function ActPage({ act, accent }: { act: ActMeta; accent: Hue }) {
  const story = actStory[act.slug]
  const idx = acts.findIndex((a) => a.slug === act.slug)
  const prev = idx > 0 ? acts[idx - 1] : null
  const next = idx < acts.length - 1 ? acts[idx + 1] : null
  const list = commitsOfAct(act)
  const tagList = tagsOfAct(act)
  const hue = `var(--color-neon-${accent})`

  return (
    <>
      {/* ---------- 幕首 ---------- */}
      <section className="mp-acthead">
        <div className="mp-dots" />
        <div className="mp-wrap mp-acthead__in">
          <motion.p
            className="mp-eyebrow"
            style={{ color: hue }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {act.no} · {act.range}
          </motion.p>
          <motion.h1
            className="mp-acthead__t mp-display"
            style={{ textShadow: `4px 4px 0 ${hue}` }}
            initial={{ opacity: 0, y: 42, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          >
            {act.title}
          </motion.h1>
          <motion.p
            className="mp-acthead__s"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {act.subtitle}
          </motion.p>
          <motion.div
            className="mp-acthead__m"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Chip hue={accent}>{list.length} 提交</Chip>
            <Chip hue={accent}>{tagList.length} 个版本</Chip>
            {tagList.length > 0 && (
              <Chip hue={accent}>
                {tagList[0].lines.toLocaleString('en-US')} → {tagList[tagList.length - 1].lines.toLocaleString('en-US')} 行
              </Chip>
            )}
          </motion.div>
        </div>
      </section>

      <ZigzagDivider hue={accent} />

      {/* ---------- 正文 ---------- */}
      <section className="mp-section">
        <div className="mp-wrap">
          {story.blocks.map((b, i) => (
            <BlockView key={i} b={b} act={act} accent={accent} />
          ))}
        </div>
      </section>

      <ZigzagDivider hue={accent} />

      {/* ---------- 幕间 ---------- */}
      <section className="mp-section">
        <div className="mp-wrap mp-actnav">
          {prev ? (
            <motion.div whileHover={{ x: -6 }} className="mp-actnav__side">
              <Link to={`/act/${prev.slug}`} className="mp-actnav__l">
                <span className="mp-mono mp-actnav__k">← {prev.no}</span>
                <span className="mp-display mp-actnav__t">{prev.title}</span>
              </Link>
            </motion.div>
          ) : (
            <motion.div whileHover={{ x: -6 }} className="mp-actnav__side">
              <Link to="/" className="mp-actnav__l">
                <span className="mp-mono mp-actnav__k">← 序章</span>
                <span className="mp-display mp-actnav__t">记忆库</span>
              </Link>
            </motion.div>
          )}

          {next ? (
            <motion.div whileHover={{ x: 6 }} className="mp-actnav__side mp-actnav__side--r">
              <Link to={`/act/${next.slug}`} className="mp-actnav__l">
                <span className="mp-mono mp-actnav__k">{next.no} →</span>
                <span className="mp-display mp-actnav__t">{next.title}</span>
              </Link>
            </motion.div>
          ) : (
            <motion.div whileHover={{ x: 6 }} className="mp-actnav__side mp-actnav__side--r">
              <Link to="/epilogue" className="mp-actnav__l">
                <span className="mp-mono mp-actnav__k">终章 →</span>
                <span className="mp-display mp-actnav__t">全部数字</span>
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}

function BlockView({ b, act, accent }: { b: Block; act: ActMeta; accent: Hue }) {
  switch (b.kind) {
    case 'lede':
      return (
        <Reveal className="mp-lede">
          <p dangerouslySetInnerHTML={{ __html: md(b.text) }} />
        </Reveal>
      )

    case 'quote':
      return (
        <Reveal>
          <blockquote className="mp-quote" style={{ borderLeftColor: `var(--color-neon-${b.hue ?? accent})` }}>
            <p className="mp-quote__text">{b.text}</p>
            {b.from && <footer className="mp-quote__from mp-mono">{b.from}</footer>}
          </blockquote>
        </Reveal>
      )

    case 'pulse':
      return (
        <Reveal>
          <div className="mp-blockcard">
            <PulseChart />
          </div>
        </Reveal>
      )

    case 'curve':
      return (
        <Reveal>
          <div className="mp-blockcard">
            <GrowthCurve />
          </div>
        </Reveal>
      )

    case 'chain':
      return (
        <Reveal>
          <div className="mp-blockcard">
            <VersionChain />
          </div>
        </Reveal>
      )

    case 'log': {
      const items = b.date ? commitsOfAct(act).filter((c) => c.d === b.date) : commitsOfAct(act)
      return (
        <Reveal>
          <div className="mp-blockcard">
            <div className="mp-blockcard__h">
              <span className="mp-mono">{b.date ?? act.range}</span>
              {b.note && <span className="mp-blockcard__n">{b.note}</span>}
            </div>
            <CommitLog items={items} accent={accent} />
          </div>
        </Reveal>
      )
    }

    case 'stats':
      return (
        <RevealGroup className="mp-stats">
          {b.items.map((s, i) => (
            <RevealItem key={i}>
              <div className="mp-stat" style={{ borderColor: `var(--color-neon-${s.h ?? accent})` }}>
                <div
                  className="mp-stat__value mp-display mp-mono"
                  style={{ color: `var(--color-neon-${s.h ?? accent})` }}
                >
                  {s.v}
                  {s.s && <span className="mp-stat__suffix">{s.s}</span>}
                </div>
                <div className="mp-stat__label">{s.l}</div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      )

    case 'cards':
      return (
        <RevealGroup className="mp-cards">
          {b.items.map((c, i) => (
            <RevealItem key={i}>
              <Card hue={c.h} className="mp-cards__c">
                <h4 className="mp-cards__t mp-display">{c.t}</h4>
                <p className="mp-cards__d">{c.d}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      )

    case 'silence':
      return (
        <div className="mp-silence">
          {b.lines.map((l, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.9, delay: i * 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {l}
            </motion.p>
          ))}
        </div>
      )

    default:
      return null
  }
}

/* 极简行内标记：**加粗** */
function md(s: string) {
  return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}
