import { useState } from 'react'
import { Download, Gift, Check } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { WEB3FORMS_KEY } from './data.js'
import pdfUrl from './30-din-success-routine.pdf'

const field =
  'w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-[15px] text-white placeholder:text-white/30 transition focus:border-accent/60 focus:bg-black/60 focus:outline-none'
const KEY = 'mrk-gift-unlocked'

const read = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export default function FreeGift() {
  const [form, setForm] = useState({ name: '', contact: '' })
  const [done, setDone] = useState(read)
  const [busy, setBusy] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    if (WEB3FORMS_KEY) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: 'New lead: 30 Din Success Routine',
            from_name: 'Mindrichkid website',
            name: form.name,
            contact: form.contact,
          }),
        })
      } catch {
        /* the gift is still unlocked even if the network call fails */
      }
    }
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      /* ignore */
    }
    setBusy(false)
    setDone(true)
  }

  return (
    <section id="gift" className="relative px-2 py-16 sm:px-4 sm:py-24">
      <Reveal>
        <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-gold/30 bg-surface sm:rounded-[2.75rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[420px] w-[420px] rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(242,194,48,0.22), transparent)' }}
          />
          <div className="grid gap-10 p-6 sm:p-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-gold">
                <Gift size={16} aria-hidden="true" /> Free Gift
              </p>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                30 Din <span className="text-gold">Success Routine</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                Free PDF guide. 30 din, roz ek chhota mission, tick box ke saath. Subah ke system se lekar discipline,
                mindset aur action tak.
              </p>
              <ul className="mt-6 space-y-2 text-[15px] text-white/80">
                {['7 pages, A4, print karke use karo', '4 hafte, 30 daily missions', '30 din ka tracker'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check size={16} className="text-gold" aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            {done ? (
              <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center sm:p-8">
                <p className="text-xl font-extrabold">Shukriya! Tumhara guide ready hai.</p>
                <p className="mt-2 text-sm text-white/60">Download karo aur aaj hi Day 1 shuru karo.</p>
                <a
                  href={pdfUrl}
                  download="30-Din-Success-Routine.pdf"
                  className="mx-auto mt-6 inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-[0.97]"
                >
                  <Download size={18} aria-hidden="true" /> Download PDF
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="gift-name" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                      Name
                    </label>
                    <input
                      id="gift-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Tumhara naam"
                      value={form.name}
                      onChange={onChange}
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="gift-contact" className="mb-2 block text-xs font-semibold tracking-wide text-white/60">
                      WhatsApp number ya Email
                    </label>
                    <input
                      id="gift-contact"
                      name="contact"
                      required
                      autoComplete="off"
                      placeholder="98XXXXXXXX ya you@example.com"
                      value={form.contact}
                      onChange={onChange}
                      className={field}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-black transition hover:brightness-110 active:scale-[0.97] disabled:opacity-60"
                >
                  <Download size={18} aria-hidden="true" /> {busy ? 'Ruko…' : 'Free PDF Download Karo'}
                </button>
                <p className="mt-3 text-center text-[12px] text-white/40">Koi spam nahi. Sirf tumhara guide.</p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
