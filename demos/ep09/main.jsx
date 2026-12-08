// EP 9 demo: one Save button, with and without useOptimistic (?optimistic=0|1)
import { useState, useOptimistic, startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import { saveJob } from '../../src/api/serverApi.js'

const optimistic = new URLSearchParams(location.search).get('optimistic') === '1'

function SaveDemo() {
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [shown, setShown] = useOptimistic(saved)
  async function click() {
    window.__clickAt = performance.now()
    if (optimistic) {
      startTransition(async () => { setShown(true); await saveJob(1, true); setSaved(true) })
    } else {
      setBusy(true); await saveJob(1, true); setSaved(true); setBusy(false)
    }
  }
  const isSaved = optimistic ? shown : saved
  return (
    <div className="demo">
      <h2>{optimistic ? 'useOptimistic' : 'Wait for the server'}</h2>
      <p className="meta">Server delay: 800 ms</p>
      <button id="save" className={isSaved ? 'saved' : ''} onClick={click} style={{ fontSize: 22, padding: '14px 40px' }}>
        {isSaved ? 'Saved ✓' : busy ? 'Saving…' : 'Save'}
      </button>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<SaveDemo />)
