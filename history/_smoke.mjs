import { spawn, execSync } from 'node:child_process'
import fs from 'node:fs'

const PORT = 9333
const BASE = 'http://localhost:5199'
const EDGES = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
]

function killStale() {
  try {
    execSync(`netstat -ano | grep ":${PORT} " | awk '{print $5}' | sort -u`, { encoding: 'utf8' })
      .trim().split('\n').filter(Boolean)
      .forEach((pid) => { try { execSync(`taskkill /F /T /PID ${pid} 2>nul`) } catch {} })
  } catch {}
}

async function main() {
  killStale()

  const exe = EDGES.find((p) => fs.existsSync(p))
  if (!exe) { console.error('EDGE_NOT_FOUND'); process.exit(2) }

  const proc = spawn(exe, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=C:/Users/tianming/AppData/Local/Temp/_hist_smoke',
    'about:blank',
  ], { detached: false, stdio: 'ignore' })

  const shutdown = () => { try { proc.kill() } catch {} }
  process.on('exit', shutdown)

  // 等待 CDP 就绪，并取到页面级 target（Runtime 域只在页面级可用）
  let page = null
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 250))
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`)
      if (!res.ok) continue
      const targets = await res.json()
      page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl)
      if (page) break
    } catch {}
  }
  if (!page) { console.error('CDP_NOT_READY'); shutdown(); process.exit(2) }

  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })

  let id = 0
  const pending = new Map()
  const errors = []
  const logs = []

  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result)
      return
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      errors.push(msg.params.exceptionDetails.exception?.description || JSON.stringify(msg.params))
    }
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      errors.push(msg.params.args.map((a) => a.description ?? a.value).join(' '))
    }
    if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
      errors.push(msg.params.entry.text + (msg.params.entry.url ? ' <' + msg.params.entry.url + '>' : ''))
    }
    if (msg.method === 'Network.responseReceived') {
      const r = msg.params.response
      if (r.status >= 400) {
        errors.push(`HTTP ${r.status} ${r.url}`)
      }
    }
  }

  function send(method, params = {}) {
    const myId = ++id
    return new Promise((resolve, reject) => {
      pending.set(myId, { resolve, reject })
      ws.send(JSON.stringify({ id: myId, method, params }))
    })
  }

  await send('Runtime.enable')
  await send('Log.enable')
  await send('Page.enable')
  await send('Network.enable')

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

  let fail = 0
  for (const r of routes) {
    errors.length = 0
    await send('Page.navigate', { url: BASE + '/' + r })
    await new Promise((res) => setTimeout(res, 1400))
    const out = await send('Runtime.evaluate', {
      expression: 'document.body.innerText.replace(/\\n{2,}/g,"\\n").slice(0,400)',
      returnByValue: true,
    })
    const text = out.result?.value ?? ''
    const ok = text.length > 60 && errors.length === 0
    if (!ok) fail++
    console.log(`[${ok ? 'PASS' : 'FAIL'}] ${r}  chars=${text.length} errors=${errors.length}`)
    if (errors.length) errors.slice(0, 3).forEach((e) => console.log('    ! ' + String(e).slice(0, 200)))
    console.log('    > ' + text.split('\n').slice(0, 10).join(' | '))
  }

  ws.close()
  shutdown()
  console.log(fail === 0 ? '\nALL_ROUTES_OK' : `\n${fail}_ROUTES_FAILED`)
  process.exit(fail === 0 ? 0 : 1)
}

main().catch((e) => { console.error(e); process.exit(1) })
