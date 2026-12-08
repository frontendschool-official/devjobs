// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
const renderLoaded = async () => { render(<App />); await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 }) }

afterEach(cleanup)

describe('EP 1 · DevJobs', () => {
  it('renders all 6 jobs', async () => {
    await renderLoaded()
    expect(screen.getAllByRole('listitem')).toHaveLength(6)
  })

  it('saving a job updates the badge', async () => {
    await renderLoaded()
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[2])
    expect(screen.getByText('1 saved')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Saved ✓' })).toBeTruthy()
  })

  it('keeps a typed note when another job is saved', async () => {
    await renderLoaded()
    const note = screen.getAllByPlaceholderText('Add a note…')[0]
    fireEvent.change(note, { target: { value: 'Apply by Friday' } })
    fireEvent.click(screen.getAllByRole('button', { name: 'Save' })[2])
    expect(screen.getAllByPlaceholderText('Add a note…')[0].value).toBe('Apply by Friday')
  })
})
