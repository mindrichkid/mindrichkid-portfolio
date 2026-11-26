import { useState } from 'react'
import { Mail, Play, Send } from 'lucide-react'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import { CONTACT_EMAIL, YOUTUBE_URL } from './data.js'

const field =
  'w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 transition focus:border-accent/60 focus:bg-black/60 focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative px-2 py-16 sm:px-4 sm:py-24">
      <Reveal>
        <div
          className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-surface sm:rounded-[2.75rem]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[520px] w-[520px] animate-glow rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(255,106,26,0.55), rgba(255,157,0,0.15) 60%, transparent)' }}
          />
          <div className="grid gap-12 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div>
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Contact</p>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s Create Something Powerful.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                Have a project in mind? Let&apos;s turn your ideas into engaging visual stories.
              </p>

              <div className="mt-9 flex flex-col items-start gap-5">
                <Button href={YOUTUBE_URL} external icon={Play}>
                  Mindrichkid on YouTube
                </Button>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group inline-flex items-center gap-3 text-[15px] font-medium text-white/80 transition hover:text-accent"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 transition group-hover:border-accent/50">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-7"
            >
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={onChange}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={onChange}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                    Project message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project…"
                    value={form.message}
                    onChange={onChange}
                    className={`${field} resize-none`}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" icon={Send}>
                  Send Message
                </Button>
                <p aria-live="polite" className="text-[13px] text-white/50">
                  {sent ? 'Your email app should open with the message ready to send.' : ''}
                </p>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
