// EP 5: renders while typing (controlled vs uncontrolled) + submit without preventDefault
import { chromium } from 'playwright'
const b = await chromium.launch(); const p = await b.newPage(); const out = {}
await p.goto('http://localhost:4173/demos/ep05/?np'); await p.waitForSelector('#c')
const r0 = await p.evaluate(() => ({ ...window.__r }))
await p.locator('#c').pressSequentially('Senior React', { delay: 30 })
await p.locator('#u').pressSequentially('Senior React', { delay: 30 })
const r1 = await p.evaluate(() => ({ ...window.__r }))
out.typed = 'Senior React'.length
out.controlledRenders = r1.controlled - r0.controlled
out.uncontrolledRenders = r1.uncontrolled - r0.uncontrolled
await p.evaluate(() => (window.__alive = true))
const nav = p.waitForEvent('framenavigated', { timeout: 3000 }).then((f) => f.url()).catch(() => null)
await p.locator('#npi').fill('test'); await p.locator('#npi').press('Enter')
out.noPreventDefaultNavigatedTo = await nav
await p.waitForLoadState('load')
out.pageStateLost = (await p.evaluate(() => window.__alive)) !== true
await b.close(); console.log(JSON.stringify(out))
