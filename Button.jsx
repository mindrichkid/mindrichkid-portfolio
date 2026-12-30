import { ArrowUpRight } from 'lucide-react'

const base =
  'font-type group inline-flex items-center gap-3 rounded-[3px] py-1.5 pl-5 pr-1.5 text-[13px] font-bold uppercase tracking-[0.12em] shadow-[4px_4px_0_rgba(0,0,0,0.65)] transition duration-200 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'

const variants = {
  primary:
    'bg-accent text-white hover:shadow-[0_0_40px_-6px_rgba(255,42,54,0.7)] hover:brightness-110',
  light: 'bg-white text-black hover:shadow-[0_0_36px_-8px_rgba(255,255,255,0.55)]',
  ghost:
    'border-2 border-white/30 bg-black/40 text-white hover:border-accent hover:bg-white/10',
}

const circle = {
  primary: 'bg-black text-accent',
  light: 'bg-accent text-white',
  ghost: 'bg-white/10 text-white group-hover:bg-accent group-hover:text-white',
}

export default function Button({
  href,
  variant = 'primary',
  external = false,
  children,
  className = '',
  type,
  icon: Icon = ArrowUpRight,
}) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`grid h-9 w-9 place-items-center rounded-[2px] transition duration-300 group-hover:rotate-12 ${circle[variant]}`}
      >
        <Icon size={16} strokeWidth={2.4} aria-hidden="true" />
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type={type || 'button'} className={cls}>
      {inner}
    </button>
  )
}
