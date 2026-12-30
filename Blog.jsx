import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { POSTS, QUOTES } from './data.js'

const dayOfYear = () => {
  const d = new Date()
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000)
}
const tilt = ['-rotate-[1.2deg]', 'rotate-[0.8deg]', '-rotate-[0.5deg]']

export default function Blog() {
  const quote = QUOTES[dayOfYear() % QUOTES.length]
  return (
    <section id="blog" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Blog & Suvichar" title="Padho. Seekho. Amal karo." />

        <Reveal className="mt-10">
          <div className="relative mx-auto max-w-3xl border-2 border-dashed border-gold/60 bg-[#1a0d0f] px-6 py-8 sm:px-10">
            <p className="font-type text-[12px] tracking-[0.3em] text-gold">▌AAJ KA SUVICHAR</p>
            <p className="font-display mt-4 text-xl italic leading-snug text-white sm:text-2xl">&ldquo;{quote}&rdquo;</p>
            <p className="font-script mt-4 text-right text-2xl text-accent">- Mindrichkid</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.file} delay={i * 0.08}>
              <div className={`relative ${tilt[i]} transition duration-300 hover:rotate-0`}>
                <span className="tape" aria-hidden="true" />
                <a href={p.file} className="paper font-display group block px-6 pb-7 pt-8">
                  <p className="border-b-2 border-double border-black/50 pb-2 text-[10px] tracking-[0.3em]">MINDRICHKID TIMES · {p.read.toUpperCase()}</p>
                  <h3 className="font-display mt-4 text-[1.4rem] font-black leading-[1.15]">{p.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed">{p.text}</p>
                  <span className="mt-5 inline-block text-[12px] font-bold uppercase tracking-[0.2em] underline underline-offset-4 group-hover:text-[#b0101c]">Poora padho ▸</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
