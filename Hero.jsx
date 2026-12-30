import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Button from './Button.jsx'
import portrait from './portrait.webp'
import vortex from './bg-vortex.webp'
import { QuoteRotator } from './Quotes.jsx'
import Wordmark from './Wordmark.jsx'
import { Download } from 'lucide-react'
import { Youtube } from './Icons.jsx'
import { CONTENT_CATEGORIES, HERO_STATS, LINKS } from './data.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section id="home" ref={ref} className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div
        className="relative isolate overflow-hidden marks rounded-sm"
        style={{
          backgroundColor: '#050102',
          backgroundImage: `linear-gradient(115deg, rgba(150,8,20,0.5) 0%, rgba(28,3,6,0.62) 48%, rgba(5,1,2,0.9) 100%), url(${vortex})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* cinematic backlight behind the portrait */}
        <motion.div
          aria-hidden="true"
          style={{
            y: reduce ? 0 : glowY,
            background:
              'radial-gradient(closest-side, rgba(255,42,54,0.65), rgba(176,16,28,0.25) 55%, transparent 100%)',
          }}
          className="animate-glow pointer-events-none absolute -right-24 top-[28%] -z-10 h-[520px] w-[520px] sm:-right-10 sm:h-[760px] sm:w-[760px] lg:right-[2%] lg:top-[6%]"
        />
        {/* soft vignette + bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(120% 90% at 85% 30%, transparent 40%, rgba(0,0,0,0.55) 100%), linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 32%)',
          }}
        />

        <div className="mx-auto grid max-w-7xl items-end px-5 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-36">
          {/* LEFT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-20 pb-6 lg:pb-24"
          >
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/25 px-4 py-2 text-xs font-semibold backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for Projects
            </motion.div>

            <motion.p
              variants={item}
              className="mt-7 text-[11px] font-semibold tracking-[0.28em] text-white/85 sm:text-xs"
            >
              VIDEO CREATOR
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-[clamp(2.4rem,12.5vw,4.4rem)] leading-none drop-shadow-[0_6px_30px_rgba(0,0,0,0.4)] lg:text-[clamp(3.6rem,6.6vw,6.2rem)]"
            >
              <Wordmark />
            </motion.h1>

            <motion.p
              variants={item}
              className="font-display mt-4 text-lg font-semibold tracking-[0.12em] sm:text-2xl"
            >
              <span className="text-gold">MINDSET</span> <span className="text-white">IS EVERYTHING</span>
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
            >
              Main cinematic motivation, discipline aur success-mindset videos banata hoon.
              Powerful words, visuals aur sound, jo mushkil me bhi chalte rehne ki taakat de.
            </motion.p>

            <motion.p variants={item} className="mt-5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Roz 1% Better Bano.
            </motion.p>

            <motion.div variants={item} className="mt-6 max-w-md">
              <QuoteRotator />
            </motion.div>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={LINKS.youtube} external icon={Youtube} variant="primary">
                YouTube Subscribe
              </Button>
              <Button href="#gift" icon={Download} variant="light">
                Free E-book Download
              </Button>
            </motion.div>
          </motion.div>

          {/* RIGHT — portrait */}
          <div className="relative h-[430px] sm:h-[540px] lg:h-[700px]">
            <div className="absolute inset-0 flex items-end justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="h-full lg:mr-4"
              >
                <motion.div
                  style={{
                    y: reduce ? 0 : portraitY,
                    filter:
                      'drop-shadow(0 0 2px rgba(255,60,70,0.55)) drop-shadow(0 0 46px rgba(255,42,54,0.45)) drop-shadow(0 24px 40px rgba(0,0,0,0.6))',
                  }}
                  className="h-full"
                >
                  <img
                    src={portrait}
                    alt="Mindrichkid, motivation video creator"
                    width={820}
                    height={1304}
                    fetchPriority="high"
                    decoding="async"
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)',
                      maskImage: 'linear-gradient(to bottom, #000 76%, transparent 100%)',
                    }}
                    className="h-full w-auto max-w-full select-none object-contain object-bottom"
                    draggable="false"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-2 sm:px-8 sm:pb-10">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/10 pt-6 lg:grid-cols-4">
            {HERO_STATS.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9 + i * 0.1 }}
              >
                <span className="text-xs font-bold text-accent">#0{i + 1}</span>
                <p className="mt-1 text-sm font-medium text-white/90">{s}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Content categories strip */}
      <div className="mx-auto -mt-6 max-w-[96rem] rounded-b-[2rem] bg-surface px-5 pb-6 pt-12 sm:rounded-b-[2.75rem] sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-xs font-semibold leading-snug text-white/90">
            Stories I
            <br className="hidden lg:block" /> Create Around
          </p>
          <div
            className="relative w-full overflow-hidden"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
              maskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
            }}
          >
            <ul className="animate-marquee flex w-max items-center gap-12 py-1">
              {[...CONTENT_CATEGORIES, ...CONTENT_CATEGORIES].map((c, i) => (
                <li
                  key={`${c}-${i}`}
                  aria-hidden={i >= CONTENT_CATEGORIES.length ? 'true' : undefined}
                  className="flex items-center gap-3 whitespace-nowrap text-base font-bold text-white/75"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
