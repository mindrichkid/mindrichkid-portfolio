import { useState } from 'react'
import { Play } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import Button from './Button.jsx'
import { Youtube } from './Icons.jsx'
import { LINKS, VIDEOS } from './data.js'

function Frame({ v, n }) {
  const [on, setOn] = useState(false)
  const [bad, setBad] = useState(false)
  return (
    <div className="shrink-0 snap-center">
      <div className="relative aspect-[9/16] w-[190px] overflow-hidden border-2 border-[#26181a] bg-[#150a0c] sm:w-[220px]">
        {on ? (
          <iframe
            title={v.title}
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Play ${v.title}`} className="group absolute inset-0 h-full w-full">
            {!bad && (
              <img
                src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                onError={() => setBad(true)}
                className="absolute inset-0 h-full w-full object-cover grayscale-[35%] sepia-[20%] transition duration-500 group-hover:grayscale-0 group-hover:sepia-0"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center border-2 border-white/80 bg-black/40 text-white transition group-hover:bg-accent group-hover:border-accent">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <p className="font-type mt-3 text-center text-[11px] tracking-[0.25em] text-[#efe4cb]/80">
        {String(n).padStart(2, '0')}A &nbsp;▸&nbsp; {v.title.toUpperCase()}
      </p>
    </div>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="relative py-20 sm:py-28">
      <div className="px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Latest Videos" title="Roz 1% Better Bano." sub="Chhote, powerful shorts. Tap karo aur yahin dekho." />
        </div>
      </div>
      <Reveal>
        <div className="mt-10 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
          <div className="filmstrip mx-auto flex w-max min-w-full items-start justify-start gap-5 px-6 sm:justify-center">
            {VIDEOS.map((v, i) => (
              <Frame key={v.id} v={v} n={i + 1} />
            ))}
          </div>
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
