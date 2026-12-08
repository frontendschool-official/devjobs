// EP 10 end-to-end check in real Chromium: use() + Suspense resolves; job 6 hits the error boundary
import { chromium } from 'playwright'
const b = await chromium.launch(); const p = await b.newPage()
await p.goto('http://localhost:4173/'); await p.waitForSelector('.card h2')
await p.getByRole('heading', { name: 'UI Engineer' }).click(); const t0 = Date.now()
await p.waitForSelector('.details:not(.skeleton)', { timeout: 5000 }); console.log('details after', Date.now() - t0, 'ms:', (await p.textContent('.details')).slice(0, 80))
await p.getByRole('heading', { name: 'Frontend Intern' }).click(); await p.waitForSelector('.details.error', { timeout: 5000 })
console.log('error:', await p.textContent('.details.error'), '| cards still:', await p.locator('.card').count())
await b.close()
