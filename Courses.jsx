import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { COURSES } from './data.js'

export default function Courses() {
  return (
    <section id="courses" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Courses & Challenges" title="Agla level yahan hai." sub="Jo guide se aage jaana chahte hain, unke liye. Jaldi aa raha hai." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {COURSES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="relative flex h-full min-h-[360px] flex-col border-2 border-white/25 bg-gradient-to-b from-[#2a0a0e] via-[#15080a] to-[#0a0405] p-2">
                <div className="flex h-full flex-col border border-white/15 p-5">
                  <p className="font-type flex items-center justify-between text-[11px] tracking-[0.3em] text-white/60">
                    <span>{c.tag.toUpperCase()}</span>
                    <span className="stamp text-gold" style={{ transform: 'rotate(4deg)', fontSize: 10 }}>Coming soon</span>
                  </p>
                  <p className="outline-text font-display mt-10 text-[clamp(1.5rem,7.5vw,2.4rem)] font-black leading-none md:text-[1.7rem] lg:text-[1.9rem] xl:text-[2.15rem]">{c.big}</p>
                  <h3 className="font-script mt-3 text-2xl font-semibold leading-tight text-accent">{c.title}</h3>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/65">{c.text}</p>
                  <a href="#gift" className="font-type mt-6 text-[12px] uppercase tracking-[0.2em] text-gold underline underline-offset-4">
                    Pehle PDF lo ▸
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
