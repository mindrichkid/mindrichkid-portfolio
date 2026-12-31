import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import { QUOTES } from './data.js'

/* One quote at a time, cross-fading. All quotes share one grid cell so the
   block keeps the height of the longest line and nothing jumps. */
export function QuoteRotator({ className = '' }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % QUOTES.length), 5600)
    return () => clearInterval(id)
  }, [])

  return (
    <figure className={`grid before:mb-3 before:block before:h-[2px] before:w-10 before:bg-accent ${className}`} aria-live="off">
      {QUOTES.map((q, n) => (
        <blockquote
          key={q}
          aria-hidden={n !== i || undefined}
          className={`col-start-1 row-start-1 text-[15px] font-medium italic leading-relaxed text-white/85 transition-all duration-700 sm:text-base ${
            n === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
          }`}
        >
          &ldquo;{q}&rdquo;
        </blockquote>
      ))}
    </figure>
  )
}

/* Slow scrolling band with every quote. */
export function QuoteMarquee() {
  return (
    <section aria-label="Motivation" className="relative border-y border-white/10 bg-black/40 py-5">
      <div
        className="relative overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
        }}
      >
        <ul className="animate-marquee-slow flex w-max items-center gap-10 py-1">
          {[...QUOTES, ...QUOTES].map((q, n) => (
            <li
              key={n}
              aria-hidden={n >= QUOTES.length ? 'true' : undefined}
              className="flex items-center gap-10 whitespace-nowrap text-base font-medium italic text-white/80 sm:text-lg"
            >
              <span>&ldquo;{q}&rdquo;</span>
              <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Single centred line between sections. */
export function QuoteBreak({ index = 0 }) {
  return (
    <Reveal className="px-6 py-14 sm:py-20">
      <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span aria-hidden="true" className="mb-6 h-px w-24 bg-gradient-to-r from-transparent via-accent to-transparent" />
        <blockquote className="font-display text-2xl font-semibold leading-snug text-white sm:text-4xl">
          &ldquo;{QUOTES[index]}&rdquo;
        </blockquote>
        <figcaption className="mt-5 text-[11px] font-semibold tracking-[0.3em] text-accent">
          MINDSET IS EVERYTHING
        </figcaption>
      </figure>
    </Reveal>
  )
}
