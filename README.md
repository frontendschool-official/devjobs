# DevJobs — React 19 Crash Course (frontendschool.in)

A job board for frontend roles in India, built across the 12 lessons of the **React 19 Crash Course**.
Every lesson has its own branches: `ep-NN-start` (where the lesson begins) and `ep-NN-end` (finished code).
Company names in the data are fictional.

Stack: React 19.3 · Vite 8.4 · Vitest 5.1 · Testing Library 16 · oxlint

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # vitest
npm run build
```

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
