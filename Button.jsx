import { ArrowUpRight } from 'lucide-react'

const base =
  'group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold transition duration-300 active:scale-[0.97]'

const variants = {
  primary:
    'bg-accent text-black hover:shadow-[0_0_40px_-6px_rgba(255,157,0,0.7)] hover:brightness-110',
  light: 'bg-white text-black hover:shadow-[0_0_36px_-8px_rgba(255,255,255,0.55)]',
  ghost:
    'border border-white/15 bg-white/[0.06] text-white backdrop-blur-md hover:border-accent/50 hover:bg-white/10',
}

const circle = {
  primary: 'bg-black text-accent',
  light: 'bg-accent text-black',
  ghost: 'bg-white/10 text-white group-hover:bg-accent group-hover:text-black',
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
        className={`grid h-9 w-9 place-items-center rounded-full transition duration-300 group-hover:rotate-45 ${circle[variant]}`}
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
