import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// EDIT ME — write your real story here. Keep it honest and short.
const BEATS = [
  { h: 'Shuruaat', t: 'Na studio, na team, na face camera pe. Sirf ek phone, ek idea aur kuch kar dikhane ki zid.' },
  { h: 'Soch', t: 'Maine dekha ki log motivation dhundhte hain, par system nahi. Isliye videos me sirf josh nahi, seedhi baat rakhta hoon.' },
  { h: 'Aaj', t: 'Mindrichkid ek faceless channel hai: discipline, mindset aur success par cinematic shorts. Maqsad: tum roz 1% better bano.' },
]

export default function Story() {
  return (
    <section id="story" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Meri Kahani" title="Chehra nahi, soch dikhti hai." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {BEATS.map((b, i) => (
            <Reveal key={b.h} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-surface p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold tracking-wide text-gold">{b.h}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">{b.t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
