// EP 4: key={index} vs key={job.id} after dismissing the first row (real Chromium, production build)
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const mode of ['index', 'id']) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep04/?keys=${mode}`); await p.waitForSelector('.card')
  await p.locator('.note').nth(1).fill('Call recruiter')
  out.zero = await p.textContent('.zero')
  await p.evaluate(() => {
    window.__m = { removedEls: 0, addedEls: 0, textChanges: 0 }
    new MutationObserver((l) => { for (const r of l) {
      r.removedNodes.forEach((n) => n.nodeType === 1 && window.__m.removedEls++)
      r.addedNodes.forEach((n) => n.nodeType === 1 && window.__m.addedEls++)
      if (r.type === 'characterData') window.__m.textChanges++ } })
      .observe(document.querySelector('.jobs'), { subtree: true, childList: true, characterData: true })
  })
  await p.locator('.dismiss').nth(0).click(); await p.waitForTimeout(150)
  const rows = await p.$$eval('.card', (cs) => cs.map((c) => ({ title: c.querySelector('h2').textContent, note: c.querySelector('.note').value })))
  out[mode] = { ...(await p.evaluate(() => window.__m)), rows }
  await p.close()
}
await b.close(); console.log(JSON.stringify(out, null, 1))
