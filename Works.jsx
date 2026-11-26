import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import VideoCard from './VideoCard.jsx'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import { VIDEOS, YOUTUBE_URL } from './data.js'
import { Play } from 'lucide-react'

export default function Works() {
  const [activeId, setActiveId] = useState(null)

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(255,157,0,0.10), transparent 70%)' }}
      />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="My Work"
            title="Selected Works"
            sub="A collection of my motivational, emotional, and cinematic video edits."
          />
          <Reveal delay={0.1}>
            <Button href={YOUTUBE_URL} variant="ghost" external icon={Play}>
              More on YouTube
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-5 sm:gap-6">
          {VIDEOS.map((v, i) => (
            <div
              key={v.id}
              className="w-full max-w-[340px] sm:w-[calc(50%-12px)] sm:max-w-none lg:w-[calc(33.333%-16px)] xl:w-[calc(20%-19.2px)]"
            >
              <VideoCard video={v} index={i} active={activeId === v.id} onPlay={setActiveId} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
