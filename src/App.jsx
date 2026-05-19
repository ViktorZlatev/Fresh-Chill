import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Allergens from './components/Allergens'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Allergens />
        <Gallery />
        <Location />
        <Footer />
      </div>
    </LanguageProvider>
  )
}
