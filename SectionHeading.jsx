import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, sub, align = 'left', className = '' }) {
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <p className="mb-3 text-sm font-semibold tracking-wide text-accent">{eyebrow}</p>
      <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </Reveal>
  )
}
