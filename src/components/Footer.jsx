import { MapPin } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

export default function Footer() {
  const { tr } = useLang()
  const year = new Date().getFullYear()

  const links = [
    { href: '#about',    label: tr.nav.about    },
    { href: '#menu',     label: tr.nav.menu     },
    { href: '#gallery',  label: tr.nav.gallery  },
    { href: '#location', label: tr.nav.location },
  ]

  return (
    <footer style={{ background: '#0A0A09' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-16 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div>
            <h3
              className="mb-3 leading-none"
              style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.25rem', fontWeight: 500 }}
            >
              <span style={{ color: '#4ade80' }}>Fresh</span>
              <span style={{ color: '#fb923c', margin: '0 2px' }}>&</span>
              <span style={{ color: '#7dd3fc' }}>Chill</span>
            </h3>
            <p
              className="mb-5 font-light leading-relaxed"
              style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,0.28)',
                maxWidth: '200px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {tr.footer.tagline}
            </p>
            <div className="flex items-center gap-3">
              {[
                { href: 'https://instagram.com', Icon: InstagramIcon, label: 'Instagram' },
                { href: 'https://facebook.com',  Icon: FacebookIcon,  label: 'Facebook'  },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center transition-all duration-200"
                  style={{
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    color: 'rgba(255,255,255,0.4)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.75)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="uppercase tracking-[0.2em] mb-5"
              style={{ fontSize: '9px', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif' }}
            >
              {tr.footer.nav}
            </p>
            <ul className="space-y-3">
              {links.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="transition-colors duration-200 cursor-pointer font-light"
                    style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}
                    onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="uppercase tracking-[0.2em] mb-5"
              style={{ fontSize: '9px', color: 'rgba(255,255,255,0.25)', fontFamily: 'Inter, sans-serif' }}
            >
              {tr.footer.contact}
            </p>
            <div
              className="flex items-start gap-2 font-light leading-relaxed"
              style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}
            >
              <MapPin
                size={12}
                strokeWidth={1.5}
                style={{ flexShrink: 0, marginTop: '2px', color: '#4ade80' }}
              />
              <span>{tr.location.address}</span>
            </div>
          </div>
        </div>

        <div
          className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span
            className="tracking-wide"
            style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter, sans-serif' }}
          >
            © {year} Fresh &amp; Chill — {tr.footer.rights}
          </span>
          <span
            className="tracking-wide italic font-light"
            style={{ fontSize: '10px', color: 'rgba(255,255,255,0.2)', fontFamily: 'Cormorant Garamond, Georgia, serif' }}
          >
            if you DREAM it you can DO it
          </span>
        </div>
      </div>
    </footer>
  )
}
