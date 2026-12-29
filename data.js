// ─────────────────────────────────────────────────────────
//  EDIT ME — site-wide content lives here
// ─────────────────────────────────────────────────────────

// Replace with your real email address. Shown in the Contact section
// and used as the destination of the contact form.
export const CONTACT_EMAIL = 'ansan13114192118@gmail.com'

export const NAV = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'My Work', href: '#work', id: 'work' },
  { label: 'Skills', href: '#skills', id: 'skills' },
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
  'Faceless YouTube Channel',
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
export const WORK_PIN_SALT = 'mindrichkid::'
export const WORK_PIN_HASH = '5a9c72b07cb31a405e242927ead1ce700d8dd76b8d9e4abd5fc9283024a4557d'
