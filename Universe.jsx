import { Crown, Film, Flame, Heart, Target, TrendingUp } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const items = [
  { icon: Flame, title: 'Motivation', text: 'Words and visuals that push people to start and keep going.' },
  { icon: Target, title: 'Discipline', text: 'Consistency, focus, and the quiet work behind every win.' },
  { icon: Heart, title: 'Emotional Storytelling', text: 'Stories cut to be felt, with pacing and sound that land.' },
  { icon: Film, title: 'Cinematic Editing', text: 'Rhythm, colour, and motion that give short-form a film-like feel.' },
  { icon: TrendingUp, title: 'Self Improvement', text: 'Edits built around growth, habits, and becoming better.' },
  { icon: Crown, title: 'Success Mindset', text: 'The mindset side of winning, told with visual impact.' },
]

export default function Universe() {
  return (
    <section id="universe" className="relative px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Creative Style"
          title="My Creative Universe"
          sub="The themes I keep coming back to, and the feeling I edit every video around."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-surface p-7 transition duration-500 hover:-translate-y-1 hover:border-accent/40">
                <span
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-40 transition duration-700 group-hover:scale-125 group-hover:opacity-100"
                  style={{ background: 'radial-gradient(closest-side, rgba(255,157,0,0.28), transparent)' }}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-transparent transition duration-700 group-hover:scale-x-100"
                />
                <div className="relative flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition duration-500 group-hover:bg-accent group-hover:text-black">
                    <Icon size={22} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-white/30">0{i + 1}</span>
                </div>
                <h3 className="relative mt-10 text-xl font-bold tracking-tight">{title}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
