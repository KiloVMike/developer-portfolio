import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { profile } from '../data/portfolio'

type FormFields = {
  name: string
  email: string
  message: string
}

type SubmitStatus = 'idle' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMPTY_FORM: FormFields = { name: '', email: '', message: '' }

export function ContactForm() {
  const [form, setForm] = useState<FormFields>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<FormFields>>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [feedback, setFeedback] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const updateField = (field: keyof FormFields, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => ({ ...previous, [field]: undefined }))
  }

  const validate = () => {
    const nextErrors: Partial<FormFields> = {}
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please add a little more detail (10+ characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (honeypot) {
      setStatus('success')
      setFeedback('Thanks. Your message is on its way.')
      setForm(EMPTY_FORM)
      return
    }

    if (!validate()) {
      setStatus('idle')
      setFeedback('')
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('success')
    setFeedback('Your email app should open with the message filled in.')
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex items-center justify-between gap-3 border-b border-[#17130F]/15 pb-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#17130F]/60">
          Message
        </p>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#17130F]/40">
          Email
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#17130F]/60"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className={`mt-2 w-full rounded-xl border bg-[#FFFDF7] px-3.5 py-2.5 text-[13px] text-[#17130F] placeholder:text-[#17130F]/35 focus:outline-none ${
              errors.name
                ? 'border-[#B42318]'
                : 'border-[#17130F]/20 focus:border-[#C8874E]'
            }`}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-[11px] text-[#B42318]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#17130F]/60"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@example.com"
            className={`mt-2 w-full rounded-xl border bg-[#FFFDF7] px-3.5 py-2.5 text-[13px] text-[#17130F] placeholder:text-[#17130F]/35 focus:outline-none ${
              errors.email
                ? 'border-[#B42318]'
                : 'border-[#17130F]/20 focus:border-[#C8874E]'
            }`}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-[11px] text-[#B42318]">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#17130F]/60"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="What role or project are you hiring for?"
          className={`mt-2 w-full resize-y rounded-xl border bg-[#FFFDF7] px-3.5 py-2.5 text-[13px] text-[#17130F] placeholder:text-[#17130F]/35 focus:outline-none ${
            errors.message
              ? 'border-[#B42318]'
              : 'border-[#17130F]/20 focus:border-[#C8874E]'
          }`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 text-[11px] text-[#B42318]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {feedback ? (
        <p
          role="status"
          aria-live="polite"
          className={`mt-5 rounded-xl border px-4 py-3 text-[12px] leading-relaxed ${
            status === 'error'
              ? 'border-[#B42318]/30 bg-[#FDECEA] text-[#8A1C13]'
              : 'border-[#4AB96B]/35 bg-[#E2F2E7] text-[#1D5B32]'
          }`}
        >
          {feedback}
        </p>
      ) : null}

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#17130F] px-5 py-3 text-[12px] font-semibold text-[#F4F1E7] transition-opacity hover:opacity-90"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send message
      </button>
    </form>
  )
}
