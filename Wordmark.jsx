/* MIND in bold sans caps, richkid in elegant serif italic. */
export default function Wordmark({ className = '' }) {
  return (
    <span aria-label="MINDRICHKID" className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span aria-hidden="true" className="font-sans font-extrabold tracking-[0.04em] text-neon">
        MIND
      </span>
      <span aria-hidden="true" className="font-script -ml-[0.02em] font-bold text-accent" style={{ fontSize: '1.12em', lineHeight: 0.8 }}>
        richkid
      </span>
    </span>
  )
}
