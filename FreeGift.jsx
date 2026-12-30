import { useState } from 'react'
import { Download, Copy, Check, Smartphone } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { WEB3FORMS_KEY, UPI_ID, UPI_NAME, PDF_PRICE } from './data.js'
import { tooSoon, clean, HONEYPOT_STYLE } from './antiSpam.js'
import pdfUrl from './30-din-success-routine.pdf'

const field =
  'w-full rounded-[3px] border-2 border-white/15 bg-black/50 px-4 py-3 text-[15px] text-white placeholder:text-white/30 transition focus:border-gold/70 focus:outline-none'
const KEY = 'mrk-pdf-unlocked'
const read = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
const paid = Boolean(UPI_ID)

export default function FreeGift() {
  const [form, setForm] = useState({ name: '', contact: '', utr: '', website: '' })
  const [done, setDone] = useState(read)
  const [pay, setPay] = useState(false)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [err, setErr] = useState('')

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${PDF_PRICE}&cu=INR&tn=${encodeURIComponent('30 Din Success Routine')}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignore */
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setErr('')
    if (form.website) {
      setDone(true) // bot: pretend success, send nothing
      return
    }
    if (tooSoon('mrk-gift-last', 20000)) {
      setErr('Thoda ruko, 20 second baad dobara try karo.')
      return
    }
    if (paid && !/^\d{12}$/.test(form.utr.trim())) {
      setErr('UTR / Transaction ID 12 digit ka hota hai. Apne payment app me check karo.')
      return
    }
    setBusy(true)
    if (WEB3FORMS_KEY) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: paid ? `PDF order Rs ${PDF_PRICE}: ${form.name}` : 'New lead: 30 Din Success Routine',
            from_name: 'Mindrichkid website',
            name: clean(form.name, 80),
            contact: clean(form.contact, 80),
            utr: clean(form.utr, 20) || '-',
          }),
        })
      } catch {
        /* unlock anyway */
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
    <section id="gift" className="relative px-4 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <div className="relative mx-auto max-w-5xl border-2 border-gold/70 bg-[#150a0c] shadow-[8px_8px_0_rgba(0,0,0,0.7)]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* stub */}
            <div className="relative p-6 sm:p-10">
              <p className="font-type flex items-center justify-between text-[12px] tracking-[0.3em] text-gold">
                <span>ADMIT ONE</span>
                <span>{paid ? `₹${PDF_PRICE} ONLY` : 'FREE ENTRY'}</span>
              </p>
              <h2 className="font-display mt-6 text-[2.3rem] font-black uppercase leading-[1] tracking-wide sm:text-6xl">
                30 Din
                <br />
                <span className="font-script text-[0.9em] normal-case tracking-normal text-gold">Success Routine</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
                PDF guide. 30 din, roz ek chhota mission, tick box ke saath. Subah ke system se discipline, mindset aur action tak.
              </p>
              <ul className="font-type mt-6 space-y-1.5 text-[14px] text-white/80">
                <li>▸ 7 pages, A4, print karke use karo</li>
                <li>▸ 4 hafte, 30 daily missions</li>
                <li>▸ 30 din ka tracker</li>
              </ul>
            </div>

            {/* tear-off */}
            <div className="relative border-t-2 border-dashed border-gold/50 p-6 sm:p-10 lg:border-l-2 lg:border-t-0">
              <span className="notch -top-[14px] left-[-14px] hidden lg:block" style={{ left: '-14px', top: '-14px' }} />
              <span className="notch hidden lg:block" style={{ left: '-14px', bottom: '-14px' }} />
              <span className="notch -left-[14px] top-[-14px] lg:hidden" />
              <span className="notch -right-[14px] top-[-14px] lg:hidden" />

              {done ? (
                <div className="flex h-full flex-col justify-center text-center">
                  <span className="stamp mx-auto text-gold">Unlocked</span>
                  <p className="mt-5 text-lg font-bold">Shukriya! Tumhara guide ready hai.</p>
                  <a
                    href={pdfUrl}
                    download="30-Din-Success-Routine.pdf"
                    className="font-type mx-auto mt-6 inline-flex items-center gap-3 rounded-[3px] bg-gold px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.7)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                  >
                    <Download size={18} aria-hidden="true" /> Download PDF
                  </a>
                </div>
              ) : paid && !pay ? (
                <div className="flex h-full flex-col justify-center text-center">
                  <p className="font-script text-7xl font-bold leading-none text-gold">₹{PDF_PRICE}</p>
                  <p className="font-type mt-3 text-[12px] tracking-[0.25em] text-white/60">UPI SE PAY KARO, PHIR DOWNLOAD</p>
                  <button
                    type="button"
                    onClick={() => setPay(true)}
                    className="font-type mx-auto mt-6 inline-flex items-center gap-3 rounded-[3px] bg-gold px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.7)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                  >
                    <Download size={18} aria-hidden="true" /> Buy &amp; Download
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  {paid && (
                    <div className="mb-5 border-2 border-dashed border-gold/50 p-4">
                      <p className="font-type text-[11px] tracking-[0.25em] text-gold">STEP 1 · PAY ₹{PDF_PRICE}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="font-type break-all text-[15px] text-white">{UPI_ID}</span>
                        <button type="button" onClick={copy} className="shrink-0 border border-white/25 p-2 text-white/80" aria-label="Copy UPI ID">
                          {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                      <a
                        href={upiLink}
                        className="font-type mt-3 inline-flex items-center gap-2 border-2 border-white/30 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white"
                      >
                        <Smartphone size={15} aria-hidden="true" /> UPI app khologe
                      </a>
                      <p className="font-type mt-4 text-[11px] tracking-[0.25em] text-gold">STEP 2 · DETAILS BHARO</p>
                    </div>
                  )}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={onChange} style={HONEYPOT_STYLE} />
                  <div className="space-y-3">
                    <div>
                      <label htmlFor="gift-name" className="sr-only">Name</label>
                      <input id="gift-name" name="name" required maxLength={80} autoComplete="name" placeholder="Tumhara naam" value={form.name} onChange={onChange} className={field} />
                    </div>
                    <div>
                      <label htmlFor="gift-contact" className="sr-only">WhatsApp number ya Email</label>
                      <input id="gift-contact" name="contact" required maxLength={80} autoComplete="off" placeholder="WhatsApp number ya Email" value={form.contact} onChange={onChange} className={field} />
                    </div>
                    {paid && (
                      <div>
                        <label htmlFor="gift-utr" className="sr-only">UTR</label>
                        <input id="gift-utr" name="utr" required maxLength={12} inputMode="numeric" placeholder="12 digit UTR / Transaction ID" value={form.utr} onChange={onChange} className={field} />
                      </div>
                    )}
                  </div>
                  {err && <p className="mt-3 text-sm text-accent">{err}</p>}
                  <button
                    type="submit"
                    disabled={busy}
                    className="font-type mt-5 inline-flex w-full items-center justify-center gap-3 rounded-[3px] bg-gold px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.7)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:opacity-60"
                  >
                    <Download size={18} aria-hidden="true" /> {busy ? 'Ruko…' : paid ? 'Payment ho gaya, Unlock' : 'Free PDF Download Karo'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
