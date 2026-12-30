import { Rocket } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { COURSES } from './data.js'

export default function Courses() {
  return (
    <section id="courses" className="relative px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Courses & Challenges"
          title="Agla level yahan hai."
          sub="Jo free guide se aage jaana chahte hain, unke liye. Jaldi aa raha hai."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {COURSES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-6 sm:p-7">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent">
                  <Rocket size={20} aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold tracking-[0.18em] text-gold">{c.tag.toUpperCase()}</p>
                <h3 className="mt-2 text-xl font-bold leading-snug">{c.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/65">{c.text}</p>
                <a
                  href="#gift"
                  className="mt-6 inline-flex w-fit items-center rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-accent/60 hover:text-white"
                >
                  Coming soon · Free guide lo
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
