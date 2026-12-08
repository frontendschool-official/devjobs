import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { submitApplication } from '../api/serverApi.js'

// An Action: receives the previous state and the FormData, returns the next state
async function applyAction(prev, formData) {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  if (!name) return { ok: false, error: 'Name is required' }
  return submitApplication({ name, email, jobId: Number(formData.get('jobId')) })
}

function SubmitButton() {
  const { pending } = useFormStatus() // reads the status of the parent <form>
  return <button type="submit" disabled={pending}>{pending ? 'Sending…' : 'Apply'}</button>
}

export function ApplyForm({ job }) {
  const [state, formAction, isPending] = useActionState(applyAction, null)
  return (
    <form className="apply" action={formAction}>
      <h3>Apply · {job.title}</h3>
      <input type="hidden" name="jobId" value={job.id} />
      <input name="name" placeholder="Your name" />
      <input name="email" placeholder="you@example.com" />
      <SubmitButton />
      {state?.error && <p className="err">{state.error}</p>}
      {state?.ok && <p className="ok">{state.message}</p>}
      {isPending && <span className="pending" aria-hidden>●</span>}
    </form>
  )
}
