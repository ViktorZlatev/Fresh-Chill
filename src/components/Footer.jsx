import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)
import { useLang } from '../context/LanguageContext'

export default function Footer() {
  const { tr } = useLang()
  const year = new Date().getFullYear()

  const links = [
    { href: '#about', label: tr.nav.about },
    { href: '#menu', label: tr.nav.menu },
    { href: '#gallery', label: tr.nav.gallery },
    { href: '#location', label: tr.nav.location },
  ]

  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-3">
              <span className="text-fresh-400">Fresh</span>
              <span className="text-zest-400 mx-1">&</span>
              <span className="text-chill-300">Chill</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">{tr.footer.tagline}</p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-fresh-500 transition-colors duration-200 cursor-pointer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-fresh-500 transition-colors duration-200 cursor-pointer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              {tr.footer.links}
            </p>
            <ul className="space-y-2.5">
              {links.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              {tr.footer.contact}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-gray-400">
              <MapPin size={16} className="flex-shrink-0 mt-0.5 text-fresh-400" />
              <span className="leading-relaxed">{tr.location.address}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          © {year} Fresh & Chill. {tr.footer.rights}
        </div>
      </div>
    </footer>
  )
}
