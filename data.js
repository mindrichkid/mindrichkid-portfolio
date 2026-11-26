// ─────────────────────────────────────────────────────────
//  EDIT ME — site-wide content lives here
// ─────────────────────────────────────────────────────────

// Replace with your real email address. Shown in the Contact section
// and used as the destination of the contact form.
export const CONTACT_EMAIL = 'youremail@example.com'

export const YOUTUBE_URL = 'https://youtube.com/@mindrichkid'

export const NAV = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'My Work', href: '#work', id: 'work' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

// The five YouTube Shorts (IDs taken from the exact links provided)
export const VIDEOS = [
  { n: '01', id: 'wR4R98-mZ9Q' },
  { n: '02', id: 'zokpOxgaO_Q' },
  { n: '03', id: '_-eXWipfsBA' },
  { n: '04', id: 'ROgambBBeHw' },
  { n: '05', id: 'HNLWayULb_Y' },
].map((v) => ({ ...v, url: `https://youtube.com/shorts/${v.id}` }))

export const HERO_STATS = [
  'Video Editing',
  'Cinematic Storytelling',
  'Short-form Content',
  'Creative Direction',
]

export const CONTENT_CATEGORIES = [
  'Motivation',
  'Discipline',
  'Emotional Stories',
  'Self Improvement',
  'Success Mindset',
  'Life Reality',
]
