import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// EDIT ME: write your real story here. Keep it honest and short.
const BEATS = [
  { h: 'Shuruaat', t: 'Na bada studio, na team. Sirf ek phone, ek idea aur kuch kar dikhane ki zid.' },
  { h: 'Soch', t: 'Maine dekha ki log motivation dhundhte hain, par system nahi. Isliye videos me sirf josh nahi, seedhi baat rakhta hoon.' },
  { h: 'Aaj', t: 'Mindrichkid ek motivation channel hai: discipline, mindset aur success par cinematic videos. Maqsad: tum roz 1% better bano.' },
]

export default function Story() {
  return (
    <section id="story" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Meri Kahani" title="Mera safar, meri zubaan." />
        <ol className="mt-12 max-w-3xl">
          {BEATS.map((b, i) => (
            <Reveal key={b.h} delay={i * 0.08}>
              <li className="grid grid-cols-[3.2rem_1fr] gap-x-4 border-t border-white/15 py-7 sm:grid-cols-[5rem_1fr] sm:gap-x-8">
                <span className="font-display text-4xl font-black leading-none text-accent sm:text-6xl">{i + 1}</span>
                <div>
                  <h3 className="font-script text-3xl leading-none sm:text-4xl">{b.h}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base">{b.t}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
