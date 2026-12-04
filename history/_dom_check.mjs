import { spawn, execSync } from 'node:child_process'

const PORT = 9334
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'

try {
  execSync(`netstat -ano | grep ":${PORT} " | awk '{print $5}' | sort -u`, { encoding: 'utf8' })
    .trim().split('\n').filter(Boolean)
    .forEach((p) => { try { execSync(`taskkill /F /T /PID ${p} 2>nul`) } catch {} })
} catch {}

const proc = spawn(EDGE, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  '--disable-gpu',
  '--no-first-run',
  '--user-data-dir=C:/Users/tianming/AppData/Local/Temp/_hist_dom',
  'about:blank',
], { stdio: 'ignore' })

const shut = () => { try { proc.kill() } catch {} }
process.on('exit', shut)

let page = null
for (let i = 0; i < 40; i++) {
  await new Promise((r) => setTimeout(r, 250))
  try {
    const t = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
    page = t.find((x) => x.type === 'page' && x.webSocketDebuggerUrl)
    if (page) break
  } catch {}
}
if (!page) { console.error('CDP_NOT_READY'); shut(); process.exit(2) }

const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })

let id = 0
const pend = new Map()
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pend.has(m.id)) {
    const p = pend.get(m.id)
    pend.delete(m.id)
    if (m.error) p.reject(new Error(JSON.stringify(m.error)))
    else p.resolve(m.result)
  }
}

function send(method, params = {}) {
  const i = ++id
  return new Promise((resolve, reject) => {
    pend.set(i, { resolve, reject })
    ws.send(JSON.stringify({ id: i, method, params }))
  })
}

await send('Page.enable')
await send('Runtime.enable')

const routes = [
  '#/',
  '#/act/genesis',
  '#/act/summer',
  '#/act/awake',
  '#/act/knock',
  '#/act/soul',
  '#/act/polish',
  '#/act/create',
  '#/act/refine',
  '#/epilogue',
]

for (const r of routes) {
  await send('Page.navigate', { url: 'http://localhost:5199/' + r })
  await new Promise((r2) => setTimeout(r2, 1600))
  const out = await send('Runtime.evaluate', {
    expression: `JSON.stringify({
      h1: document.querySelector('h1') ? document.querySelector('h1').innerText : '',
      stats: document.querySelectorAll('.mp-stat').length,
      cards: document.querySelectorAll('.mp-cards__c').length,
      logs: document.querySelectorAll('.mp-log__row').length,
      chains: document.querySelectorAll('.mp-chain__tag').length,
      phones: document.querySelectorAll('.mp-phone').length,
      quotes: document.querySelectorAll('.mp-quote').length,
      ledes: document.querySelectorAll('.mp-lede').length,
      silence: document.querySelectorAll('.mp-silence').length,
      chars: document.body.innerText.length
    })`,
    returnByValue: true,
  })
  console.log(r.padEnd(16), out.result ? out.result.value : 'ERR')
}

ws.close()
shut()
