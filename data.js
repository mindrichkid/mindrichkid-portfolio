// ─────────────────────────────────────────────────────────
//  EDIT ME — site-wide content lives here
// ─────────────────────────────────────────────────────────

// Replace with your real email address. Shown in the Contact section
// and used as the destination of the contact form.
export const CONTACT_EMAIL = 'ansan13114192118@gmail.com'

export const NAV = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Videos', href: '#videos', id: 'videos' },
  { label: 'Free PDF', href: '#gift', id: 'gift' },
  { label: 'Blog', href: '#blog', id: 'blog' },
  { label: 'My Work', href: '#work', id: 'work' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

// ── Websites shown in "My Work" ──────────────────────────
// To add another website: upload its .html file to the repo (same place as
// this file), then add one more block below with the same file name.
export const WEBSITES = [
  {
    file: 'iron-plus-gym.html',
    blurb: 'Programs, trainers, pricing and a BMI calculator.',
    thumb: 'site-thumb-gym.webp',
    title: 'Iron Plus Gym',
    type: 'Gym Website',
    description:
      'A complete responsive gym website with programs, trainers, pricing plans, a BMI calculator and a WhatsApp join form.',
    features: ['Fully Responsive', 'Pricing Plans', 'BMI Calculator', 'WhatsApp Booking'],
  },
  {
    file: 'dental-pro.html',
    blurb: 'Treatments, doctor profile and WhatsApp appointments.',
    thumb: 'site-thumb-dental.webp',
    title: 'SmileCare Dental Clinic',
    type: 'Dental Clinic Website',
    description:
      'A clean, trustworthy dental clinic website with treatments, doctor profile, hygiene standards, patient reviews, Google Maps directions and a WhatsApp appointment form.',
    features: ['Fully Responsive', 'Treatments & Doctor', 'WhatsApp Appointments', 'Google Maps Directions'],
  },
  {
    file: 'guddu-sofa-furniture.html',
    blurb: 'Product catalogue with WhatsApp price enquiry.',
    thumb: 'site-thumb-guddu.webp',
    title: 'Guddu Sofa Furniture',
    type: 'Furniture Showroom Website',
    description:
      'A bold furniture showroom website with category tiles, a filterable product catalogue, price enquiries on WhatsApp, a photo gallery and Google Maps directions.',
    features: ['Fully Responsive', 'Product Catalogue', 'WhatsApp Enquiry', 'Google Maps Directions'],
  },
  {
    file: 'hotel-diplomat.html',
    blurb: 'Cloud-reveal intro, animated menu and table booking.',
    thumb: 'site-thumb-hotel.webp',
    title: 'Hotel Diplomat',
    type: 'Restaurant & Hotel Website',
    description:
      'A dark, premium restaurant and hotel website with a cloud-reveal scroll intro, rotating dish plates, an animated menu, rooms, party hall, rating highlights and a WhatsApp table booking form. Sample design.',
    features: ['Scroll Animations', 'Animated Menu', 'Table & Room Booking', 'Fully Responsive'],
  },
  {
    file: 'barud-coaching.html',
    blurb: 'Class 1 to 12 fees, timing and one-tap contact.',
    thumb: 'site-thumb-coaching.webp',
    title: 'Barud Coaching Center',
    type: 'Coaching Center Website',
    description:
      'A coaching-center website for Class 1 to 12 with fees table, batch timing, teacher profiles, Google Maps and one-tap Call and WhatsApp.',
    features: ['Class 1 to 12', 'Fees & Timing', 'Call & WhatsApp', 'Fully Responsive'],
  },
]

export const HERO_STATS = [
  'Motivation Videos',
  'Cinematic Storytelling',
  'Motivation YouTube Channel',
  'Short-form Content',
]

export const CONTENT_CATEGORIES = [
  'Motivation',
  'Discipline',
  'Emotional Stories',
  'Self Improvement',
  'Success Mindset',
  'Life Reality',
]

// ── Motivational lines (hero, quote bands, footer) ───────
export const QUOTES = [
  "Don't let the noise of others' opinions drown out your own inner voice.",
  'Most of the important things in the world have been accomplished by people who have kept on trying when there seemed to be no hope at all.',
  'It takes 20 years to make an overnight success.',
  "I've failed over and over and over again in my life. And that is why I succeed.",
  'You have power over your mind, not outside events. Realize this, and you will find strength.',
  'The only way to do great work is to love what you do.',
  'Success is walking from failure to failure with no loss of enthusiasm.',
  'Easy does not exist. Either you choose your hard, or life chooses for you.',
  'Loneliness is not a side effect of success. It is a requirement.',
  'Work in silence. Let your results make the noise.',
]

// ── "My Work" PIN lock ───────────────────────────────────
// The PIN is never stored as plain text. To change it, ask Claude for a new
// hash, or compute SHA-256 of  WORK_PIN_SALT + yourPin  and paste it below.
export const WORK_PIN_SALT = 'mindrichkid::v2::'
export const WORK_PIN_HASH = '03b85c1ece6326298156d24b19f670716a335526319761365a33610e30cfb2ce'


// ── Channel links ────────────────────────────────────────
// WhatsApp channel / Telegram: paste the link between the quotes and the
// button appears automatically. Leave '' to keep it hidden.
export const LINKS = {
  youtube: 'https://youtube.com/@mindrichkid',
  instagram: 'https://www.instagram.com/mindrichkid2',
  facebook: 'https://www.facebook.com/share/1S3GXnQYiB/',
  whatsappChannel: '',
  telegram: '',
}

// ── Free gift lead capture ───────────────────────────────
// Free key from web3forms.com (enter your email there, they send you a key).
// Paste it here and every Name + WhatsApp/Email goes to your inbox.
// Empty = the PDF still downloads, but no details are collected.
export const WEB3FORMS_KEY = ''

// ── Paid PDF (UPI) ───────────────────────────────────────
// Put your UPI ID (e.g. 'name@okhdfcbank') between the quotes.
// Empty = PDF stays FREE (name + number form only).
export const UPI_ID = ''
export const UPI_NAME = 'Mindrichkid'
export const PDF_PRICE = 29

// ── Latest videos (YouTube Shorts IDs) ───────────────────
export const VIDEOS = [
  { id: 'xXjSoxI6Pfo', title: 'Mindset Short #1' },
  { id: 'C02_z2d5kVQ', title: 'Mindset Short #2' },
  { id: 'zokpOxgaO_Q', title: 'Mindset Short #3' },
  { id: 'bTQrvsI90Cc', title: 'Mindset Short #4' },
  { id: 'wR4R98-mZ9Q', title: 'Mindset Short #5' },
]

// ── Courses (coming soon, no prices yet) ─────────────────
export const COURSES = [
  { big: 'MORNING', title: 'Morning Routine Course', text: 'Subah ka ek system jo poora din badal de.', tag: 'Course' },
  { big: 'DISCIPLINE', title: 'Discipline Challenge, 21 Din', text: 'Roz ek mission. 21 din me aadat ban jaati hai.', tag: 'Challenge' },
  { big: 'CONFIDENCE', title: 'Communication & Confidence', text: 'Bolna seekho, dar nikaalo, logon ke saamne tikke raho.', tag: 'Course' },
]

// ── Blog posts (static pages in the repo root) ───────────
export const POSTS = [
  {
    file: 'blog-subah-jaldi-kaise-uthe.html',
    title: 'Subah jaldi kaise uthe?',
    text: '5 chhote steps jo alarm se ladai khatam kar dete hain.',
    read: '2 min',
  },
  {
    file: 'blog-padhai-me-mann-kaise-lagaye.html',
    title: 'Padhai me mann kaise lagaye?',
    text: 'Focus ki problem motivation ki nahi, system ki hoti hai.',
    read: '2 min',
  },
  {
    file: 'blog-discipline-motivation-nahi-system.html',
    title: 'Discipline motivation nahi, system hai',
    text: 'Mood pe chalne wale log jeet nahi paate. System pe chalo.',
    read: '2 min',
  },
]
