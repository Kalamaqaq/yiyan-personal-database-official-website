import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { acts, overview } from '../data'
import { prologue } from '../data/story'
import { Counter } from '../components/Counter'
import { PulseChart } from '../components/PulseChart'
import { Card, PillButton, SectionTitle } from '../components/Ui'
import { Shape, ZigzagDivider } from '../components/Memphis'

const HUES = ['pink', 'cyan', 'yellow'] as const

export function Prologue() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="mp-hero">
        <div className="mp-dots mp-dots--pink" />
        <div className="mp-wrap mp-hero__in">
          <motion.div
            className="mp-hero__shake"
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Shape kind="zigzag" hue="yellow" size={44} />
          </motion.div>

          <motion.p
            className="mp-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {overview.startDate} → {overview.endDate}
          </motion.p>

          <motion.h1
            className="mp-hero__title mp-display txt-sh-yellow"
            initial={{ opacity: 0, y: 46, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          >
            记忆库
          </motion.h1>

          <motion.p
            className="mp-hero__tag mp-display"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          >
            {prologue.tagline}
          </motion.p>

          <div className="mp-hero__intro">
            {prologue.intro.map((t, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.38 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              >
                {t}
              </motion.p>
            ))}
          </div>

          <motion.div
            className="mp-hero__cta"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <PillButton to={`/act/${acts[0].slug}`} hue="pink" size="lg">
              从第一幕开始 →
            </PillButton>
            <PillButton to="/epilogue" hue="cyan">
              直接看数字
            </PillButton>
          </motion.div>
        </div>
      </section>

      <ZigzagDivider hue="yellow" />

      {/* ---------- 数字 ---------- */}
      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle
            eyebrow="by the numbers"
            title="一百三十六天，写出来的东西"
            hue="cyan"
            desc="下面每一个数字，都是从仓库里一条一条数出来的。"
          />
          <div className="mp-stats mp-stats--four">
            <Stat
              v={overview.days}
              l="天"
              h="pink"
              note={`${overview.startDate.replace(/-/g, '/')} → ${overview.endDate.replace(/-/g, '/')}`}
            />
            <Stat v={overview.filesTo} l="个源文件" h="cyan" note="从 30 个开始" />
            <Stat v={overview.tags} l="个版本" h="yellow" note="另有 4 版只活在 release 文件夹" />
            <Stat v={overview.linesTo} l="行代码" h="pink" note="从 3,283 行开始" />
          </div>
        </div>
      </section>

      <ZigzagDivider hue="pink" />

      {/* ---------- 心跳 ---------- */}
      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle
            eyebrow="the shape of it"
            title="一百三十六天的心跳"
            hue="pink"
            desc="横轴是等比的时间。所以第一周挤成一团、中间留下一大片白、右端又重新密集——这个形状本身就是这段历史的模样。"
          />
          <PulseChart />
          <p className="mp-note">
            最高的柱子：10 月 1 日（11 个提交）和 12 月 4 日（22 个提交）。
            中间那根孤零零的细线，是 9 月 1 日唯一的提交。
          </p>
        </div>
      </section>

      <ZigzagDivider hue="cyan" />

      {/* ---------- 目录 ---------- */}
      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle eyebrow="contents" title="八幕" hue="yellow" />
          <div className="mp-toc">
            {acts.map((a, i) => (
              <Card key={a.slug} hue={HUES[i % 3]} className="mp-toc__c">
                <div className="mp-toc__no mp-display" style={{ color: `var(--color-neon-${HUES[i % 3]})` }}>
                  {a.no}
                </div>
                <h3 className="mp-toc__t mp-display">{a.title}</h3>
                <p className="mp-toc__s">{a.subtitle}</p>
                <p className="mp-toc__r mp-mono">{a.range}</p>
                <Link to={`/act/${a.slug}`} className="mp-toc__go">
                  进入 →
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Stat({ v, l, h, note }: { v: number; l: string; h: 'pink' | 'cyan' | 'yellow'; note: string }) {
  return (
    <motion.div
      className="mp-stat"
      style={{ borderColor: `var(--color-neon-${h})` }}
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, rotate: -1 }}
    >
      <div className="mp-stat__value mp-display mp-mono" style={{ color: `var(--color-neon-${h})` }}>
        <Counter to={v} />
      </div>
      <div className="mp-stat__label">{l}</div>
      <div className="mp-stat__note">{note}</div>
    </motion.div>
  )
}
