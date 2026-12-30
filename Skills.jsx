import { Compass, Film, Layers, Scissors, Smartphone, Volume2, Eye } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'

const skills = [
  { icon: Scissors, title: 'Video Editing', text: 'Tight, intentional cuts that keep the story moving.' },
  { icon: Film, title: 'Cinematic Storytelling', text: 'Structure and mood borrowed from film.' },
  { icon: Smartphone, title: 'Short-form Content Editing', text: 'Vertical edits built for Shorts and Reels.' },
  { icon: Eye, title: 'Visual Storytelling', text: 'Letting the visuals carry the message.' },
  { icon: Volume2, title: 'Sound Design', text: 'Music and sound that lift every emotion.' },
  { icon: Layers, title: 'Motion Graphics', text: 'Subtle motion that adds polish and emphasis.' },
  { icon: Compass, title: 'Creative Direction', text: 'A clear vision from the first idea to the final frame.' },
]

export default function Skills() {
  return (
    <section id="skills" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="Tools & Skills"
            title="The Craft Behind Every Frame."
            sub="The skills I bring to every project, from the first cut to the final export."
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {skills.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="last:sm:col-span-2">
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-sm border border-white/15 bg-white/[0.03] p-6 backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/[0.06]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide">{title}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
