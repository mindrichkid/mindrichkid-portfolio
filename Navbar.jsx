import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV } from './data.js'
import dp from './dp.webp'
import Wordmark from './Wordmark.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4"
    >
      <nav
        aria-label="Primary"
        className={`relative mx-auto flex max-w-5xl items-center justify-between rounded-full border px-4 py-2 backdrop-blur-xl transition-colors duration-500 sm:px-5 ${
          scrolled || open
            ? 'border-white/10 bg-[#0c0c0c]/80 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]'
            : 'border-white/10 bg-black/25'
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2 text-sm font-extrabold tracking-[0.14em] sm:text-[15px]"
          onClick={() => setOpen(false)}
        >
          <img src={dp} alt="" width="28" height="28" className="h-7 w-7 rounded-full object-cover ring-2 ring-accent/70" />
          <Wordmark className="text-[17px]" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={n.href}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active === n.id ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white'
                }`}
                aria-current={active === n.id ? 'true' : undefined}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="group hidden items-center gap-2.5 rounded-full bg-white py-1 pl-4 pr-1 text-[13px] font-semibold text-black md:inline-flex"
        >
          Get in touch
          <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-white transition group-hover:rotate-45">
            <ArrowUpRight size={14} strokeWidth={2.6} aria-hidden="true" />
          </span>
        </a>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-[calc(100%+10px)] overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0c]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold transition-colors ${
                        active === n.id ? 'bg-white/[0.07] text-accent' : 'text-white/85 active:bg-white/5'
                      }`}
                    >
                      {n.label}
                      <ArrowUpRight size={18} className="opacity-50" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center rounded-2xl bg-accent py-3.5 text-base font-bold text-white"
              >
                Get in touch
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
