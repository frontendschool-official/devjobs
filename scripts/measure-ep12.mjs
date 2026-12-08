// Types "react" at 80 ms per key in both modes; counts requests, which query's results were rendered, and what is on screen at the end.
import { chromium } from 'playwright'
import { writeFileSync, mkdirSync } from 'node:fs'
const b = await chromium.launch(); const out = {}
for (const mode of ['naive', 'good']) {
  const p = await b.newPage()
  await p.goto(`http://localhost:4173/demos/ep12/?mode=${mode}`)
  await p.locator('.ac-input').click()
  await p.locator('.ac-input').pressSequentially('react', { delay: 110 })
  await p.waitForTimeout(1500)
  const m = await p.evaluate(() => window.__m)
  const shown = await p.evaluate(() => [...document.querySelectorAll('.ac-list li')].map((l) => l.textContent))
  out[mode] = { requests: m.requests, renderedFor: m.renders, finalShown: shown }
  await p.close()
}
await b.close(); mkdirSync('scripts/out', { recursive: true })
writeFileSync('scripts/out/ep12-results.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1))
