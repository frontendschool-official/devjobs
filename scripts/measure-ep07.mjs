// EP 7: card renders + expensive sort while typing 6 characters into an unrelated input
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const v of ['plain', 'memo', 'manual', 'compiler']) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep07/?v=${v}`); await p.waitForSelector('#note')
  const c0 = await p.evaluate(() => ({ ...window.__counts }))
  await p.locator('#note').pressSequentially('remote', { delay: 80 }); await p.waitForTimeout(200)
  const c1 = await p.evaluate(() => ({ ...window.__counts }))
  out[v] = { cardRenders: c1.cards - c0.cards, sorts: c1.sorts - c0.sorts, sortMs: Math.round((c1.sortMs - c0.sortMs) * 10) / 10 }
  await p.close()
}
await b.close(); console.log(JSON.stringify(out))
