import { useState } from 'react'
import { jobs } from './data/jobs.js'
import { Layout } from './components/Layout.jsx'
import { Header } from './components/Header.jsx'
import { JobList } from './components/JobList.jsx'

export default function App() {
  const [saved, setSaved] = useState(new Set())

  function toggle(id) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <Layout header={<Header title="DevJobs" savedCount={saved.size} />}>
      <JobList jobs={jobs} saved={saved} onToggle={toggle} />
    </Layout>
  )
}
