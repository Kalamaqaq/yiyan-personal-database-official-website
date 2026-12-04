import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

/* 数据源：主仓库 git（只读提取，不修改原项目）
 * 输出：本项目 src/data（Home 后已独立到官网项目下） */
const REPO = 'C:/Users/tianming/Desktop/test/yiyan-personal-database'
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'src/data')
fs.mkdirSync(OUT, { recursive: true })

function g(cmd, opts = {}) {
  return execSync(cmd, { cwd: REPO, maxBuffer: 1024 * 1024 * 128, encoding: 'utf8', ...opts })
}

/* git cat-file --batch 二进制协议：<oid> SP <type> SP <size> LF <contents> LF
 * 必须用 Buffer 解析——size 是字节数，而字符串长度是字符数（中文 UTF-8 占 3 字节） */
function catBatch(specs) {
  if (!specs.length) return []
  const buf = execSync('git cat-file --batch', {
    cwd: REPO,
    input: specs.join('\n') + '\n',
    maxBuffer: 1024 * 1024 * 512,
  })
  const results = []
  let i = 0
  while (i < buf.length) {
    const nl = buf.indexOf(0x0a, i)
    if (nl < 0) break
    const header = buf.slice(i, nl).toString('utf8')
    const parts = header.split(' ')
    if (parts.length < 3) { i = nl + 1; results.push(null); continue }
    const size = parseInt(parts[2], 10)
    if (!Number.isFinite(size)) { i = nl + 1; results.push(null); continue }
    results.push(buf.slice(nl + 1, nl + 1 + size).toString('utf8'))
    i = nl + 1 + size + 1
  }
  return results
}

function countLines(s) {
  if (!s) return 0
  const n = (s.match(/\n/g) || []).length
  return s.endsWith('\n') ? n : n + 1
}

/* ---------- 1. 全部提交 ---------- */
const raw = g('git log --reverse --pretty=format:"@@@%H|%ad|%aI|%s" --date=short --numstat')
const commits = []
for (const block of raw.split('@@@').slice(1)) {
  const lines = block.split('\n')
  const [hash, date, iso, msg] = lines[0].split('|')
  let files = 0, ins = 0, del = 0
  for (const l of lines.slice(1)) {
    const [a, b] = l.split('\t')
    if (a === undefined || a === '' || a === '-') { if (a !== undefined && a !== '') files++; continue }
    ins += Number(a) || 0
    del += Number(b) || 0
    files++
  }
  commits.push({
    h: hash.slice(0, 7),
    d: date,
    t: iso.slice(11, 16),
    m: msg,
    files, ins, del,
  })
}

/* ---------- 2. 标签 → 规模 ---------- */
const tagList = g('git tag -l').trim().split('\n').filter(Boolean)
function verKey(v) {
  return v.replace(/^v/, '').split('.').map(n => String(n).padStart(4, '0')).join('.')
}
tagList.sort((a, b) => verKey(a) < verKey(b) ? -1 : 1)

const shaToTag = {}
for (const t of tagList) {
  const sha = g(`git rev-list -n 1 ${t}`).trim()
  shaToTag[sha] = t
}

const tags = []
for (const t of tagList) {
  let files = 0, lines = 0
  try {
    const tree = g(`git ls-tree -r ${t} -- src`).trim()
    if (!tree) { tags.push({ tag: t, files: 0, lines: 0, date: '' }); continue }
    const paths = tree.split('\n').filter(Boolean)
      .map(l => l.split('\t')[1])
      .filter(p => /\.(ts|tsx|css)$/.test(p))
    files = paths.length
    lines = catBatch(paths.map(p => `${t}:${p}`)).reduce((a, c) => a + countLines(c), 0)
  } catch (e) {
    console.error('skip', t, e.message)
  }
  const date = g(`git log -1 --pretty=format:"%ad" --date=short ${t}`).trim()
  tags.push({ tag: t, files, lines, date })
}

/* ---------- 3. APK 产物 ---------- */
const apks = g('ls -l --time-style=+%Y-%m-%d release/*.apk')
  .trim().split('\n')
  .map(l => l.trim().split(/\s+/))
  .map(([, , , , size, date, file]) => {
    const name = path.basename(file)
    const ver = (name.match(/v([0-9.]+)-(debug|release)\.apk$/) || [])[1]
    return { ver, type: name.includes('debug') ? 'debug' : 'release', size: Number(size), date }
  })
  .filter(a => a.ver && a.type === 'release')

/* ---------- 4. 关键文件演化 ---------- */
const keyFiles = [
  'src/services/nativeDatabase.ts',
  'src/services/ai.ts',
  'src/app/router.tsx',
  'src/types/index.ts',
  'src/services/database.ts',
]
const fileEvo = {}
for (const f of keyFiles) {
  const contents = catBatch(tagList.map(t => `${t}:${f}`))
  fileEvo[f] = contents
    .map((c, i) => ({ tag: tagList[i], lines: c == null ? null : countLines(c) }))
    .filter(e => e.lines != null)
}

fs.writeFileSync(path.join(OUT, 'commits.json'), JSON.stringify(commits, null, 0))
fs.writeFileSync(path.join(OUT, 'tags.json'), JSON.stringify(tags, null, 0))
fs.writeFileSync(path.join(OUT, 'apks.json'), JSON.stringify(apks, null, 0))
fs.writeFileSync(path.join(OUT, 'fileEvo.json'), JSON.stringify(fileEvo, null, 0))

console.log('commits:', commits.length)
console.log('tags:', tags.length)
console.log('apks(release):', apks.length)
console.log('sample commit:', JSON.stringify(commits[0]))
console.log('sample tag:', JSON.stringify(tags[0]), JSON.stringify(tags[tags.length - 1]))
console.log('apk range:', apks[0], apks[apks.length - 1])
