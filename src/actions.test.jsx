// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, waitFor, act } from '@testing-library/react'
import App from './App.jsx'
afterEach(cleanup)
const loaded = async () => { render(<App />); await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 }) }

describe('EP 9 · Actions & optimistic UI', () => {
  it('Save shows instantly, then persists after the server confirms', async () => {
    await loaded()
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[0])
    expect(screen.getByText('1 saved')).toBeTruthy() // optimistic, before the server answers
    await waitFor(() => expect(localStorage.getItem('devjobs:saved')).toBe('[1]'), { timeout: 3000 })
  })
  it('a failed save rolls back and shows an error', async () => {
    await loaded()
    const card = screen.getByText('Frontend Intern').closest('li')
    fireEvent.click(card.querySelector('button.x + h2') ? card.querySelector('button:not(.x)') : card.querySelectorAll('button')[1])
    expect(screen.getByText('1 saved')).toBeTruthy()
    await act(() => new Promise((r) => setTimeout(r, 1200)))
    expect(screen.getByRole('alert').textContent).toContain('Could not save')
    expect(screen.queryByText('1 saved')).toBeNull()
  })
  it('the apply action returns validation errors as state', async () => {
    await loaded()
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Asha' } })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), { target: { value: 'asha' } })
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    expect(await screen.findByText('Please enter a valid email', {}, { timeout: 3000 })).toBeTruthy()
  })
})
