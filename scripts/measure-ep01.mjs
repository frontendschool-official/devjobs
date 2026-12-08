// Measures EP 1's on-screen numbers in real Chromium.
// Scenario: type a note on card 1, then click "Save" on card 3.
// Count DOM changes during the click and check the note survived.
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:5173'
const pages = { vanilla: `${base}/demos/ep01-vanilla/`, react: `${base}/` }
const browser = await chromium.launch()
const out = {}

for (const [name, url] of Object.entries(pages)) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  await page.goto(url)
  await page.waitForSelector('.card')
  await page.locator('.note').nth(0).fill('Apply by Friday')
  await page.locator('.note').nth(0).focus()
  const totalNodes = await page.evaluate(() => document.querySelectorAll('#root *').length)
  await page.evaluate(() => {
    window.__m = { records: 0, added: 0, removed: 0, text: 0, attrs: 0 }
    new MutationObserver((list) => {
      for (const r of list) {
        window.__m.records++
        window.__m.added += r.addedNodes.length
        window.__m.removed += r.removedNodes.length
        if (r.type === 'characterData') window.__m.text++
        if (r.type === 'attributes') window.__m.attrs++
      }
    }).observe(document.getElementById('root'), { subtree: true, childList: true, characterData: true, attributes: true })
  })
  await page.evaluate(() => {
    window.__snap = new Map()
    for (const el of document.querySelectorAll('#root *')) {
      el.__seen = true
      window.__snap.set(el, [...el.attributes].map((a) => a.name + '=' + a.value).join('|') + '#' + [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(''))
    }
  })
  await page.locator('.card button').nth(2).click()
  await page.waitForTimeout(200)
  const m = await page.evaluate(() => window.__m)
  const identity = await page.evaluate(() => {
    const els = [...document.querySelectorAll('#root *')]
    const recreated = els.filter((el) => !el.__seen).length
    let netChanged = 0
    for (const el of els) {
      if (!el.__seen) continue
      const now = [...el.attributes].map((a) => a.name + '=' + a.value).join('|') + '#' + [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join('')
      if (now !== window.__snap.get(el)) netChanged++
    }
    return { recreated, netChanged }
  })
  const note = await page.locator('.note').nth(0).inputValue()
  const badge = await page.locator('.badge').innerText()
  await page.screenshot({ path: `scripts/out/ep01-${name}.png` })
  out[name] = { totalNodes, ...identity, ...m, noteAfter: note, badge }
  await page.close()
}
await browser.close()
console.log(JSON.stringify(out, null, 2))
