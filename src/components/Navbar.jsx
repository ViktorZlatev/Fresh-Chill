import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function Navbar() {
  const { lang, toggle, tr } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: tr.nav.about },
    { href: '#menu', label: tr.nav.menu },
    { href: '#gallery', label: tr.nav.gallery },
    { href: '#location', label: tr.nav.location },
  ]

  const scrollTo = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-fresh-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-heading text-xl font-bold tracking-tight cursor-pointer"
        >
          <span className="text-fresh-500">Fresh</span>
          <span className="text-zest-500 mx-1">&</span>
          <span className="text-chill-400">Chill</span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-sm font-medium text-gray-600 hover:text-fresh-600 transition-colors duration-200 cursor-pointer"
            >
              {link.label}
            </button>
          ))}

          {/* Language toggle */}
          <button
            onClick={toggle}
            className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-fresh-200 bg-white hover:bg-fresh-50 transition-all duration-200 text-xs font-semibold text-fresh-700 cursor-pointer"
          >
            <span className={lang === 'bg' ? 'opacity-100' : 'opacity-40'}>BG</span>
            <span className="text-gray-300">|</span>
            <span className={lang === 'en' ? 'opacity-100' : 'opacity-40'}>EN</span>
          </button>
        </div>

        {/* Mobile: lang + burger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggle}
            className="px-2.5 py-1 rounded-full border border-fresh-200 bg-white text-xs font-semibold text-fresh-700 cursor-pointer"
          >
            {lang === 'bg' ? 'EN' : 'BG'}
          </button>
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="p-2 text-gray-600 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-fresh-100 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-base font-medium text-gray-700 hover:text-fresh-600 text-left transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
