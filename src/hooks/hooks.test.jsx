// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react'
import App from '../App.jsx'
import { fetchCalls } from '../test-setup.js'
afterEach(cleanup)

describe('EP 8 · custom hooks', () => {
  it('useDebounce: typing 15 characters fast sends one search request', async () => {
    render(<App />)
    await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 })
    const before = fetchCalls.length
    const input = screen.getByPlaceholderText(/Search/)
    let text = ''
    for (const ch of 'react developer') { text += ch; fireEvent.change(input, { target: { value: text } }) }
    await waitFor(() => expect(fetchCalls.length).toBe(before + 1), { timeout: 3000 })
    expect(fetchCalls.at(-1)).toContain('q=react%20developer')
  })
  it('useLocalStorage: saved jobs survive a remount', async () => {
    const { unmount } = render(<App />)
    await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 })
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[0])
    await waitFor(() => expect(localStorage.getItem('devjobs:saved')).toBe('[1]'), { timeout: 3000 })
    unmount()
    render(<App />)
    await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 })
    expect(screen.getByText('1 saved')).toBeTruthy()
  })
})
