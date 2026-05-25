import { useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Loader           from './components/Loader'
import Navbar           from './components/Navbar'
import Hero             from './components/Hero'
import FeaturedDrinks   from './components/FeaturedDrinks'
import About            from './components/About'
import Menu             from './components/Menu'
import Allergens        from './components/Allergens'
import Gallery          from './components/Gallery'
import Reviews          from './components/Reviews'
import Location         from './components/Location'
import Footer           from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <LanguageProvider>
      <Loader onDone={() => setLoaded(true)} />
      <div
        className="min-h-screen"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease 0.1s',
        }}
      >
        <Navbar />
        <Hero />
        <FeaturedDrinks />
        <About />
        <Menu />
        <Allergens />
        <Gallery />
        <Reviews />
        <Location />
        <Footer />
      </div>
    </LanguageProvider>
  )
}
