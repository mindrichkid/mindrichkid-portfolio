import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { POSTS, QUOTES } from './data.js'

const dayOfYear = () => {
  const d = new Date()
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000)
}

export default function Blog() {
  const quote = QUOTES[dayOfYear() % QUOTES.length]
  return (
    <section id="blog" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Blog & Suvichar" title="Padho. Seekho. Amal karo." />

        <Reveal className="mt-10">
          <div className="rounded-3xl border border-gold/25 bg-gradient-to-br from-[#1c0a0d] to-surface p-6 sm:p-9">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold">AAJ KA SUVICHAR</p>
            <p className="mt-4 max-w-3xl text-2xl font-bold leading-snug sm:text-3xl">&ldquo;{quote}&rdquo;</p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.file} delay={i * 0.08}>
              <a
                href={p.file}
                className="group flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-6 transition hover:border-accent/50 sm:p-7"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-accent">{p.read} PADHAI</p>
                <h3 className="mt-3 text-xl font-bold leading-snug">{p.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/65">{p.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition group-hover:text-accent">
                  Padho <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
