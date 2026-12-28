import { useState } from 'react'
import { me } from '../data.js'
import { Section } from './Sections.jsx'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function send(e) {
    e.preventDefault()
    if (Object.values(form).some((v) => !v.trim())) return setStatus('Please fill in all fields.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setStatus('Please enter a valid email address.')
    setSending(true)
    setStatus('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: me.formKey, ...form }),
      })
      const data = await res.json()
      if (!data.success) throw new Error()
      setStatus('Message sent. Thank you!')
      setForm(empty)
    } catch {
      setStatus('Message not sent. Please email me directly.')
    }
    setSending(false)
  }

  const field = (key, label) => {
    const Tag = key === 'message' ? 'textarea' : 'input'
    return (
      <label className="block">{label}
        <Tag className="field" rows={key === 'message' ? 5 : undefined} type={key === 'email' ? 'email' : undefined}
          value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      </label>
    )
  }

  return (
    <Section id="contact" title="Contact me">
      <div className="grid gap-8 md:grid-cols-2">
        {/* <ul className="space-y-3 break-all">
          <li>Email: <a className="underline" href={`mailto:${me.email}`}>{me.email}</a></li>
          <li>Phone: {me.phone}</li>
          <li>LinkedIn: <a className="underline" href={me.linkedin}>{me.linkedin}</a></li>
          <li>GitHub: <a className="underline" href={me.github}>{me.github}</a></li>
          <li>Location: {me.location}</li>
        </ul> */}
        <form onSubmit={send} noValidate className="space-y-3">
          {field('name', 'Full Name')}
          {field('email', 'Email Address')}
          {field('subject', 'Subject')}
          {field('message', 'Message')}
          <button className="btn" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
          <p role="status">{status}</p>
        </form>
      </div>
    </Section>
  )
}
