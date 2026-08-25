import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Navbar from './components/Navbar'
import PanoramicHero from './components/PanoramicHero'
import About from './components/About'
import Accommodation from './components/Accommodation'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import LocationMap from './components/LocationMap'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { applyDocumentDirection } from './i18n'

export default function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    applyDocumentDirection(i18n.language)
  }, [i18n.language])

  return (
    <div className="min-h-screen bg-pearl">
      <Navbar />
      <main>
        <PanoramicHero />
        <About />
        <Accommodation />
        <Activities />
        <Gallery />
        <Booking />
        <LocationMap />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
