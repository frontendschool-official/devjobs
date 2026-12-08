// EP 1 — the "before React" version. Same UI, built with plain DOM + innerHTML.
import { jobs } from '../../src/data/jobs.js'

const saved = new Set()
const root = document.getElementById('root')

function render() {
  root.innerHTML = `
    <header class="topbar">
      <h1>DevJobs</h1>
      <span class="badge">${saved.size} saved</span>
    </header>
    <ul class="jobs">
      ${jobs
        .map(
          (job) => `
        <li class="card">
          <h2>${job.title}</h2>
          <p class="meta">${job.company} · ${job.city} · ${job.salary}</p>
          <input class="note" placeholder="Add a note…" />
          <button data-id="${job.id}" class="${saved.has(job.id) ? 'saved' : ''}">
            ${saved.has(job.id) ? 'Saved ✓' : 'Save'}
          </button>
        </li>`,
        )
        .join('')}
    </ul>`
}

root.addEventListener('click', (e) => {
  const id = Number(e.target.dataset.id)
  if (!id) return
  saved.has(id) ? saved.delete(id) : saved.add(id)
  render() // rebuild everything
})

render()
