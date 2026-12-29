/* MIND in a typewriter stamp, richkid in a brush script: same idea as the channel DP. */
export default function Wordmark({ className = '' }) {
  return (
    <span aria-label="MINDRICHKID" className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span aria-hidden="true" className="font-type text-neon">
        MIND
      </span>
      <span aria-hidden="true" className="font-script -ml-[0.04em] text-accent" style={{ fontSize: '1.4em', lineHeight: 0.8 }}>
        richkid
      </span>
    </span>
  )
}
