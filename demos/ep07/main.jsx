import { createRoot } from 'react-dom/client'
import { counts } from './counts.js'
import { Board } from './BoardPlain.jsx'
import { Board as Compiled } from './BoardPlain.compiled.jsx'
import { MemoOnly, Manual } from './BoardManual.jsx'
const v = new URLSearchParams(location.search).get('v') ?? 'plain'
window.__counts = counts
const C = { plain: Board, memo: MemoOnly, manual: Manual, compiler: Compiled }[v]
createRoot(document.getElementById('root')).render(<C />)
