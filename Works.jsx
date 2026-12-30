import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Lock, LockOpen, Monitor, Smartphone, X } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { WEBSITES, WORK_PIN_HASH, WORK_PIN_SALT } from './data.js'

function WebCard({ site, onClose }) {
  const [mode, setMode] = useState('desktop')
  const mobile = mode === 'mobile'

  return (
    <article
      id={`work-panel-${site.file}`}
      role="tabpanel"
      aria-label={site.title}
      className="overflow-hidden rounded-3xl border border-white/10 bg-surface transition duration-500 hover:border-accent/40 hover:shadow-[0_0_60px_-12px_rgba(255,42,54,0.4)]"
    >
      {/* browser top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/40 px-4 py-3">
        <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1.5 text-center text-xs text-white/50">
          {site.file}
        </span>
        <div role="group" aria-label="Preview size" className="hidden gap-1 rounded-full bg-white/[0.06] p-1 sm:flex">
          {[
            ['desktop', Monitor, 'Desktop view'],
            ['mobile', Smartphone, 'Mobile view'],
          ].map(([key, Icon, label]) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={`grid h-7 w-9 place-items-center rounded-full transition ${
                mode === key ? 'bg-accent text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Close preview"
          onClick={onClose}
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[0.08] text-white/70 transition hover:bg-accent hover:text-white"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      {/* live website preview */}
      <div className="flex justify-center bg-[#0b0b0b] sm:p-4">
        <iframe
          src={`./${site.file}`}
          title={`${site.title} website preview`}
          loading="lazy"
          sandbox="allow-scripts allow-popups allow-forms allow-same-origin"
          className={`h-[520px] border-0 bg-white transition-all duration-500 sm:h-[640px] ${
            mobile ? 'w-[390px] max-w-full sm:rounded-2xl' : 'w-full sm:rounded-xl'
          }`}
        />
      </div>

      {/* details */}
      <div className="flex flex-col gap-6 border-t border-white/10 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{site.type}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{site.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{site.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {site.features.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={`./${site.file}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-accent py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white transition duration-300 hover:shadow-[0_0_40px_-6px_rgba(255,42,54,0.7)] active:scale-[0.97] lg:self-auto"
        >
          Open Live Website
          <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-accent transition group-hover:rotate-45">
            <ExternalLink size={16} aria-hidden="true" />
          </span>
        </a>
      </div>
    </article>
  )
}

const PRESET = [
  { x: 0, z: 0, r: 0, s: 1, o: 1, b: 1 },
  { x: 0.74, z: -150, r: 36, s: 0.92, o: 1, b: 0.72 },
  { x: 1.26, z: -300, r: 44, s: 0.84, o: 0.7, b: 0.5 },
]

