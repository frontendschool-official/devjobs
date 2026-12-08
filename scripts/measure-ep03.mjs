// EP 3 measurements in real Chromium (production build)
import { chromium } from 'playwright'
const b = await chromium.launch(); const p = await b.newPage()
await p.goto('http://localhost:4173/demos/ep03/'); await p.waitForSelector('#three')
const st = async () => p.evaluate(() => ({ count: window.__count, renders: window.__renders }))
const out = {}
const s0 = await st(); await p.click('#three'); await p.waitForTimeout(100); const s1 = await st()
out.batch = { count: s1.count, renders: s1.renders - s0.renders }
await p.click('#reset'); await p.waitForTimeout(50)
const s2 = await st(); await p.click('#updater'); await p.waitForTimeout(100); const s3 = await st()
out.updater = { count: s3.count, renders: s3.renders - s2.renders }
await p.click('#reset'); await p.click('#plus'); await p.click('#later'); await p.click('#plus'); await p.click('#plus')
await p.waitForTimeout(3300)
out.stale = { logged: await p.textContent('#log'), current: (await st()).count }
await b.close(); console.log(JSON.stringify(out))
