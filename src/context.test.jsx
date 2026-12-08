// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
import { JobCard } from './components/JobCard.jsx'
afterEach(cleanup)

describe('EP 11 · context & lifted state', () => {
  it('saving a card updates the header AND the saved panel (shared state)', async () => {
    render(<App />)
    await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 })
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[1])
    expect(screen.getByText('1 saved')).toBeTruthy()
    expect(screen.getByText('Saved jobs')).toBeTruthy()
    expect(screen.getByLabelText('Unsave React Developer')).toBeTruthy()
  })
  it('useSaved outside the provider fails loudly', () => {
    const err = console.error; console.error = () => {}
    expect(() => render(<JobCard job={{ id: 1, title: 'x', company: 'y', city: 'z', salary: '', stack: [] }} />)).toThrow(/inside <SavedContext>/)
    console.error = err
  })
})
