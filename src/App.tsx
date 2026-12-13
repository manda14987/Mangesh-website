import { About } from './components/About'
import { AudienceGroups } from './components/AudienceGroups'
import { Contact } from './components/Contact'
import { Courses } from './components/Courses'
import { CTABanner } from './components/CTABanner'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { MeaningStrip } from './components/MeaningStrip'
import { Methodology } from './components/Methodology'
import { Navbar } from './components/Navbar'
import { Testimonials } from './components/Testimonials'
import { WhatsAppButton } from './components/WhatsAppButton'
import { WhyChooseUs } from './components/WhyChooseUs'

function App() {
  return (
    <div className="site-3d min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-navy focus:shadow"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="pb-4">
        <Hero />
        <Marquee />
        <MeaningStrip />
        <Courses />
        <AudienceGroups />
        <About />
        <WhyChooseUs />
        <Methodology />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
