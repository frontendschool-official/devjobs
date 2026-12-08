// EP 6 measurements: derived-state effect renders, fetch race condition, StrictMode double setup (dev vs prod)
import { chromium } from 'playwright'
const b = await chromium.launch(); const out = {}
for (const v of ['', '&fixed']) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep06/?demo=derived${v}`); await p.waitForSelector('#d')
  const r0 = await p.evaluate(() => window.__r); await p.locator('#d').pressSequentially('react', { delay: 120 }); await p.waitForTimeout(200)
  out['derived' + (v ? 'Fixed' : 'Effect')] = (await p.evaluate(() => window.__r)) - r0; await p.close()
}
for (const v of ['', '&fixed']) {
  const p = await b.newPage(); await p.goto(`http://localhost:4173/demos/ep06/?demo=race${v}`); await p.waitForSelector('#q')
  await p.locator('#q').pressSequentially('react', { delay: 150 }); await p.waitForTimeout(2000)
  out['race' + (v ? 'Fixed' : 'NoCleanup')] = { input: await p.inputValue('#q'), showing: await p.textContent('#for'), arrivalOrder: await p.evaluate(() => window.__log) }
  await p.close()
}
for (const [k, url] of [['dev', 'http://localhost:5173'], ['prod', 'http://localhost:4173']]) {
  const p = await b.newPage(); await p.goto(`${url}/demos/ep06/?demo=strict`); await p.waitForTimeout(800)
  out['strict_' + k] = await p.evaluate(() => window.__log.join(' → ')); await p.close()
}
await b.close(); console.log(JSON.stringify(out, null, 1))
