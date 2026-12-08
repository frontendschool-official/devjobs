// EP 11: renders caused by toggling the theme, with one big context vs split contexts
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const m of ['single', 'split']) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep11/?mode=${m}`); await p.waitForSelector('#theme')
  const r0 = await p.evaluate(() => ({ ...window.__r })); await p.click('#theme'); await p.waitForTimeout(150)
  const r1 = await p.evaluate(() => ({ ...window.__r }))
  out[m] = { cards: r1.cards - r0.cards, header: r1.header - r0.header, toggle: r1.toggle - r0.toggle }
  out[m].total = out[m].cards + out[m].header + out[m].toggle
  await p.close()
}
await b.close(); console.log(JSON.stringify(out))
