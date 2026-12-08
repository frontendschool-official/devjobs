import { useState } from 'react'

const empty = { title: '', company: '', city: '', salary: '' }

export function validate(form) {
  const errors = {}
  if (form.title.trim().length < 3) errors.title = 'Title needs at least 3 characters'
  if (!form.company.trim()) errors.company = 'Company is required'
  if (!form.city.trim()) errors.city = 'City is required'
  return errors
}

export function PostJobForm({ onAdd }) {
  const [form, setForm] = useState(empty)
  const [submitted, setSubmitted] = useState(false)
  const errors = validate(form) // derived — never stored

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the browser's full-page reload
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return
    onAdd({ ...form, salary: form.salary || 'Not listed', stack: ['React'] })
    setForm(empty)
    setSubmitted(false)
  }

  const show = (name) => submitted && errors[name] && <span className="err">{errors[name]}</span>

  return (
    <form className="post" onSubmit={handleSubmit} noValidate>
      <h3>Post a job</h3>
      {['title', 'company', 'city', 'salary'].map((name) => (
        <label key={name}>
          {name[0].toUpperCase() + name.slice(1)}
          <input name={name} value={form[name]} onChange={handleChange} />
          {show(name)}
        </label>
      ))}
      <button type="submit">Post job</button>
    </form>
  )
}
