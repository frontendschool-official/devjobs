// Records the EP 1 browser demos (real Chromium) with a visible cursor.
// Output: scripts/out/rec-<name>.webm + rec-<name>.json (event timestamps, seconds)
import { chromium } from 'playwright'
import { renameSync, writeFileSync } from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:4173'
const pages = { vanilla: `${base}/demos/ep01-vanilla/`, react: `${base}/` }
const cursorCss = `
  #__cursor{position:fixed;left:0;top:0;width:22px;height:22px;z-index:99999;pointer-events:none;
    transition:transform .55s cubic-bezier(.3,.7,.2,1);}
  #__ring{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;
    border:3px solid rgba(79,70,229,.8);z-index:99998;pointer-events:none;opacity:0;}
  #__ring.on{animation:ring .5s ease-out}
  @keyframes ring{from{opacity:1;transform:scale(.3)}to{opacity:0;transform:scale(1.4)}}`

const browser = await chromium.launch()
for (const [name, url] of Object.entries(pages)) {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1,
    recordVideo: { dir: 'scripts/out/rec-tmp', size: { width: 1280, height: 720 } },
  })
  const page = await ctx.newPage()
  const t0 = Date.now()
  const ev = {}
  const mark = (k) => (ev[k] = (Date.now() - t0) / 1000)
  await page.goto(url)
  await page.waitForSelector('.card')
  await page.addStyleTag({ content: cursorCss })
  await page.evaluate(() => {
    const c = document.createElement('div'); c.id = '__cursor'
    c.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l7 19 2.5-7.5L20 11z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg>'
    document.body.appendChild(c)
    const r = document.createElement('div'); r.id = '__ring'; document.body.appendChild(r)
    window.__move = (x, y) => (c.style.transform = `translate(${x}px,${y}px)`)
    window.__click = (x, y) => { r.style.left = x + 'px'; r.style.top = y + 'px'; r.classList.remove('on'); void r.offsetWidth; r.classList.add('on') }
    window.__move(640, 600)
  })
  const center = async (loc) => { const b = await loc.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
  await page.waitForTimeout(1200)
  const note = page.locator('.note').nth(0)
  const [nx, ny] = await center(note)
  mark('moveNote'); await page.evaluate(([x, y]) => window.__move(x - 60, y), [nx, ny]); await page.waitForTimeout(700)
  await page.evaluate(([x, y]) => window.__click(x - 60, y), [nx, ny]); await note.click(); await page.waitForTimeout(300)
  mark('typeStart'); await note.pressSequentially('Apply by Friday', { delay: 110 }); mark('typeEnd')
  await page.waitForTimeout(900)
  const btn = page.locator('.card button').nth(2)
  const [bx, by] = await center(btn)
  mark('moveSave'); await page.evaluate(([x, y]) => window.__move(x, y), [bx, by]); await page.waitForTimeout(800)
  await page.evaluate(([x, y]) => window.__click(x, y), [bx, by]); mark('click'); await btn.click()
  await page.waitForTimeout(3500); mark('end')
  const vpath = await page.video().path()
  await ctx.close()
  renameSync(vpath, `scripts/out/rec-${name}.webm`)
  writeFileSync(`scripts/out/rec-${name}.json`, JSON.stringify(ev, null, 2))
  console.log(name, ev)
}
await browser.close()
