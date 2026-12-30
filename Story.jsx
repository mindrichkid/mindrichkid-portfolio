import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

// EDIT ME — write your real story here. Keep it honest and short.
const BEATS = [
  { h: 'Shuruaat', t: 'Na bada studio, na team. Sirf ek phone, ek idea aur kuch kar dikhane ki zid.' },
  { h: 'Soch', t: 'Maine dekha ki log motivation dhundhte hain, par system nahi. Isliye videos me sirf josh nahi, seedhi baat rakhta hoon.' },
  { h: 'Aaj', t: 'Mindrichkid ek motivation channel hai: discipline, mindset aur success par cinematic videos. Maqsad: tum roz 1% better bano.' },
]
const tilt = ['-rotate-[1.5deg]', 'rotate-[1deg]', '-rotate-[0.6deg]']

export default function Story() {
  return (
    <section id="story" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Meri Kahani" title="Mera safar, meri zubaan." />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {BEATS.map((b, i) => (
            <Reveal key={b.h} delay={i * 0.08}>
              <div className={`relative ${tilt[i]}`}>
                <span className="tape" aria-hidden="true" />
                <div className="border border-white/15 bg-[#140a0c] px-6 pb-7 pt-9 shadow-[6px_6px_0_rgba(0,0,0,0.6)]">
                  <h3 className="font-script text-4xl leading-none text-accent">{b.h}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/75">{b.t}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
