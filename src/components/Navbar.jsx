import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const flags = { bg: '🇧🇬', en: '🇬🇧' }

const scrollTo = (href) => {
  const el = document.querySelector(href)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function Navbar() {
  const { lang, dark, tr, toggleLang, toggleDark } = useLang()
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMobile,   setIsMobile]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onScroll()
    onResize()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const links = [
    { href: '#about',    label: tr.nav.about    },
    { href: '#menu',     label: tr.nav.menu     },
    { href: '#gallery',  label: tr.nav.gallery  },
    { href: '#location', label: tr.nav.location },
  ]

  const go = (href) => {
    setMobileOpen(false)
    setTimeout(() => scrollTo(href), 60)
  }

  const nextLang = lang === 'bg' ? 'en' : 'bg'

  // On mobile hero (not scrolled), everything is over a dark photo — use white
  const onDarkPhoto = isMobile && !scrolled
  const mobileIconColor = onDarkPhoto ? 'rgba(255,255,255,0.88)' : 'var(--ink-2)'
  const mobileHamColor  = onDarkPhoto ? '#ffffff' : 'var(--ink)'

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? (dark ? 'rgba(13,13,12,0.92)' : 'rgba(247,244,239,0.92)')
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--bd)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between h-15.5">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer leading-none"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.25rem', fontWeight: 500 }}
        >
          <span style={{ color: 'var(--fresh)' }}>F</span>
          <span style={{ color: onDarkPhoto ? 'rgba(255,255,255,0.92)' : 'var(--ink)' }}>resh</span>
          <span style={{ color: 'var(--zest)', margin: '0 2px' }}>&</span>
          <span style={{ color: '#fbbf24' }}>C</span>
          <span style={{ color: onDarkPhoto ? 'rgba(255,255,255,0.92)' : 'var(--ink)' }}>hill</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-9">
          {links.map(l => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className="text-[11px] tracking-[0.14em] uppercase font-medium cursor-pointer transition-colors duration-200"
              style={{ color: 'var(--ink-2)' }}
              onMouseEnter={e => e.target.style.color = 'var(--ink)'}
              onMouseLeave={e => e.target.style.color = 'var(--ink-2)'}
            >
              {l.label}
            </button>
          ))}

          <div className="flex items-center gap-4 ml-2 pl-5" style={{ borderLeft: '1px solid var(--bd)' }}>
            <button
              onClick={toggleLang}
              className="text-[11px] tracking-[0.14em] uppercase font-light cursor-pointer transition-opacity duration-200 hover:opacity-60"
              style={{ color: 'var(--fresh)', fontFamily: 'Inter, sans-serif' }}
              aria-label="Switch language"
            >
              {nextLang}
            </button>
            <button
              onClick={toggleDark}
              className="cursor-pointer transition-opacity duration-200 hover:opacity-60 flex items-center"
              style={{ color: '#fbbf24' }}
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 cursor-pointer transition-opacity duration-200 hover:opacity-60"
          >
            <span style={{ fontSize: '15px', lineHeight: 1 }}>{flags[nextLang]}</span>
            <span className="text-[11px] uppercase font-light" style={{ color: mobileIconColor, fontFamily: 'Inter, sans-serif' }}>
              {nextLang}
            </span>
          </button>
          <button
            onClick={toggleDark}
            className="cursor-pointer transition-opacity duration-200 hover:opacity-60"
            style={{ color: mobileIconColor }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="cursor-pointer"
            style={{ color: mobileHamColor }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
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
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden"
            style={{
              background: dark ? 'rgba(13,13,12,0.52)' : 'rgba(247,244,239,0.52)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              borderTop: '1px solid var(--bd)',
            }}
          >
            <div className="px-6 py-7 flex flex-col gap-6">
              {links.map(l => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="text-[13px] tracking-[0.18em] uppercase font-medium text-left cursor-pointer"
                  style={{ color: 'var(--ink-2)' }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
