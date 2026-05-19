import { motion } from 'framer-motion'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const FloatingBlob = ({ className }) => (
  <div className={`absolute rounded-full blur-3xl opacity-25 pointer-events-none ${className}`} />
)

/* Clean SVG geometric decorations — brand-coloured, no emojis */
const decorations = [
  // Large ring — top left
  {
    style: { top: '12%', left: '5%' },
    delay: 0,
    svg: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="34" stroke="#4ade80" strokeWidth="6" strokeDasharray="18 10" />
      </svg>
    ),
  },
  // Solid disc — top right
  {
    style: { top: '18%', right: '8%' },
    delay: 1.2,
    svg: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#7dd3fc" opacity="0.55" />
      </svg>
    ),
  },
  // Arc / crescent — bottom left
  {
    style: { bottom: '22%', left: '7%' },
    delay: 0.6,
    svg: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path d="M8 56 A34 34 0 0 1 56 8" stroke="#f97316" strokeWidth="7" strokeLinecap="round" />
      </svg>
    ),
  },
  // Rotated square / diamond — bottom right
  {
    style: { bottom: '20%', right: '6%' },
    delay: 2,
    svg: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
        <rect x="10" y="10" width="32" height="32" rx="4" fill="#4ade80" opacity="0.35" transform="rotate(45 26 26)" />
      </svg>
    ),
  },
  // Thin ring — mid left
  {
    style: { top: '55%', left: '12%' },
    delay: 3,
    svg: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="14" stroke="#38bdf8" strokeWidth="3" />
      </svg>
    ),
  },
  // Plus / cross mark — mid right
  {
    style: { top: '42%', right: '5%' },
    delay: 1.8,
    svg: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <line x1="15" y1="2" x2="15" y2="28" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
        <line x1="2" y1="15" x2="28" y2="15" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  // Small filled dot cluster — top center-right
  {
    style: { top: '28%', right: '22%' },
    delay: 0.4,
    svg: (
      <svg width="32" height="18" viewBox="0 0 32 18" fill="none">
        <circle cx="4"  cy="9" r="4" fill="#4ade80" opacity="0.6" />
        <circle cx="16" cy="9" r="4" fill="#7dd3fc" opacity="0.6" />
        <circle cx="28" cy="9" r="4" fill="#f97316" opacity="0.6" />
      </svg>
    ),
  },
]

export default function Hero() {
  const { tr } = useLang()

  const scrollToMenu = () =>
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background: 'linear-gradient(135deg, #dcfce7, #f0fdf4, #e0f2fe, #fff7ed, #f0fdf4, #bae6fd)',
        }}
      />

      {/* Soft colour blobs */}
      <FloatingBlob className="w-[480px] h-[480px] bg-fresh-300 top-0 -left-32 animate-float-slow" />
      <FloatingBlob className="w-80 h-80 bg-chill-200 top-16 -right-16 animate-float-slow" style={{ animationDelay: '2s' }} />
      <FloatingBlob className="w-72 h-72 bg-zest-200 bottom-16 left-1/3 animate-float-slow" style={{ animationDelay: '4s' }} />

      {/* SVG geometric decorations */}
      {decorations.map((d, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none select-none"
          style={d.style}
          animate={{ y: [0, -12, 0], rotate: [0, i % 2 === 0 ? 8 : -8, 0] }}
          transition={{ repeat: Infinity, duration: 5 + i * 0.7, delay: d.delay, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          {d.svg}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-fresh-200 text-fresh-700 text-sm font-medium mb-6 shadow-sm"
        >
          <Sparkles size={14} className="text-zest-500" />
          {tr.hero.badge}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-heading text-7xl sm:text-8xl md:text-9xl font-bold leading-none tracking-tight mb-6"
          style={{ fontFamily: 'Lora, Georgia, serif' }}
        >
          <span className="text-fresh-500 drop-shadow-sm">{tr.hero.title1}</span>
          <span className="text-zest-500 mx-3 drop-shadow-sm">{tr.hero.title2}</span>
          <span className="text-chill-400 drop-shadow-sm">{tr.hero.title3}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-gray-600 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed font-light"
        >
          {tr.hero.subtitle}
        </motion.p>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToMenu}
          className="px-8 py-4 rounded-full bg-fresh-500 text-white font-semibold text-base shadow-lg shadow-fresh-200 hover:bg-fresh-600 transition-all duration-200 cursor-pointer"
        >
          {tr.hero.cta}
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 cursor-pointer"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs font-medium tracking-wide">{tr.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
