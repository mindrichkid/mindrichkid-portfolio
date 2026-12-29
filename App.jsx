import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import About from './About.jsx'
import Works from './Works.jsx'
import Universe from './Universe.jsx'
import Skills from './Skills.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import { QuoteBreak, QuoteMarquee } from './Quotes.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <QuoteMarquee />
        <Works />
        <QuoteBreak index={6} />
        <Universe />
        <QuoteBreak index={7} />
        <Skills />
        <QuoteBreak index={8} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
