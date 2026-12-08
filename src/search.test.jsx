// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react'
import App from './App.jsx'
const renderLoaded = async () => { render(<App />); await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 }) }
afterEach(cleanup)

describe('EP 3 · search + saved only', () => {
  it('filters by city as you type', async () => {
    await renderLoaded()
    fireEvent.change(screen.getByPlaceholderText(/Search/), { target: { value: 'berlin' } })
    await waitFor(() => expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(['UI Engineer']), { timeout: 3000 })
    expect(screen.getByText('Showing 1 of 1 jobs')).toBeTruthy()
  })
  it('saved only shows saved jobs', async () => {
    await renderLoaded()
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[3])
    fireEvent.click(screen.getByLabelText(/Saved only/))
    expect(screen.getByText('Showing 1 of 6 jobs')).toBeTruthy()
  })
})
