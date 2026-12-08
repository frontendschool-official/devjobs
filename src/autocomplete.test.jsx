// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, cleanup, waitFor, act } from '@testing-library/react'
import { Autocomplete } from './components/Autocomplete.jsx'
afterEach(() => { cleanup(); vi.useRealTimers() })

const JOBS = [
  { id: 1, title: 'Frontend Engineer', company: 'Northwind Labs', city: 'San Francisco' },
  { id: 2, title: 'React Developer', company: 'Pixelpay', city: 'London' },
  { id: 5, title: 'Junior React Dev', company: 'Freshbite', city: 'Bengaluru' },
]
function makeFetcher() {
  const calls = []
  const fetcher = vi.fn((q, { signal }) => {
    calls.push({ q, signal })
    return Promise.resolve({ query: q, jobs: JOBS.filter((j) => j.title.toLowerCase().includes(q.toLowerCase())) })
  })
  return { fetcher, calls }
}
const type = (el, text) => { for (let i = 1; i <= text.length; i++) fireEvent.change(el, { target: { value: text.slice(0, i) } }) }

describe('EP 12 · Autocomplete (machine coding)', () => {
  it('debounces: typing "react" quickly makes ONE request', async () => {
    const { fetcher } = makeFetcher()
    render(<Autocomplete fetcher={fetcher} onSelect={() => {}} delay={50} />)
    const box = screen.getByRole('combobox')
    fireEvent.focus(box); type(box, 'react')
    await screen.findByText('Developer', { exact: false })
    expect(fetcher).toHaveBeenCalledTimes(1)
    expect(fetcher.mock.calls[0][0]).toBe('react')
    expect(screen.getAllByRole('option')).toHaveLength(2)
  })

  it('arrow keys wrap around, Enter selects, aria-activedescendant follows', async () => {
    const { fetcher } = makeFetcher(); const onSelect = vi.fn()
    render(<Autocomplete fetcher={fetcher} onSelect={onSelect} delay={10} />)
    const box = screen.getByRole('combobox'); type(box, 'react')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(2))
    fireEvent.keyDown(box, { key: 'ArrowDown' }); fireEvent.keyDown(box, { key: 'ArrowDown' }); fireEvent.keyDown(box, { key: 'ArrowDown' })
    const opts = screen.getAllByRole('option')
    expect(opts[0].getAttribute('aria-selected')).toBe('true')        // wrapped back to the first
    expect(box.getAttribute('aria-activedescendant')).toBe(opts[0].id)
    fireEvent.keyDown(box, { key: 'ArrowUp' })                          // wraps to the last
    fireEvent.keyDown(box, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledWith(JOBS[2])
    expect(box.value).toBe('Junior React Dev')
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('Escape closes the list; empty input shows nothing', async () => {
    const { fetcher } = makeFetcher()
    render(<Autocomplete fetcher={fetcher} onSelect={() => {}} delay={10} />)
    const box = screen.getByRole('combobox'); type(box, 'react')
    await screen.findByRole('listbox')
    fireEvent.keyDown(box, { key: 'Escape' })
    expect(screen.queryByRole('listbox')).toBeNull()
    fireEvent.change(box, { target: { value: '' } })
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('aborts the stale request when the query changes', async () => {
    const calls = []
    const fetcher = (q, { signal }) => { calls.push({ q, signal }); return new Promise(() => {}) }
    render(<Autocomplete fetcher={fetcher} onSelect={() => {}} delay={10} />)
    const box = screen.getByRole('combobox')
    fireEvent.change(box, { target: { value: 're' } })
    await waitFor(() => expect(calls).toHaveLength(1))
    fireEvent.change(box, { target: { value: 'react' } })
    await waitFor(() => expect(calls).toHaveLength(2))
    expect(calls[0].signal.aborted).toBe(true)
    expect(calls[1].signal.aborted).toBe(false)
  })

  it('highlights the match and shows "No matches"', async () => {
    const { fetcher } = makeFetcher()
    const { container } = render(<Autocomplete fetcher={fetcher} onSelect={() => {}} delay={10} />)
    const box = screen.getByRole('combobox'); type(box, 'dev')
    await waitFor(() => expect(container.querySelectorAll('mark')).toHaveLength(2))
    expect(container.querySelector('mark').textContent).toBe('Dev')
    fireEvent.change(box, { target: { value: 'zzz' } })
    await screen.findByText('No matches')
  })
})
