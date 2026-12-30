// Light client-side spam protection: a hidden honeypot field plus a cooldown
// between submissions. Real server-side limits come from the form service.
const mem = {}

export function tooSoon(key, ms = 30000) {
  const now = Date.now()
  let last = mem[key] || 0
  try {
    last = Math.max(last, Number(localStorage.getItem(key)) || 0)
  } catch {
    /* ignore */
  }
  if (now - last < ms) return true
  mem[key] = now
  try {
    localStorage.setItem(key, String(now))
  } catch {
    /* ignore */
  }
  return false
}

// Strip control characters and cap the length of anything typed by a visitor.
export const clean = (v, max = 200) =>
  String(v ?? '')
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .trim()
    .slice(0, max)

export const HONEYPOT_STYLE = { position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }
