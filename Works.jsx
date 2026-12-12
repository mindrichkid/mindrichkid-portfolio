import { useState } from 'react'
import { ExternalLink, Monitor, Smartphone } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { WEBSITES } from './data.js'

function WebCard({ site }) {
  const [mode, setMode] = useState('desktop')
  const mobile = mode === 'mobile'

  return (
    <article
      id={`work-panel-${site.file}`}
      role="tabpanel"
      aria-label={site.title}
      className="overflow-hidden rounded-3xl border border-white/10 bg-surface transition duration-500 hover:border-accent/40 hover:shadow-[0_0_60px_-12px_rgba(255,157,0,0.4)]"
    >
      {/* browser top bar */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/40 px-4 py-3">
        <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-4 py-1.5 text-center text-xs text-white/50">
          {site.file}
        </span>
        <div role="group" aria-label="Preview size" className="hidden gap-1 rounded-full bg-white/[0.06] p-1 sm:flex">
          {[
            ['desktop', Monitor, 'Desktop view'],
            ['mobile', Smartphone, 'Mobile view'],
          ].map(([key, Icon, label]) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-pressed={mode === key}
              onClick={() => setMode(key)}
              className={`grid h-7 w-9 place-items-center rounded-full transition ${
                mode === key ? 'bg-accent text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* live website preview */}
      <div className="flex justify-center bg-[#0b0b0b] sm:p-4">
        <iframe
          src={`./${site.file}`}
          title={`${site.title} website preview`}
          loading="lazy"
          sandbox="allow-scripts allow-popups allow-forms allow-same-origin"
          className={`h-[520px] border-0 bg-white transition-all duration-500 sm:h-[640px] ${
            mobile ? 'w-[390px] max-w-full sm:rounded-2xl' : 'w-full sm:rounded-xl'
          }`}
        />
      </div>

      {/* details */}
      <div className="flex flex-col gap-6 border-t border-white/10 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{site.type}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{site.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{site.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {site.features.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={`./${site.file}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-accent py-1.5 pl-6 pr-1.5 text-sm font-semibold text-black transition duration-300 hover:shadow-[0_0_40px_-6px_rgba(255,157,0,0.7)] active:scale-[0.97] lg:self-auto"
        >
          Open Live Website
          <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-accent transition group-hover:rotate-45">
            <ExternalLink size={16} aria-hidden="true" />
          </span>
        </a>
      </div>
    </article>
  )
}

export default function Works() {
  const [active, setActive] = useState(0)
  const site = WEBSITES[active]

  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(255,157,0,0.10), transparent 70%)' }}
      />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Work"
          title="Websites I Build"
          sub="Modern, fast and fully responsive websites for businesses. Pick a website, scroll inside the preview to explore, or open the full site."
        />

        {/* website picker */}
        {WEBSITES.length > 1 && (
          <Reveal className="mt-12">
            <div
              role="tablist"
              aria-label="Choose a website"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
            >
              {WEBSITES.map((w, i) => (
                <button
                  key={w.file}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  aria-controls={`work-panel-${w.file}`}
                  onClick={() => setActive(i)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                    active === i
                      ? 'border-accent bg-accent text-black'
                      : 'border-white/15 bg-white/[0.04] text-white/80 hover:border-accent/50 hover:text-white'
                  }`}
                >
                  {w.type.replace(' Website', '')}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        <div className={WEBSITES.length > 1 ? 'mt-8' : 'mt-14'}>
          <Reveal>
            <WebCard key={site.file} site={site} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
