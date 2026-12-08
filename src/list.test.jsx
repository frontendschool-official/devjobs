// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
afterEach(cleanup)

describe('EP 4 · lists & conditionals', () => {
  it('dismissing a job keeps notes on the right card', () => {
    render(<App />)
    fireEvent.change(screen.getAllByPlaceholderText('Add a note…')[1], { target: { value: 'Call recruiter' } })
    fireEvent.click(screen.getByLabelText('Dismiss Frontend Engineer'))
    const card = screen.getByText('React Developer').closest('li')
    expect(card.querySelector('.note').value).toBe('Call recruiter')
  })
  it('shows an empty state when nothing matches', () => {
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText(/Search/), { target: { value: 'zzz' } })
    expect(screen.getByText('No jobs match your search.')).toBeTruthy()
  })
})
