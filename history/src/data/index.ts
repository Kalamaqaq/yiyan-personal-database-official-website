import commitsRaw from './commits.json'
import tagsRaw from './tags.json'
import apksRaw from './apks.json'
import fileEvoRaw from './fileEvo.json'

/* ============================================================
 * 全部数字均由 git 仓库实测提取（81 提交 / 61 标签 / 43 release 包）
 * 生成脚本见 test/History/_extract.mjs
 * ⚠️ 改内容后必须重跑该脚本 + 重新 build 到官网 public/history/
 * ============================================================ */

export type Commit = {
  h: string
  d: string
  t: string
  m: string
  files: number
  ins: number
  del: number
}

export type TagScale = { tag: string; files: number; lines: number; date: string }

export type Apk = { ver: string; size: number; date: string }

export type ActMeta = {
  id: number
  slug: string
  no: string
  title: string
  subtitle: string
  range: string
  from: string
  to: string
  accent: 'pink' | 'cyan' | 'yellow'
  glyph: 'square' | 'triangle' | 'circle' | 'wave' | 'spark'
}

export const commits = commitsRaw as Commit[]
export const tags = tagsRaw as TagScale[]
export const apks = apksRaw as Apk[]
export const fileEvo = fileEvoRaw as Record<string, { tag: string; lines: number }[]>

/* ---------- 按天聚合 ---------- */
export type DayBucket = { date: string; count: number; commits: Commit[] }

export const dayBuckets: DayBucket[] = (() => {
  const map = new Map<string, Commit[]>()
  for (const c of commits) {
    const arr = map.get(c.d) ?? []
    arr.push(c)
    map.set(c.d, arr)
  }
  return [...map.entries()]
    .map(([date, list]) => ({ date, count: list.length, commits: list }))
    .sort((a, b) => (a.date < b.date ? -1 : 1))
})()

/* ---------- 八幕 ---------- */
export const acts: ActMeta[] = [
  {
    id: 1,
    slug: 'genesis',
    no: 'ACT I',
    title: '七日造物',
    subtitle: '一个想法落地的第一周，代码像野草一样长',
    range: '2026-07-22 → 07-28',
    from: '2026-07-22',
    to: '2026-07-28',
    accent: 'pink',
    glyph: 'square',
  },
  {
    id: 2,
    slug: 'summer',
    no: 'ACT II',
    title: '它在过日子',
    subtitle: '没有提交的那些天，它第一次被真正使用',
    range: '2026-07-29 → 09-30',
    from: '2026-07-29',
    to: '2026-09-30',
    accent: 'yellow',
    glyph: 'circle',
  },
  {
    id: 3,
    slug: 'awake',
    no: 'ACT III',
    title: '十月苏醒',
    subtitle: '带着两个月的手感回来，一天十一个提交',
    range: '2026-10-01 → 10-09',
    from: '2026-10-01',
    to: '2026-10-09',
    accent: 'cyan',
    glyph: 'triangle',
  },
  {
    id: 4,
    slug: 'knock',
    no: 'ACT IV',
    title: '它学会了敲门',
    subtitle: '从等你点开，到每天自己送一张卡过来',
    range: '2026-10-10 → 10-12',
    from: '2026-10-10',
    to: '2026-10-12',
    accent: 'pink',
    glyph: 'wave',
  },
  {
    id: 5,
    slug: 'soul',
    no: 'ACT V',
    title: '它开始懂人',
    subtitle: '不再只是记得住，而是知道你是谁',
    range: '2026-10-14 → 10-16',
    from: '2026-10-14',
    to: '2026-10-16',
    accent: 'yellow',
    glyph: 'spark',
  },
  {
    id: 6,
    slug: 'polish',
    no: 'ACT VI',
    title: '把手磨顺',
    subtitle: '该有的都有了，剩下的全是每天要碰十次的小事',
    range: '2026-10-17',
    from: '2026-10-17',
    to: '2026-10-17',
    accent: 'cyan',
    glyph: 'circle',
  },
  {
    id: 7,
    slug: 'create',
    no: 'ACT VII',
    title: '它学会了画',
    subtitle: '从记住一段话，到能把一整个作品包递到你手上',
    range: '2026-11-15 → 11-27',
    from: '2026-11-15',
    to: '2026-11-27',
    accent: 'pink',
    glyph: 'spark',
  },
  {
    id: 8,
    slug: 'refine',
    no: 'ACT VIII',
    title: '磨到发光',
    subtitle: '一万条以后，它依然滑动得比你翻页还快',
    range: '2026-12-04',
    from: '2026-12-04',
    to: '2026-12-04',
    accent: 'yellow',
    glyph: 'square',
  },
]

export function commitsOfAct(act: ActMeta): Commit[] {
  return commits.filter((c) => c.d >= act.from && c.d <= act.to)
}

export function tagsOfAct(act: ActMeta): TagScale[] {
  return tags.filter((t) => t.date >= act.from && t.date <= act.to)
}

/* ---------- 总览数字 ---------- */
const DAY_MS = 86400000

/** 起止天数（含首尾）—— 跟着 tag 走，不写死数字 */
export const spanDays =
  Math.round((Date.parse(tags[tags.length - 1].date) - Date.parse(tags[0].date)) / DAY_MS) + 1

export const overview = {
  days: spanDays,
  commits: commits.length,
  tags: tags.length,
  releases: apks.length,
  filesFrom: tags[0].files,
  filesTo: tags[tags.length - 1].files,
  linesFrom: tags[0].lines,
  linesTo: tags[tags.length - 1].lines,
  sizeFrom: apks[0].size,
  sizeTo: apks[apks.length - 1].size,
  versionCodeFrom: 22,
  versionCodeTo: 100,
  startDate: tags[0].date,
  endDate: tags[tags.length - 1].date,
  linesPerDay: Math.round((tags[tags.length - 1].lines - tags[0].lines) / spanDays),
  tools: 31,
}

export const keyFiles = Object.keys(fileEvo)
