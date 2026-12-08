// EP 9: click → "Saved ✓" time (with / without useOptimistic), rollback, and double-submit protection
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const o of [0, 1]) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep09/?optimistic=${o}`); await p.waitForSelector('#save')
  await p.evaluate(() => new MutationObserver(() => { if (document.querySelector('#save').textContent.includes('Saved')) window.__savedAt ??= performance.now() })
    .observe(document.body, { subtree: true, childList: true, characterData: true }))
  await p.click('#save'); await p.waitForFunction(() => window.__savedAt); await p.waitForTimeout(1000)
  out[o ? 'optimisticMs' : 'waitMs'] = Math.round(await p.evaluate(() => window.__savedAt - window.__clickAt))
  await p.close()
}
const p = await b.newPage(); await p.goto('http://localhost:4173/'); await p.waitForSelector('.card')
const intern = p.locator('.card', { hasText: 'Frontend Intern' })
await intern.locator('button:not(.x)').click(); out.internRightAfterClick = await intern.locator('button:not(.x)').textContent()
await p.waitForSelector('.toast'); await p.waitForTimeout(100)
out.internAfterServer = await intern.locator('button:not(.x)').textContent(); out.toast = await p.textContent('.toast')
await p.fill('input[name=name]', 'Asha'); await p.fill('input[name=email]', 'asha@example.com')
const btn = p.locator('.apply button'); await btn.click(); await btn.click({ force: true }).catch(() => {}); await btn.click({ force: true }).catch(() => {})
await p.waitForSelector('.apply .ok'); out.applicationsSent = await p.evaluate(() => window.__server.applications); out.applyMessage = await p.textContent('.apply .ok')
await b.close(); console.log(JSON.stringify(out))
