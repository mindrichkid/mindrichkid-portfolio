import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Heart, MessageSquareQuote, Sparkles } from 'lucide-react'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import portrait from './portrait.webp'
import { CONTENT_CATEGORIES, YOUTUBE_URL } from './data.js'

const pillars = [
  { icon: Heart, title: 'Design', text: 'Clean, modern layouts that feel professional.' },
  { icon: MessageSquareQuote, title: 'Clarity', text: 'A clear message on every screen, in your own language.' },
  { icon: Sparkles, title: 'Speed', text: 'Fast on a phone, easy for customers to use.' },
]

export default function About() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section id="about" ref={ref} className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Portrait card */}
        <Reveal className="lg:col-span-5">
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10"
            style={{
              background:
                'radial-gradient(90% 70% at 50% 85%, rgba(255,157,0,0.55), rgba(217,72,15,0.25) 50%, transparent 80%), linear-gradient(180deg, #1a1a1a, #0d0d0d)',
            }}
          >
            <motion.div
              style={{
                y: reduce ? 0 : y,
                filter:
                  'drop-shadow(0 0 30px rgba(255,157,0,0.3)) drop-shadow(0 20px 30px rgba(0,0,0,0.5))',
              }}
              className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2"
            >
              <img
                src={portrait}
                alt="Portrait of Mindrichkid"
                width={506}
                height={772}
                loading="lazy"
                decoding="async"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
                }}
                className="h-full w-auto max-w-none select-none"
                draggable="false"
              />
            </motion.div>
            <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] backdrop-blur-md">
              MINDRICHKID
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm font-medium text-white/85 backdrop-blur-md">
              Web Developer &amp; App Developer
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-3 text-sm font-semibold tracking-wide text-accent">Behind the Code</p>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Beyond Just
              <br />
              Code.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              I&apos;m <span className="font-semibold text-white">Mindrichkid</span>, a web and app
              developer who builds websites for gyms, clinics, coaching institutes and local
              businesses across Bihar and Jharkhand.
            </p>
            <p>
              I believe every website should look professional, load fast on a phone, and turn
              visitors into customers.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 grid gap-3 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur transition duration-300 hover:border-accent/40 hover:bg-white/[0.06]"
              >
                <Icon size={18} className="text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold">{title}</h3>
                <p className="mt-1 text-[13px] leading-snug text-muted">{text}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
              Content Style
            </p>
            <ul className="flex flex-wrap gap-2">
              {CONTENT_CATEGORIES.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-white/85"
                >
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.25} className="mt-10">
            <Button href={YOUTUBE_URL} external>
              Visit My YouTube Channel
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
