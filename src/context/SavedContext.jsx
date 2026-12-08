import { createContext, use } from 'react'

// Saved jobs, shared with any component that needs them — no prop drilling.
export const SavedContext = createContext(null)

export function useSaved() {
  const ctx = use(SavedContext)
  if (!ctx) throw new Error('useSaved must be used inside <SavedContext>')
  return ctx
}
