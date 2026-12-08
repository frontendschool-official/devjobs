// EP 8: real network requests while typing "react developer" (15 chars, 90 ms apart), and persistence across reload
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const d of [0, 300]) {
  const p = await b.newPage(); const reqs = []
  p.on('request', (r) => r.url().includes('/api/jobs.json') && reqs.push(r.url()))
  await p.goto(`http://localhost:4173/demos/ep08/?debounce=${d}`); await p.waitForTimeout(800)
  const before = reqs.length
  await p.locator('#q').pressSequentially('react developer', { delay: 90 }); await p.waitForTimeout(1200)
  out['debounce' + d] = { requests: reqs.length - before, last: decodeURIComponent(reqs.at(-1).split('q=')[1]) }
  await p.close()
}
const p = await b.newPage(); await p.goto('http://localhost:4173/'); await p.waitForSelector('.card button')
await p.locator('.card button').nth(1).click(); await p.locator('.card button').nth(3).click()
await p.reload(); await p.waitForSelector('.card button')
out.afterReload = { badge: await p.textContent('.badge'), title: await p.title(), storage: await p.evaluate(() => localStorage.getItem('devjobs:saved')) }
await b.close(); console.log(JSON.stringify(out))
