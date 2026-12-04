import { spawn } from 'node:child_process'
import fs from 'node:fs'

const PORT = 9336
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const OUT = 'shots'

const proc = spawn(EDGE, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  '--disable-gpu',
  '--no-first-run',
  '--user-data-dir=C:/Users/tianming/AppData/Local/Temp/_hist_shotnew',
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
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data)
  if (msg.id && pend.has(msg.id)) {
    const p = pend.get(msg.id); pend.delete(msg.id)
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result)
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
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

const shots = [
  ['#/act/create', 'new-07-create.png'],
  ['#/act/refine', 'new-08-refine.png'],
  ['#/epilogue', 'new-epilogue.png'],
]
for (const [route, name] of shots) {
  await send('Page.navigate', { url: 'http://localhost:5199/' + route })
  await new Promise((r) => setTimeout(r, 2200))
  await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 620)' })
  await new Promise((r) => setTimeout(r, 900))
  const out = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
  fs.writeFileSync(`${OUT}/${name}`, Buffer.from(out.data, 'base64'))
  console.log('SHOT', name)
}
ws.close()
shut()
