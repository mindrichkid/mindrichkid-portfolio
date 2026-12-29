import { NAV, QUOTES } from './data.js'
import dp from './dp.webp'
import Wordmark from './Wordmark.jsx'

export default function Footer() {
  return (
    <footer className="px-5 pb-10 pt-6 sm:px-8">
      <p className="mx-auto mb-10 max-w-2xl text-center text-base font-medium italic text-white/70 sm:text-lg">
        &ldquo;{QUOTES[9]}&rdquo;
      </p>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-muted md:flex-row">
        <a href="#home" className="flex items-center gap-2 font-extrabold tracking-[0.14em] text-white">
          <img src={dp} alt="" width="28" height="28" className="h-7 w-7 rounded-full object-cover ring-2 ring-accent/70" />
          <Wordmark className="text-lg" />
        </a>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={n.href} className="transition hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <p>© {new Date().getFullYear()} Mindrichkid. All rights reserved.</p>
      </div>
    </footer>
  )
}
