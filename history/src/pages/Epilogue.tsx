import { motion } from 'framer-motion'
import { acts, overview } from '../data'
import { epilogue } from '../data/story'
import { Counter } from '../components/Counter'
import { GrowthCurve } from '../components/GrowthCurve'
import { VersionChain } from '../components/VersionChain'
import { PillButton, SectionTitle } from '../components/Ui'
import {
  PhoneFrame,
  UIInput,
  UIButton,
  UICard,
  UITag,
  UIRow,
  UINav,
  UIWheel,
} from '../components/PhoneFrame'
import { ZigzagDivider } from '../components/Memphis'

export function Epilogue() {
  return (
    <>
      <section className="mp-acthead">
        <div className="mp-dots mp-dots--yellow" />
        <div className="mp-wrap mp-acthead__in">
          <motion.p
            className="mp-eyebrow"
            style={{ color: 'var(--color-neon-yellow)' }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            EPILOGUE
          </motion.p>
          <motion.h1
            className="mp-acthead__t mp-display"
            style={{ textShadow: '4px 4px 0 var(--color-neon-yellow)' }}
            initial={{ opacity: 0, y: 42, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          >
            全部数字
          </motion.h1>
          <motion.p
            className="mp-acthead__s"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            一百三十六天里长出来的东西，一条一条摊开在这里。
          </motion.p>
        </div>
      </section>

      <ZigzagDivider hue="yellow" />

      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle eyebrow="scale" title="从 30 个文件到 237 个" hue="pink" />
          <div className="mp-stats">
            <BigStat v={overview.days} s=" 天" l="从第一行到最后一行" h="pink" />
            <BigStat v={overview.commits} s=" 次" l="提交" h="cyan" />
            <BigStat v={overview.tags} s=" 个" l="正式版本" h="yellow" />
            <BigStat v={overview.releases} s=" 个" l="签名安装包" h="pink" />
            <BigStat v={overview.linesFrom} s=" 行" l="起点（v0.1）" h="cyan" />
            <BigStat v={overview.linesTo} s=" 行" l="今天（v5.3.0）" h="yellow" />
            <BigStat v={overview.filesFrom} s=" 个" l="起点的源文件" h="pink" />
            <BigStat v={overview.filesTo} s=" 个" l="今天的源文件" h="cyan" />
          </div>
        </div>
      </section>

      <ZigzagDivider hue="cyan" />

      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle
            eyebrow="growth"
            title="生长曲线"
            hue="yellow"
            desc="换三个角度看同一件事。点上面的按钮切换。"
          />
          <div className="mp-blockcard">
            <GrowthCurve />
          </div>
        </div>
      </section>

      <ZigzagDivider hue="pink" />

      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle
            eyebrow="every single version"
            title="一百零五个版本"
            hue="cyan"
            desc="每一个都真的打过包、真的装过机。点一下看它当时的行数。"
          />
          <div className="mp-blockcard">
            <VersionChain />
          </div>
        </div>
      </section>

      <ZigzagDivider hue="yellow" />

      <section className="mp-section">
        <div className="mp-wrap">
          <SectionTitle
            eyebrow="how it looked"
            title="界面是怎么长出来的"
            hue="pink"
            desc="没有真机截图，下面是按当时的结构重新搭出来的示意——画的是布局，不是像素。"
          />
          <div className="mp-phones">
            <PhoneFrame label="v0.1 · 只有输入框" accent="pink" delay={0}>
              <div className="mp-ph-h mp-display">记忆库</div>
              <UIInput placeholder="粘贴点什么进来…" accent="pink" />
              <div className="mp-ph-row">
                <UIButton text="粘贴" accent="pink" />
                <UIButton text="发送" accent="cyan" />
              </div>
              <div className="mp-ph-list">
                <div className="mp-ph-li">一段摘抄</div>
                <div className="mp-ph-li">一句突然想到的</div>
                <div className="mp-ph-li">还没想好放哪</div>
              </div>
            </PhoneFrame>

            <PhoneFrame label="v2.0 · 卡片与随机" accent="cyan" delay={0.12}>
              <div className="mp-ph-h mp-display">随机</div>
              <UICard title="所有值得留下的东西..." meta="3 天前 · 星标" accent="cyan" starred />
              <UICard title="半句话也算数" meta="9 天前" accent="pink" />
              <div className="mp-ph-row">
                <UITag text="#金句" accent="pink" />
                <UITag text="#想法" accent="cyan" />
                <UITag text="#待读" accent="yellow" />
              </div>
              <UINav items={['录入', '随机', '搜索', '设置']} active={1} />
            </PhoneFrame>

            <PhoneFrame label="v2.6 · 待办三视图" accent="cyan" delay={0.24}>
              <div className="mp-ph-h mp-display">待办</div>
              <div className="mp-ph-row">
                <UITag text="今天" accent="pink" />
                <UITag text="计划" accent="cyan" />
                <UITag text="全部" accent="yellow" />
              </div>
              <div className="mp-ph-list">
                <UIRow text="把那句话存进记忆库" done />
                <UIRow text="明天之前回个消息" />
                <UIRow text="想起来就写下来" />
                <UIRow text="别再拖了" />
              </div>
              <UINav items={['首页', '随机', '待办', '备忘', '对话']} active={2} />
            </PhoneFrame>

            <PhoneFrame label="v3.2.3 · 怕了么" accent="pink" delay={0.36}>
              <div className="mp-ph-h mp-display">怕了么</div>
              <div className="mp-ph-bar">
                <i style={{ width: '50%' }} />
              </div>
              <UICard title="第 3 步 · 三种结局" meta="概率会被归一化到 100%" accent="pink" />
              <div className="mp-ph-list">
                <div className="mp-ph-li">最坏 · 12%</div>
                <div className="mp-ph-li">一般 · 63%</div>
                <div className="mp-ph-li">最好 · 25%</div>
              </div>
              <UICard title="第 5 步 · 反转牌" meta="即使发生，我也会获得…" accent="yellow" />
            </PhoneFrame>

            <PhoneFrame label="v3.4 · 六件套" accent="yellow" delay={0.48}>
              <div className="mp-ph-h mp-display">记忆库</div>
              <UIInput placeholder="扔进来，然后忘掉它" accent="yellow" />
              <div className="mp-ph-grid">
                <span>怕了么</span>
                <span>随机</span>
                <span>待办</span>
                <span>备忘录</span>
                <span>对话</span>
                <span>组织</span>
              </div>
              <UIWheel items={['a', 'b', 'c', 'd', 'e', 'f']} />
              <UINav items={['首页', '随机', '待办', '备忘', '对话']} active={0} />
            </PhoneFrame>

            <PhoneFrame label="v5 · 单列清单" accent="pink" delay={0.6}>
              <div className="mp-ph-h mp-display">今天</div>
              <div className="mp-ph-row">
                <UITag text="今天" accent="pink" />
                <UITag text="计划" accent="cyan" />
                <UITag text="全部" accent="yellow" />
              </div>
              <div className="mp-ph-list">
                <UIRow text="随手记一句话" done />
                <UIRow text="给那张图配个说明" />
                <UIRow text="把作品导出成包" />
              </div>
              <UINav items={['首页', '工具', '对话', '我的']} active={0} />
            </PhoneFrame>
          </div>
        </div>
      </section>

      <ZigzagDivider hue="cyan" />

      <section className="mp-section mp-finale">
        <div className="mp-wrap">
          <div className="mp-finale__q">
            {epilogue.lines.map((t, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.85, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {t}
              </motion.p>
            ))}
          </div>
          <motion.p
            className="mp-finale__big mp-display txt-sh-pink"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.34, 1.4, 0.64, 1] }}
          >
            存下来的东西，值得被重新遇见。
          </motion.p>
          <div className="mp-foot__cta">
            <PillButton to="/" hue="yellow">
              ← 回到序章
            </PillButton>
            <PillButton to={`/act/${acts[acts.length - 1].slug}`} hue="pink">
              重看第八幕
            </PillButton>
          </div>
        </div>
      </section>
    </>
  )
}

function BigStat({
  v,
  l,
  s = '',
  h,
}: {
  v: number
  l: string
  s?: string
  h: 'pink' | 'cyan' | 'yellow'
}) {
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
        {s && <span className="mp-stat__suffix">{s}</span>}
      </div>
      <div className="mp-stat__label">{l}</div>
    </motion.div>
  )
}
