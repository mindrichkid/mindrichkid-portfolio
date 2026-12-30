import { useState } from 'react'
import { Mail, Send, MessageCircle, Send as Tg } from 'lucide-react'
import { Youtube, Instagram, Facebook } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import { CONTACT_EMAIL, LINKS } from './data.js'
import { tooSoon, clean, HONEYPOT_STYLE } from './antiSpam.js'

const field =
  'w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 transition focus:border-accent/60 focus:bg-black/60 focus:outline-none'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (form.website) {
      setSent(true) // bot: do nothing
      return
    }
    if (tooSoon('mrk-contact-last', 15000)) return
    const name = clean(form.name, 80)
    const subject = encodeURIComponent(`Project inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${clean(form.email, 120)}\n\n${String(form.message).slice(0, 2000)}`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative px-2 py-16 sm:px-4 sm:py-24">
      <Reveal>
        <div
          className="relative isolate mx-auto max-w-7xl overflow-hidden marks rounded-sm border border-white/10 bg-surface"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[520px] w-[520px] animate-glow rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(176,16,28,0.55), rgba(255,42,54,0.15) 60%, transparent)' }}
          />
          <div className="grid gap-12 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div>
              <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Contact</p>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s Create Something Powerful.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                Want a video edit, a channel collab or a website for your business? Send me a message.
              </p>

              <p className="mt-9 text-xs font-semibold tracking-[0.2em] text-gold">JOIN THE COMMUNITY</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  ['YouTube', LINKS.youtube, Youtube],
                  ['Instagram', LINKS.instagram, Instagram],
                  ['Facebook', LINKS.facebook, Facebook],
                  ['WhatsApp Channel', LINKS.whatsappChannel, MessageCircle],
                  ['Telegram', LINKS.telegram, Tg],
                ]
                  .filter(([, href]) => href)
                  .map(([label, href, Icon]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[3px] border-2 border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-accent/60 hover:text-white"
                    >
                      <Icon size={16} aria-hidden="true" /> {label}
                    </a>
                  ))}
              </div>

              <div className="mt-7 flex flex-col items-start gap-5">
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
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={onChange} style={HONEYPOT_STYLE} />
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={80}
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
                    maxLength={120}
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
                    maxLength={2000}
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
