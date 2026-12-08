// EP 3 standalone demos: batching + snapshots, and a stale closure.
import { useState } from 'react'
import { createRoot } from 'react-dom/client'

let renders = 0

function Counter() {
  const [count, setCount] = useState(0)
  const [log, setLog] = useState('—')
  renders++
  window.__renders = renders
  window.__count = count

  function plusThree() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }
  function plusThreeUpdater() {
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    setCount((c) => c + 1)
  }
  function logLater() {
    setTimeout(() => {
      setLog(`count was ${count}`)
      console.log('MARK:logged')
    }, 3000)
  }

  return (
    <div className="demo">
      <div className="big">{count}</div>
      <div className="row">
        <button id="three" onClick={plusThree}>setCount(count + 1) ×3</button>
        <button id="updater" onClick={plusThreeUpdater}>setCount(c =&gt; c + 1) ×3</button>
      </div>
      <div className="row">
        <button id="plus" onClick={() => setCount(count + 1)}>+1</button>
        <button id="later" onClick={logLater}>Log count in 3 s</button>
        <button id="reset" onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="log">Logged: <b id="log">{log}</b></p>
      <p className="renders">renders: <b id="renders">{renders}</b></p>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<Counter />)