function Carousel({ sites, active, setActive, onOpen, paused }) {
  const n = sites.length
  const half = Math.floor(n / 2)
  const prevActive = useRef(active)
  const lastTouch = useRef(0)
  const drag = useRef(null)
  const hover = useRef(false)
  const stageRef = useRef(null)
  const [inView, setInView] = useState(true)

  const offset = (i, a) => ((((i - a + half) % n) + n) % n) - half

  const go = useCallback(
    (dir) => {
      lastTouch.current = Date.now()
      setActive((a) => (a + dir + n) % n)
    },
    [n, setActive],
  )

  useEffect(() => {
    prevActive.current = active
  }, [active])

  useEffect(() => {
    const el = stageRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (hover.current || Date.now() - lastTouch.current < 6000) return
      setActive((a) => (a + 1) % n)
    }, 3200)
    return () => clearInterval(id)
  }, [paused, inView, n, setActive])

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
  }

  const onDown = (e) => {
    drag.current = { x: e.clientX, y: e.clientY }
  }
  const onUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      go(dx < 0 ? 1 : -1)
      d.swiped = true
      stageRef.current && (stageRef.current.dataset.swiped = '1')
      setTimeout(() => stageRef.current && delete stageRef.current.dataset.swiped, 50)
    }
  }

  const cur = sites[active]

  return (
    <div className="-mx-5 overflow-x-clip sm:-mx-8" onKeyDown={onKey}>
      <div
        ref={stageRef}
        className="cf-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label="My websites"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
      >
        <div className="cf-floor" aria-hidden="true" />
        <div className="cf-track">
          {sites.map((site, i) => {
            const d = offset(i, active)
            const ad = Math.abs(d)
            const p = PRESET[Math.min(ad, 2)]
            const sg = Math.sign(d)
            const hidden = ad > 2
            const wrapped = Math.abs(d - offset(i, prevActive.current)) > 1
            const style = {
              transform: `translateX(calc(var(--cw) * ${sg * p.x})) translateZ(${p.z}px) rotateY(${-sg * p.r}deg) scale(${p.s})`,
              opacity: hidden ? 0 : p.o,
              filter: `brightness(${p.b})`,
              zIndex: 10 - ad,
              pointerEvents: hidden ? 'none' : 'auto',
              transition: wrapped ? 'none' : undefined,
            }
            const center = d === 0
            return (
              <div
                key={site.file}
                className={`cf-card ${center ? 'is-active' : ''}`}
                style={style}
                aria-hidden={hidden || undefined}
                aria-label={`${i + 1} of ${n}`}
              >
                <img src={`./${site.thumb}`} alt={`${site.title} website preview`} draggable="false" decoding="async" />
                <div className="cf-shade" />
                <div className="cf-info">
                  {center && (
                    <p className="cf-eyebrow">{site.type.replace(' Website', '')}</p>
                  )}
                  <h3 className="cf-title">{site.title}</h3>
                  {center && (
                    <>
                      <p className="cf-desc">{site.blurb}</p>
                      <button type="button" className="cf-btn" onClick={() => onOpen(i)}>
                        View Website
                        <span aria-hidden="true">
                          <ArrowUpRight size={15} />
                        </span>
                      </button>
                    </>
                  )}
                </div>
                {!center && !hidden && (
                  <button
                    type="button"
                    className="cf-hit"
                    aria-label={`Show ${site.title}`}
                    onClick={() => {
                      if (stageRef.current?.dataset.swiped) return
                      lastTouch.current = Date.now()
                      setActive(i)
                    }}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="mx-auto mt-6 flex w-fit max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-full border border-white/12 bg-white/[0.05] p-1.5 backdrop-blur-md">
        <button type="button" aria-label="Previous website" onClick={() => go(-1)} className="cf-arrow">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <span className="min-w-[8.5rem] truncate px-1 text-center text-[13px] font-semibold text-white/85" aria-live="polite">
          {cur.type.replace(' Website', '')}
        </span>
        <button type="button" aria-label="Next website" onClick={() => go(1)} className="cf-arrow">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Choose a website">
        {sites.map((s, i) => (
          <button
            key={s.file}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={s.title}
            onClick={() => {
              lastTouch.current = Date.now()
              setActive(i)
            }}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === active ? 'w-7 bg-accent' : 'w-1.5 bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

const STORE_KEY = 'mrk-work-unlocked'

// PBKDF2 (210k rounds) makes every PIN guess slow instead of instant.
async function derive(pin, salt) {
  const enc = new TextEncoder()
  const key = await window.crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits'])
  const bits = await window.crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 210000 },
    key,
    256,
  )
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function PinGate({ onUnlock }) {
  const [pin, setPin] = useState('')
  const [msg, setMsg] = useState('')
  const [shake, setShake] = useState(false)
  const LOCK_KEY = 'mrk-pin-lock'
  const [wait, setWait] = useState(() => {
    try {
      return Math.max(0, Math.ceil((Number(localStorage.getItem(LOCK_KEY)) - Date.now()) / 1000)) || 0
    } catch {
      return 0
    }
  })
  const fails = useRef(0)

  useEffect(() => {
    if (wait <= 0) return
    const id = setTimeout(() => setWait((s) => s - 1), 1000)
    return () => clearTimeout(id)
  }, [wait])

  const check = async (value) => {
    if (wait > 0 || value.length !== 4) return
    if (!window.crypto?.subtle) {
      setMsg('Open this site with https to use the PIN.')
      return
    }
    const ok = (await derive(value, WORK_PIN_SALT)) === WORK_PIN_HASH
    if (ok) {
      try {
        sessionStorage.setItem(STORE_KEY, '1')
      } catch {
        /* private mode: unlock for this visit only */
      }
      onUnlock()
      return
    }
    fails.current += 1
    setPin('')
    setShake(true)
    setTimeout(() => setShake(false), 450)
    if (fails.current >= 5) {
      fails.current = 0
      setWait(60)
      try {
        localStorage.setItem(LOCK_KEY, String(Date.now() + 60000))
      } catch {
        /* ignore */
      }
      setMsg('Too many tries. Wait 60 seconds.')
    } else {
      setMsg('Wrong PIN. Try again.')
    }
  }

  const onChange = (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 4)
    setPin(v)
    if (v.length === 4) check(v)
    else if (!wait) setMsg('')
  }

  return (
    <div
      className={`mx-auto mt-12 w-full max-w-sm rounded-sm border border-white/15 bg-surface p-7 text-center shadow-[0_30px_90px_-30px_rgba(255,42,54,0.45)] sm:p-9 ${
        shake ? 'pin-shake' : ''
      }`}
    >
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent shadow-[0_0_40px_-6px_rgba(255,42,54,0.6)]">
        <Lock size={26} aria-hidden="true" />
      </span>
      <h3 className="mt-6 text-xl font-bold tracking-tight">This work is locked</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">Client projects are private. Enter the 4-digit PIN to view them.</p>

      <label htmlFor="work-pin" className="sr-only">
        4-digit PIN
      </label>
      <input
        id="work-pin"
        type="password"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        maxLength={4}
        value={pin}
        disabled={wait > 0}
        onChange={onChange}
        placeholder="••••"
        className="mt-6 w-full rounded-2xl border border-white/12 bg-black/50 py-4 text-center text-2xl font-bold tracking-[0.7em] text-white placeholder:text-white/25 focus:border-accent/70 focus:outline-none disabled:opacity-50"
      />
      <p aria-live="polite" className="mt-3 min-h-5 text-[13px] font-medium text-accent">
        {wait > 0 ? `Too many tries. Wait ${wait}s.` : msg}
      </p>
    </div>
  )
}

export default function Works() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(null)
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(STORE_KEY) === '1'
    } catch {
      return false
    }
  })
  const panel = useRef(null)

  const lockAgain = () => {
    try {
      sessionStorage.removeItem(STORE_KEY)
    } catch {
      /* ignore */
    }
    setOpen(null)
    setUnlocked(false)
  }

  useEffect(() => {
    if (open === null) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => panel.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60)
    return () => clearTimeout(t)
  }, [open])

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]"
        style={{
          background:
            'radial-gradient(50% 55% at 50% 0%, rgba(255,42,54,0.12), transparent 70%), radial-gradient(40% 40% at 85% 55%, rgba(176,16,28,0.08), transparent 70%)',
        }}
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Work"
          title={unlocked ? 'Websites I Build' : 'Private Projects'}
          sub={
            unlocked
              ? 'Modern, fast and fully responsive websites for businesses. Swipe or tap a card, then press View Website to open the live preview.'
              : 'My client websites are kept private. Unlock with the PIN to see them.'
          }
        />

        {!unlocked && <PinGate onUnlock={() => setUnlocked(true)} />}

        {unlocked && (
          <>
            <Reveal className="mt-12">
              <Carousel sites={WEBSITES} active={active} setActive={setActive} onOpen={(i) => setOpen(i)} paused={open !== null} />
            </Reveal>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={lockAgain}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-[13px] font-semibold text-white/75 transition hover:border-accent/50 hover:text-white"
              >
                <LockOpen size={15} aria-hidden="true" />
                Lock again
              </button>
            </div>

            {open !== null && (
              <div ref={panel} className="mt-12">
                <WebCard key={WEBSITES[open].file} site={WEBSITES[open]} onClose={() => setOpen(null)} />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
