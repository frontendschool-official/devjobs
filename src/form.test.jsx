// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from './App.jsx'
const renderLoaded = async () => { render(<App />); await screen.findAllByText('Frontend Engineer', {}, { timeout: 3000 }) }
import { validate } from './components/PostJobForm.jsx'
afterEach(cleanup)

describe('EP 5 · Post a job form', () => {
  it('validate() reports missing fields', () => {
    expect(Object.keys(validate({ title: 'UX', company: '', city: '', salary: '' }))).toEqual(['title', 'company', 'city'])
  })
  it('shows errors only after submit', async () => {
    await renderLoaded()
    expect(screen.queryByText('Company is required')).toBeNull()
    fireEvent.click(screen.getByText('Post job'))
    expect(screen.getByText('Company is required')).toBeTruthy()
  })
  it('a valid submit adds the job to the top of the list', async () => {
    await renderLoaded()
    fireEvent.change(screen.getByLabelText('Title'), { target: { value: 'React Native Dev' } })
    fireEvent.change(screen.getByLabelText('Company'), { target: { value: 'Lumen' } })
    fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Lisbon' } })
    fireEvent.click(screen.getByText('Post job'))
    expect(screen.getAllByRole('heading', { level: 2 })[0].textContent).toBe('React Native Dev')
    expect(screen.getByText('Showing 7 of 7 jobs')).toBeTruthy()
  })
})
