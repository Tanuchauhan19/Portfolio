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
    <Section id="contact" title="Contact me" note="I’d love to hear from you—reach out for any opportunities or questions!">
      <div className="mx-auto max-w-sm">
          <form onSubmit={send} noValidate className="space-y-4 rounded-2xl border-t-4 border-lime-600 bg-olive-900 p-6 text-sm text-slate-200 shadow-lg shadow-lime-900/30">
          {field('name', 'Full Name')}
          {field('email', 'Email Address')}
          {field('subject', 'Subject')}
          {field('message', 'Message')}
          <button className="btn w-full py-3" disabled={sending}>{sending ? 'Sending…' : 'Send Message'}</button>
          <p role="status">{status}</p>
        </form>
      </div>
    </Section>
  )
}
