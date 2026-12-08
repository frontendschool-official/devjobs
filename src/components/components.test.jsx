// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { Tag } from './Tag.jsx'
import { Header } from './Header.jsx'
import { Layout } from './Layout.jsx'

afterEach(cleanup)

describe('EP 2 · components', () => {
  it('Tag renders its children', () => {
    render(<Tag>TypeScript</Tag>)
    expect(screen.getByText('TypeScript').className).toBe('tag')
  })
  it('Header shows the title and saved count from props', () => {
    render(<Header title="DevJobs" savedCount={3} />)
    expect(screen.getByRole('heading').textContent).toBe('DevJobs')
    expect(screen.getByText('3 saved')).toBeTruthy()
  })
  it('Header hides the badge when nothing is saved', () => {
    render(<Header title="DevJobs" savedCount={0} />)
    expect(screen.queryByText(/saved/)).toBeNull()
    expect(document.body.textContent).not.toContain('0')
  })
  it('Layout puts children inside <main>', () => {
    render(<Layout header={<p>top</p>}><p>inside</p></Layout>)
    expect(screen.getByText('inside').parentElement.tagName).toBe('MAIN')
  })
})
