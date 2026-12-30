import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, sub, align = 'left', className = '' }) {
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <p className="font-type mb-4 flex items-center gap-2.5 text-[13px] uppercase tracking-[0.28em] text-white/70">
        <span className="rec" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[2.1rem] font-bold leading-[1.12] tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </Reveal>
  )
}
