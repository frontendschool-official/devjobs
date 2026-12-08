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

// Job details + company profile: two independent requests (600 ms each).
// Job 6's details always fail, so we can see error boundaries work.
const details = {
  1: 'Own the design system and ship features across our checkout flow.',
  2: 'Build trading dashboards with React, Redux Toolkit and WebSockets.',
  3: 'Turn Figma into accessible, pixel-perfect components.',
  4: 'Lead the migration of our booking app to Next.js and React 19.',
  5: 'Ship features on our ordering app alongside two senior mentors.',
}
export async function fetchJobDetails(id) {
  await wait(600)
  if (!details[id]) throw new Error(`Couldn't load details for job #${id}`)
  return { id, description: details[id], remote: id === 6 || id === 4 }
}
export async function fetchCompany(name) {
  await wait(600)
  return { name, employees: 40 + name.length * 37, rating: (3.8 + (name.length % 10) / 10).toFixed(1) }
}
