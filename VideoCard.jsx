import { useState } from 'react'
import { ExternalLink, Play } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function VideoCard({ video, active, onPlay, index }) {
  const [thumbOk, setThumbOk] = useState(true)

  return (
    <Reveal delay={(index % 3) * 0.08} className="w-full">
      <article>
        <div className="group relative aspect-[9/16] overflow-hidden rounded-3xl border border-white/10 bg-surface transition duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_0_55px_-8px_rgba(255,157,0,0.45)]">
          {active ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
              title={`MINDRICHKID video edit ${video.n}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={() => onPlay(video.id)}
              aria-label={`Play video ${video.n}`}
              className="absolute inset-0 block h-full w-full cursor-pointer text-left"
            >
              {thumbOk && (
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={() => setThumbOk(false)}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              )}
              {/* cinematic overlay */}
              <span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(80% 50% at 50% 100%, rgba(255,157,0,0.28), transparent 70%), linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%)',
                }}
              />
              {/* play button */}
              <span className="absolute inset-0 grid place-items-center">
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-accent text-black shadow-[0_0_40px_rgba(255,157,0,0.55)] transition duration-300 group-hover:scale-110">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.4s]"
                  />
                  <Play size={24} fill="currentColor" strokeWidth={0} className="relative ml-1" />
                </span>
              </span>
            </button>
          )}

          <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-bold tracking-widest backdrop-blur-md">
            {video.n}
          </span>
        </div>

        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-accent"
        >
          Watch on YouTube
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </article>
    </Reveal>
  )
}
