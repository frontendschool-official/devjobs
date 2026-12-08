import { useState, useEffect } from 'react'

// Runs fetcher(arg, { signal }) whenever arg changes. Aborts stale requests.
export function useFetch(fetcher, arg) {
  const [state, setState] = useState({ data: null, status: 'loading' })
  useEffect(() => {
    const controller = new AbortController()
    setState((s) => ({ ...s, status: 'loading' }))
    fetcher(arg, { signal: controller.signal })
      .then((data) => setState({ data, status: 'ready' }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ data: null, status: 'error' }) })
    return () => controller.abort()
  }, [fetcher, arg])
  return state
}
