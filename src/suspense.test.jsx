// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'
afterEach(cleanup)

describe('EP 10 · Suspense + error boundary (unit)', () => {
  it('clicking a job title shows the Suspense skeleton', async () => {
    render(<App />)
    await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 })
    fireEvent.click(screen.getByRole('heading', { name: 'UI Engineer' }))
    expect(document.querySelector('.details.skeleton')).toBeTruthy()
  })
  it('ErrorBoundary shows the fallback and keeps siblings rendered', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    function Boom() { throw new Error('details failed') }
    render(<div><p>sibling</p><ErrorBoundary fallback={(e) => <p role="alert">{e.message}</p>}><Boom /></ErrorBoundary></div>)
    expect(screen.getByRole('alert').textContent).toBe('details failed')
    expect(screen.getByText('sibling')).toBeTruthy()
  })
})
