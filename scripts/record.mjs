// Generic recorder: node scripts/record.mjs <scenario.json> <outDir> <name>
// Scenario: { url, viewport?, steps: [{do, sel, nth, text, delay, ms, name, js, key, dx, dy}] }
import { chromium } from 'playwright'
import { readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs'
const [file, outDir, name] = process.argv.slice(2)
const sc = JSON.parse(readFileSync(file, 'utf8'))
mkdirSync(outDir, { recursive: true })
const cursorCss = `#__cursor{position:fixed;left:0;top:0;width:22px;height:22px;z-index:99999;pointer-events:none;transition:transform .55s cubic-bezier(.3,.7,.2,1)}
#__ring{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid rgba(79,70,229,.8);z-index:99998;pointer-events:none;opacity:0}
#__ring.on{animation:ring .5s ease-out}@keyframes ring{from{opacity:1;transform:scale(.3)}to{opacity:0;transform:scale(1.4)}}`
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: sc.viewport ?? { width: 1280, height: 720 }, recordVideo: { dir: outDir + '/tmp', size: sc.viewport ?? { width: 1280, height: 720 } } })
const page = await ctx.newPage()
const t0 = Date.now(); const ev = {}; const mark = (k) => (ev[k] = (Date.now() - t0) / 1000)
page.on('console', (m) => { const t = m.text(); if (t.startsWith('MARK:')) mark(t.slice(5)) })
await page.goto(sc.url)
await page.waitForTimeout(sc.settle ?? 800)
const inject = async () => page.evaluate((css) => {
  if (document.getElementById('__cursor')) return
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)
  const c = document.createElement('div'); c.id = '__cursor'
  c.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>'
  document.body.appendChild(c); const r = document.createElement('div'); r.id = '__ring'; document.body.appendChild(r)
  window.__move = (x, y) => (c.style.transform = `translate(${x}px,${y}px)`)
  window.__click = (x, y) => { r.style.left = x + 'px'; r.style.top = y + 'px'; r.classList.remove('on'); void r.offsetWidth; r.classList.add('on') }
  window.__move(640, 650)
}, cursorCss)
await inject()
const loc = (s) => page.locator(s.sel).nth(s.nth ?? 0)
const center = async (s) => { const b = await loc(s).boundingBox(); return [b.x + b.width / 2 + (s.dx ?? 0), b.y + b.height / 2 + (s.dy ?? 0)] }
for (const s of sc.steps) {
  if (s.do === 'reload') { if (s.name) mark(s.name); await page.reload(); await page.waitForTimeout(s.after ?? 800); await inject(); continue }
  await inject().catch(() => {})
  if (s.do === 'wait') await page.waitForTimeout(s.ms)
  else if (s.do === 'mark') mark(s.name)
  else if (s.do === 'move') { const [x, y] = await center(s); await page.evaluate(([x, y]) => window.__move(x, y), [x, y]); await page.waitForTimeout(650); if (s.name) mark(s.name) }
  else if (s.do === 'click') { const [x, y] = await center(s); await page.evaluate(([x, y]) => window.__move(x, y), [x, y]); await page.waitForTimeout(650); await page.evaluate(([x, y]) => window.__click(x, y), [x, y]); if (s.name) mark(s.name); await loc(s).click(); await page.waitForTimeout(s.after ?? 300) }
  else if (s.do === 'type') { if (s.name) mark(s.name); await loc(s).pressSequentially(s.text, { delay: s.delay ?? 110 }); if (s.name) mark(s.name + 'End'); await page.waitForTimeout(s.after ?? 200) }
  else if (s.do === 'press') { if (s.name) mark(s.name); await page.keyboard.press(s.key); await page.waitForTimeout(s.after ?? 200) }
  else if (s.do === 'eval') { if (s.name) mark(s.name); await page.evaluate(s.js) }
}
mark('end')
const v = await page.video().path(); await ctx.close(); await browser.close()
renameSync(v, `${outDir}/rec-${name}.webm`)
writeFileSync(`${outDir}/rec-${name}.json`, JSON.stringify(ev, null, 1))
console.log(name, JSON.stringify(ev))
