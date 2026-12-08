// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
const renderLoaded = async () => { render(<App />); await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 }) }
afterEach(cleanup)

describe('EP 4 · lists & conditionals', () => {
  it('dismissing a job keeps notes on the right card', async () => {
    await renderLoaded()
    fireEvent.change(screen.getAllByPlaceholderText('Add a note…')[1], { target: { value: 'Call recruiter' } })
    fireEvent.click(screen.getByLabelText('Dismiss Frontend Engineer'))
    const card = screen.getByText('React Developer').closest('li')
    expect(card.querySelector('.note').value).toBe('Call recruiter')
  })
  it('shows an empty state when nothing matches', async () => {
    await renderLoaded()
    fireEvent.change(screen.getByPlaceholderText(/Search/), { target: { value: 'zzz' } })
    expect(await screen.findByText('No jobs match your search.', {}, { timeout: 3000 })).toBeTruthy()
  })
})
