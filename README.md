# DevJobs — React 19 Crash Course (frontendschool.in)

A job board for frontend developers, built across the 12 lessons of the **React 19 Crash Course**.
Every lesson has its own branches: `ep-NN-start` (where the lesson begins) and `ep-NN-end` (finished code).
Company names in the data are fictional.

Stack: React 19.3 · Vite 8.4 · Vitest 5.1 · Testing Library 16 · oxlint

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # vitest
npm run build
```

## All 12 lessons

Every number in the videos was measured on this repo (Chromium 158, production build). To reproduce one:
`npm run build && npx vite preview --port 4173`, then `node scripts/measure-epNN.mjs`.
Demos are served at `http://localhost:4173/demos/epNN/`.

| # | Lesson | Branches | Demo / script | Measured in the video |
|---|---|---|---|---|
| 01 | What React is & why it exists | `ep-01-start` → `ep-01-end` | `demos/ep01-vanilla` · `measure-ep01` | innerHTML recreated 34/34 elements; React 0 (2 updated) |
| 02 | JSX & components | `ep-02-start` → `ep-02-end` | — | JSX compiles to `jsx()` calls; 1 → 6 components = +0.13 kB gzip |
| 03 | State with useState | `ep-03-start` → `ep-03-end` | `demos/ep03` · `measure-ep03` | `setCount(count + 1)` ×3 = 1; updater form = 3; stale closure logged 1 |
| 04 | Lists & keys | `ep-04-start` → `ep-04-end` | `demos/ep04` · `measure-ep04` | `key={index}` moved a note to the wrong job (6 text nodes rewritten vs 0) |
| 05 | Events & forms | `ep-05-start` → `ep-05-end` | `demos/ep05` · `measure-ep05` | controlled: 12 renders for 12 keys; uncontrolled: 0 |
| 06 | useEffect done right | `ep-06-start` → `ep-06-end` | `demos/ep06` · `measure-ep06` | derived state in an effect: 10 renders vs 5; fetch race showed “r” |
| 07 | useRef, memo & the React Compiler | `ep-07-start` → `ep-07-end` | `demos/ep07` · `measure-ep07` | 36 card renders → 0 with memo or the Compiler |
| 08 | Custom hooks | `ep-08-start` → `ep-08-end` | `demos/ep08` · `measure-ep08` | 15 requests → 1 with `useDebounce` |
| 09 | Actions & useOptimistic | `ep-09-start` → `ep-09-end` | `demos/ep09` · `measure-ep09` | save feedback 802 ms → 4 ms; failed save rolls back |
| 10 | use(), Suspense & error boundaries | `ep-10-start` → `ep-10-end` | `demos/ep10` · `measure-ep10`, `e2e-ep10` | waterfall 1,254 ms → parallel 601 ms; crash: 0 vs 8 elements left |
| 11 | Context & lifting state | `ep-11-start` → `ep-11-end` | `demos/ep11` · `measure-ep11` | theme click: 8 re-renders (one context) → 1 (split) |
| 12 | Interview-ready: machine coding | `ep-12-start` → `ep-12-end` | `demos/ep12` · `measure-ep12` | naive autocomplete: 5 requests, shows “r”; debounce + abort: 1, correct |

`main` = `ep-12-end`: the finished app, with 31 passing tests (`npm test`).

### Lesson 12 · Autocomplete (machine-coding round)
`src/components/Autocomplete.jsx`: debounced search (`useDebounce`), stale requests aborted (`useFetch` cleanup),
↑ ↓ / Enter / Escape, combobox ARIA (`aria-activedescendant`), match highlighting. Tests: `src/autocomplete.test.jsx`.

## Lesson 01 · What React is & why it exists

| Branch | What's in it |
|---|---|
| `ep-01-start` | Fresh `npm create vite@latest -- --template react` |
| `ep-01-end` | DevJobs v1 (`src/`) + the same UI in plain JS (`demos/ep01-vanilla/`) |

Measured numbers shown in the video (Chromium 158, production build, `node scripts/measure-ep01.mjs http://localhost:4173` after `npm run build && npx vite preview`):

| After clicking “Save” on job 3 | Vanilla JS (innerHTML) | React |
|---|---|---|
| Elements on the page | 34 | 34 |
| Elements recreated | **34** | **0** |
| Existing elements changed | — | **2** |
| Typed note survives | ✗ | ✓ |

- Dev server start: median 155 ms over 5 runs (first cold start 233 ms).
- Production JS: 219.20 kB, 68.58 kB gzip.
- Tests: 3 passing (`src/App.test.jsx`).
- `scripts/record-ep01.mjs` records the browser demos used in the video.
