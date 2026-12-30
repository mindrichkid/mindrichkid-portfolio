import { useState } from 'react'
import { Play } from 'lucide-react'
import { Youtube } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Button from './Button.jsx'
import { LINKS, VIDEOS } from './data.js'

function Card({ v }) {
  const [on, setOn] = useState(false)
  const [bad, setBad] = useState(false)
  return (
    <div className="relative aspect-[9/16] w-[210px] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-surface sm:w-[240px]">
      {on ? (
        <iframe
          title={v.title}
          src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          aria-label={`Play ${v.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {!bad && (
            <img
              src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              onError={() => setBad(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-white transition group-hover:scale-110">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-semibold">{v.title}</span>
        </button>
      )}
    </div>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="relative py-20 sm:py-28">
      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Latest Videos"
            title="Roz 1% Better Bano."
            sub="Chhote, powerful shorts. Tap karo aur yahin dekho."
          />
        </div>
      </div>
      <Reveal>
        <div className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:thin]">
          {VIDEOS.map((v) => (
            <Card key={v.id} v={v} />
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
          <Button href={LINKS.youtube} external icon={Youtube} variant="ghost">
            Watch more on YouTube
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
