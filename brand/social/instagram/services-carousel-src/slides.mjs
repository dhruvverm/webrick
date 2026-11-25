// Renders each slide of an HTML carousel (window.showSlide(i), window.slideCount) to PNG through Chrome's DevTools protocol.
// usage: node slides.mjs <html absolute path> <outDir> <width> <height> <prefix>
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const [html, outDir, W, H, prefix] = [process.argv[2], process.argv[3], +process.argv[4], +process.argv[5], process.argv[6] || 'slide']
const port = 9333 + Math.floor(Math.random() * 500)
const profile = path.join(outDir, 'cdp-profile')
fs.mkdirSync(outDir, { recursive: true })

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${W},${H}`, 'about:blank',
], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let page
for (let i = 0; i < 150 && !page; i++) {
  try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((p) => p.type === 'page') } catch {}
  if (!page) await sleep(200)
}
if (!page) { chrome.kill(); throw new Error('Chrome did not start') }

const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pending = new Map()
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id) } }
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })
const evalJs = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value

await send('Page.enable'); await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: 'file://' + html })
for (let i = 0; i < 200; i++) { if (await evalJs('document.readyState === "complete"')) break; await sleep(100) }
await evalJs('(window.preload ? window.preload() : document.fonts.ready).then(() => true)')
await sleep(300)
console.log('fonts:', await evalJs('[...document.fonts].filter(f => f.status === "loaded").map(f => f.family + " " + f.weight).join(", ")'))
const n = await evalJs('window.slideCount')
for (let i = 0; i < n; i++) {
  await evalJs(`window.showSlide(${i}); true`)
  await sleep(120)
  const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } })
  const file = path.join(outDir, `${prefix}-${String(i + 1).padStart(2, '0')}.png`)
  fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'))
  console.log('wrote', file)
}
ws.close(); chrome.kill()
