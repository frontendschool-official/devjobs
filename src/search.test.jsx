// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
afterEach(cleanup)

describe('EP 3 · search + saved only', () => {
  it('filters by city as you type', () => {
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText(/Search/), { target: { value: 'berlin' } })
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(['UI Engineer'])
    expect(screen.getByText('Showing 1 of 6 jobs')).toBeTruthy()
  })
  it('saved only shows saved jobs', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[3])
    fireEvent.click(screen.getByLabelText(/Saved only/))
    expect(screen.getByText('Showing 1 of 6 jobs')).toBeTruthy()
  })
})
