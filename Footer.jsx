import { NAV, YOUTUBE_URL } from './data.js'

export default function Footer() {
  return (
    <footer className="px-5 pb-10 pt-6 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-muted md:flex-row">
        <a href="#home" className="flex items-center gap-2 font-extrabold tracking-[0.14em] text-white">
          <span className="h-2 w-2 rounded-full bg-accent" />
          MINDRICHKID
        </a>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={n.href} className="transition hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
              YouTube
            </a>
          </li>
        </ul>
        <p>© {new Date().getFullYear()} Mindrichkid. All rights reserved.</p>
      </div>
    </footer>
  )
}
