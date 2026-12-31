import { useState } from 'react'
import { Copy, Check, Smartphone, ShieldCheck, Lock, WifiOff, MessageCircle, Mail } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { AURA, CONTACT_EMAIL, UPI_ID, UPI_NAME } from './data.js'

const G = '#2FE3A2'

const FEATURES = [
  { icon: ShieldCheck, title: 'Turant block', text: 'Screen par adult shabd dikhte hi Home par wapas bhej deta hai aur full-screen overlay dikhata hai.' },
  { icon: Lock, title: 'Hatana mushkil', text: 'Uninstall protection (Device Admin) aur PIN wala Strict mode, taaki kamzor pal me app na hate.' },
  { icon: WifiOff, title: 'Data bahar nahi jata', text: 'App ke paas internet permission nahi hai. Koi ads nahi, koi tracking nahi.' },
]

const LIMITS = [
  'Sirf screen par likha text padhta hai. Video ya photo ke andar ka content nahi dekh sakta.',
  '100% block ka daava nahi. Ye rokne me madad karta hai.',
  'Xiaomi, Poco, Vivo, Oppo par Autostart aur Battery "No restrictions" karna padta hai, warna service band ho jaati hai.',
  'Android 8 ya naya chahiye. iPhone par nahi chalta. Play Store par nahi hai, APK file se install hota hai.',
]

export default function AuraFang() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${AURA.price}&cu=INR&tn=${encodeURIComponent('Aura Fang beta')}`
  const msg = encodeURIComponent('Aura Fang ka payment kar diya. Ye raha screenshot:')
  const proofHref = AURA.whatsapp
    ? `https://wa.me/${AURA.whatsapp}?text=${msg}`
    : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Aura Fang payment screenshot')}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <section id="aura" className="relative px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Meri Android App" title="Aura Fang" />

        <Reveal className="mt-10">
          <div
            className="relative overflow-hidden rounded-sm border p-6 sm:p-10"
            style={{ background: 'linear-gradient(160deg,#0d141b,#090D12 60%)', borderColor: `${G}40` }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full"
              style={{ background: `radial-gradient(closest-side, ${G}2e, transparent)` }}
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
              <div>
                <p className="font-type text-[12px] uppercase tracking-[0.28em]" style={{ color: G }}>
                  Android app · Beta
                </p>
                <h3 className="font-display mt-4 text-3xl font-bold leading-[1.15] sm:text-5xl">
                  Jab nazar phisle, <span className="font-script" style={{ color: G }}>screen khud bol uthe.</span>
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                  Aura Fang screen par adult content dikhte hi use rok deta hai, aur Hindi me ek motivational line bolta hai.
                  Chrome, incognito, Instagram, YouTube, sab me kaam karta hai.
                </p>
                <p className="mt-4 max-w-xl text-[15px] italic text-white/60">
                  &ldquo;Boss, main aapki taakat waste nahi hone dunga.&rdquo; (300 Hindi lines me se ek)
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    className="font-type inline-flex items-center gap-3 rounded-[3px] px-7 py-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.7)] transition active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                    style={{ background: G }}
                  >
                    Kharido ₹{AURA.price} (beta)
                  </button>
                  <p className="font-type text-[12px] tracking-[0.15em] text-white/55">PEHLE {AURA.spots} LOGON KE LIYE</p>
                </div>

                {open && (
                  <div className="mt-6 max-w-xl border-2 border-dashed p-5" style={{ borderColor: `${G}66` }}>
                    <p className="font-type text-[11px] tracking-[0.25em]" style={{ color: G }}>STEP 1 · PAY ₹{AURA.price}</p>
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

                    <p className="font-type mt-6 text-[11px] tracking-[0.25em]" style={{ color: G }}>
                      STEP 2 · PAYMENT KA SCREENSHOT BHEJO
                    </p>
                    <a
                      href={proofHref}
                      {...(AURA.whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="font-type mt-3 inline-flex items-center gap-2 border-2 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em]"
                      style={{ borderColor: G, color: G }}
                    >
                      {AURA.whatsapp ? <MessageCircle size={15} aria-hidden="true" /> : <Mail size={15} aria-hidden="true" />}
                      {AURA.whatsapp ? 'WhatsApp par bhejo' : 'Email par bhejo'}
                    </a>

                    <p className="font-type mt-6 text-[11px] tracking-[0.25em]" style={{ color: G }}>
                      STEP 3 · DOWNLOAD LINK MILEGA
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                      Screenshot check hote hi tumhe APK ka download link bhej diya jaayega.
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {FEATURES.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4 rounded-sm border border-white/10 bg-white/[0.03] p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm" style={{ background: `${G}1a`, color: G }}>
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-[15px] font-bold">{title}</h4>
                      <p className="mt-1 text-[14px] leading-relaxed text-white/60">{text}</p>
                    </div>
                  </div>
                ))}
                <ul className="font-type grid grid-cols-2 gap-2 pt-2 text-[12px] text-white/60">
                  <li>▸ 300 Hindi lines (TTS)</li>
                  <li>▸ Apne custom words</li>
                  <li>▸ Activity log</li>
                  <li>▸ Strict mode (PIN)</li>
                </ul>
              </div>
            </div>

            {AURA.demoVideoId && (
              <div className="relative mt-10 aspect-video max-w-2xl overflow-hidden border border-white/10">
                <iframe
                  title="Aura Fang demo"
                  loading="lazy"
                  src={`https://www.youtube-nocookie.com/embed/${AURA.demoVideoId}?rel=0&playsinline=1`}
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            )}

            {AURA.screens.length > 0 && (
              <div className="relative mt-10 flex snap-x gap-3 overflow-x-auto pb-2">
                {AURA.screens.map((s) => (
                  <img key={s} src={`./${s}`} alt="Aura Fang app screenshot" loading="lazy" className="h-[420px] w-auto shrink-0 snap-center rounded-sm border border-white/10" />
                ))}
              </div>
            )}

            <div className="relative mt-10 border border-white/15 bg-black/30 p-5 sm:p-6">
              <p className="font-type text-[12px] uppercase tracking-[0.25em] text-white/70">Seedhi baat</p>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-white/65">
                {LIMITS.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span style={{ color: G }}>▸</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
