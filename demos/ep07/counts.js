export const counts = { cards: 0, sorts: 0, sortMs: 0 }
export function trackCard() { counts.cards++ }
export const big = Array.from({ length: 50000 }, (_, i) => ({ id: i, pay: (i * 7919) % 100000 }))
export function sortBig(list) {
  const t = performance.now()
  const out = [...list].sort((a, b) => b.pay - a.pay)
  counts.sorts++; counts.sortMs += performance.now() - t
  return out
}
