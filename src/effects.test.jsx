// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
afterEach(cleanup)

describe('EP 6 · effects', () => {
  it('shows a loading state, then the jobs', async () => {
    render(<App />)
    expect(screen.getByText('Loading jobs…')).toBeTruthy()
    expect(await screen.findByText('Frontend Engineer', {}, { timeout: 3000 })).toBeTruthy()
  })
  it('keeps the tab title in sync with saved jobs', async () => {
    render(<App />)
    await screen.findByText('Frontend Engineer', {}, { timeout: 3000 })
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[0])
    expect(document.title).toBe('(1) DevJobs')
  })
})

describe('EP 7 · refs', () => {
  it('pressing / focuses the search box', async () => {
    render(<App />)
    await screen.findByText('Frontend Engineer', {}, { timeout: 3000 })
    fireEvent.keyDown(window, { key: '/' })
    expect(document.activeElement).toBe(screen.getByPlaceholderText(/Search/))
  })
})
