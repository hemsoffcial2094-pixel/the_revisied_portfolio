import { useId, useRef, useState, type FormEvent } from 'react'
import { Download, FileText, Mail, MapPin, Phone, Send } from 'lucide-react'
import { Github, Linkedin } from 'lucide-react'
import { Scene } from '../Scene'
import { Reveal } from '../Reveal'
import type { StageMode } from '../../hooks/useCinematic'
import { contactChannels, profile } from '../../data/content'

type Values = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Values, string>>

const EMPTY: Values = { name: '', email: '', subject: '', message: '' }

function validate(values: Values): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (values.subject.trim().length < 2) errors.subject = 'Add a short subject line.'
  if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

const CHANNEL_ICONS = [Mail, Phone, Linkedin, Github]

export function Contact({ mode }: { mode: StageMode }) {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'invalid' | 'ready'>('idle')
  const formRef = useRef<HTMLFormElement | null>(null)
  const fieldId = useId()

  const update = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => (current[key] ? { ...current, [key]: undefined } : current))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(values)
    setSubmitted(true)

    if (Object.keys(found).length > 0) {
      setErrors(found)
      setStatus('invalid')
      const first = (Object.keys(found) as (keyof Values)[])[0]
      window.setTimeout(() => {
        formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      }, 0)
      return
    }

    setErrors({})
    setStatus('ready')

    const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`)
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <Scene
      id="contact"
      index={9}
      mode={mode}
      title="Let's build something worth showing."
      intro="Open to internships, academic projects and collaborative developer work. The form below hands your message to your own email app — nothing is sent from this page."
    >
      {/* Resume call to action */}
      <Reveal>
        <div className="liquid-glass mb-6 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <span className="h-px w-6 bg-crimson-bright" aria-hidden />
                Résumé
              </p>
              <h3 className="mt-3 font-display text-[1.9rem] leading-tight tracking-tight text-bone md:text-[2.4rem]">
                Take the full picture with you
              </h3>
              <p className="mt-2 max-w-md text-[0.86rem] leading-relaxed text-ash">
                Education, experience, skills and project summary in one PDF.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={profile.resume.pdf}
                download={profile.resume.filename}
                className="btn btn-primary"
              >
                <Download size={14} aria-hidden />
                Download
              </a>
              <a
                href={profile.resume.pdf}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost"
              >
                <FileText size={14} aria-hidden />
                View in browser
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-3">
            <ul className="grid gap-2.5">
              {contactChannels.map((channel, index) => {
                const Icon = CHANNEL_ICONS[index % CHANNEL_ICONS.length]
                const external = channel.href.startsWith('http')
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="panel panel-hover flex items-center gap-4 p-4"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-bone/70">
                        <Icon size={15} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.54rem] tracking-[0.2em] uppercase text-ash-dim">
                          {channel.label}
                        </span>
                        <span className="no-overflow block text-[0.84rem] text-bone/90">
                          {channel.value}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <p className="mt-auto flex items-center gap-2 pt-3 font-mono text-[0.58rem] tracking-[0.14em] uppercase text-ash-dim">
              <MapPin size={11} aria-hidden />
              {profile.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="panel p-6 md:p-7">
            <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${fieldId}-name`}
                    className="mb-1.5 block font-mono text-[0.56rem] tracking-[0.2em] uppercase text-ash-dim"
                  >
                    Your name
                  </label>
                  <input
                    id={`${fieldId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field"
                    value={values.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
                    placeholder="Ada Lovelace"
                  />
                  {errors.name ? (
                    <p id={`${fieldId}-name-error`} role="alert" className="mt-1.5 text-[0.72rem] text-crimson-bright">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={`${fieldId}-email`}
                    className="mb-1.5 block font-mono text-[0.56rem] tracking-[0.2em] uppercase text-ash-dim"
                  >
                    Email
                  </label>
                  <input
                    id={`${fieldId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="field"
                    value={values.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p id={`${fieldId}-email-error`} role="alert" className="mt-1.5 text-[0.72rem] text-crimson-bright">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-subject`}
                  className="mb-1.5 block font-mono text-[0.56rem] tracking-[0.2em] uppercase text-ash-dim"
                >
                  Subject
                </label>
                <input
                  id={`${fieldId}-subject`}
                  name="subject"
                  type="text"
                  className="field"
                  value={values.subject}
                  onChange={(event) => update('subject', event.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? `${fieldId}-subject-error` : undefined}
                  placeholder="Internship opportunity"
                />
                {errors.subject ? (
                  <p id={`${fieldId}-subject-error`} role="alert" className="mt-1.5 text-[0.72rem] text-crimson-bright">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${fieldId}-message`}
                  className="mb-1.5 block font-mono text-[0.56rem] tracking-[0.2em] uppercase text-ash-dim"
                >
                  Message
                </label>
                <textarea
                  id={`${fieldId}-message`}
                  name="message"
                  rows={5}
                  className="field resize-y"
                  value={values.message}
                  onChange={(event) => update('message', event.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${fieldId}-message-error` : `${fieldId}-hint`}
                  placeholder="A sentence or two about what you have in mind…"
                />
                {errors.message ? (
                  <p id={`${fieldId}-message-error`} role="alert" className="mt-1.5 text-[0.72rem] text-crimson-bright">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn btn-primary">
                  <Send size={14} aria-hidden />
                  Send via email
                </button>
                <p
                  id={`${fieldId}-hint`}
                  className="max-w-xs font-mono text-[0.56rem] leading-relaxed tracking-[0.04em] text-ash-dim"
                >
                  No backend: submitting opens your email app, pre-filled. Nothing is sent automatically.
                </p>
              </div>

              <div aria-live="polite" className="min-h-5">
                {status === 'invalid' && submitted ? (
                  <p className="text-[0.76rem] text-crimson-bright">
                    Please fix the highlighted fields and try again.
                  </p>
                ) : null}
                {status === 'ready' ? (
                  <p className="text-[0.76rem] text-bone/80">
                    Your email app should now be open with the message pre-filled to {profile.email}.
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </Scene>
  )
}
