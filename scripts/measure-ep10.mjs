// EP 10: waterfall vs parallel load time; crash without vs with an error boundary
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const d of ['waterfall', 'parallel']) {
  const ms = []
  for (let i = 0; i < 3; i++) {
    const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep10/?demo=${d}`)
    await p.waitForFunction(() => window.__doneMs, null, { timeout: 5000 }); ms.push(await p.evaluate(() => window.__doneMs)); await p.close()
  }
  out[d] = { runs: ms, median: ms.sort((a, b) => a - b)[1] }
}
for (const bd of ['', '&boundary=1']) {
  const p = await b.newPage(); p.on('pageerror', () => {}); await p.goto(`http://localhost:4173/demos/ep10/?demo=crash${bd}`); await p.waitForTimeout(500)
  out[bd ? 'crashWithBoundary' : 'crashNoBoundary'] = { elementsOnPage: await p.evaluate(() => document.querySelectorAll('#root *').length), text: (await p.textContent('#root')).slice(0, 60) }
  await p.close()
}
await b.close(); console.log(JSON.stringify(out))
