// Simulated server calls with real latency. Job 6 ("Frontend Intern") always fails to save,
// so we can see optimistic updates roll back.
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
export const SERVER_DELAY = 800
window.__server = window.__server ?? { saves: 0, applications: 0 }

export async function saveJob(id, saved) {
  window.__server.saves++
  await wait(SERVER_DELAY)
  if (id === 6) throw new Error('Could not save Frontend Intern — try again')
  return { id, saved }
}

export async function submitApplication({ name, email, jobId }) {
  window.__server.applications++
  await wait(SERVER_DELAY)
  if (!email.includes('@')) return { ok: false, error: 'Please enter a valid email' }
  return { ok: true, message: `Applied to job #${jobId} as ${name}` }
}
