import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

const PANEL_BG = [
  'radial-gradient(ellipse at 12% 82%, rgba(56,189,248,0.11) 0%, transparent 48%)',
  '#F0EDE7',
].join(', ')

const IMG_SRC = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=900&h=1300&fit=crop&auto=format'

const Orb = ({ color, w, style }) => (
  <div
    aria-hidden
    className="absolute rounded-full pointer-events-none select-none"
    style={{
      width: w,
      height: w,
      background: `radial-gradient(circle at 38% 36%, ${color}, transparent 65%)`,
      filter: 'blur(70px)',
      ...style,
    }}
  />
)

export default function Hero() {
  const { tr } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const titleWords = [
    { word: tr.hero.title1, color: 'var(--fresh)' },
    { word: tr.hero.title2, color: 'var(--zest)'  },
    { word: tr.hero.title3, color: 'var(--chill)' },
  ]

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ height: '100svh', minHeight: '580px' }}
    >

      {/* ── MOBILE: full-bleed photo background ── */}
      <div className="md:hidden absolute inset-0">
        <motion.img
          src={IMG_SRC}
          alt="Fresh pressed juices"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y: imgY, scale: 1.08 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.08) 22%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.88) 100%)',
          }}
        />
      </div>

      {/* ── MOBILE: content ── */}
      <div className="md:hidden relative z-10 flex flex-col h-full px-7 pt-24 pb-12">

        {/* Title — centered, large */}
        <div className="flex-1 flex flex-col justify-center">
          {titleWords.map(({ word, color }, i) => (
            <div key={word} className="overflow-hidden">
              <motion.div
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.55 + i * 0.13, duration: 0.9, ease }}
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  fontSize: 'clamp(4.8rem, 24vw, 8.5rem)',
                  fontWeight: 600,
                  lineHeight: 0.86,
                  color,
                }}
              >
                {word}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Bottom: divider + subtitle + CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.65 }}
        >
          <div className="w-8 h-px mb-5" style={{ background: 'rgba(255,255,255,0.22)' }} />
          <p
            className="text-[13px] leading-[1.75] font-light mb-7"
            style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif', maxWidth: '265px' }}
          >
            {tr.hero.subtitle}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2.5 px-6 py-3 text-[11px] tracking-[0.12em] uppercase font-semibold text-white cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{ background: 'var(--fresh)', borderRadius: '2px', fontFamily: 'Inter, sans-serif' }}
            >
              {tr.hero.cta}
              <ArrowRight size={12} />
            </button>
            <button
              onClick={() => document.querySelector('#location')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 text-[11px] tracking-[0.12em] uppercase font-medium cursor-pointer"
              style={{ border: '1px solid rgba(255,255,255,0.28)', borderRadius: '2px', color: 'rgba(255,255,255,0.72)', fontFamily: 'Inter, sans-serif' }}
            >
              {tr.hero.cta2}
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── DESKTOP: split layout wrapper ── */}
      <div className="hidden md:flex absolute inset-0">

        {/* Left text panel — 58% */}
        <div
          className="relative flex flex-col justify-end pb-14 pl-16 lg:pl-24 pr-6 w-[58%]"
          style={{ background: PANEL_BG }}
        >
          <Orb color="rgba(56,189,248,0.18)" w="340px" style={{ bottom: '6%', left: '-60px', opacity: 0.6 }} />

          {/* Title */}
          <div className="relative z-10 mb-9">
            {titleWords.map(({ word, color }, i) => (
              <div key={word} className="overflow-hidden">
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.6 + i * 0.13, duration: 0.9, ease }}
                  style={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: 'clamp(2.6rem, 9vw, 8.5rem)',
                    fontWeight: 600,
                    lineHeight: 0.88,
                    color,
                  }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Hairline divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.05, duration: 0.55, ease: 'easeOut' }}
            className="w-12 h-px mb-7 origin-left relative z-10"
            style={{ background: 'rgba(30,28,24,0.14)' }}
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="relative z-10 text-[14px] leading-[1.8] max-w-72.5 mb-10 font-light"
            style={{ color: 'rgba(30,28,24,0.52)', fontFamily: 'Inter, sans-serif' }}
          >
            {tr.hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 relative z-10"
          >
            <button
              onClick={() => document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2.5 px-6 py-3 text-[11px] tracking-[0.12em] uppercase font-semibold text-white cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
              style={{ background: 'var(--fresh)', borderRadius: '2px', fontFamily: 'Inter, sans-serif' }}
            >
              {tr.hero.cta}
              <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => document.querySelector('#location')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 text-[11px] tracking-[0.12em] uppercase font-medium cursor-pointer transition-all duration-200"
              style={{ border: '1px solid rgba(30,28,24,0.18)', borderRadius: '2px', color: 'rgba(30,28,24,0.55)', fontFamily: 'Inter, sans-serif' }}
              onMouseEnter={e => { e.target.style.borderColor = 'rgba(30,28,24,0.4)'; e.target.style.color = 'rgba(30,28,24,0.85)' }}
              onMouseLeave={e => { e.target.style.borderColor = 'rgba(30,28,24,0.18)'; e.target.style.color = 'rgba(30,28,24,0.55)' }}
            >
              {tr.hero.cta2}
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── DESKTOP: photo panel (right 42%) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 1.5 }}
        className="hidden md:block absolute right-0 top-0 w-[42%] h-full overflow-hidden"
      >
        <motion.img
          src={IMG_SRC}
          alt="Fresh pressed juices"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover photo-kb"
          style={{ y: imgY, scale: 1.08 }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(240,237,231,0.72) 0%, rgba(240,237,231,0.15) 28%, transparent 52%)' }}
        />
        <span
          className="absolute bottom-7 right-6 text-[9px] tracking-[0.22em] uppercase"
          style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter, sans-serif' }}
        >
          Freshly pressed · Every day
        </span>
      </motion.div>

      {/* ── Scroll indicator — mobile (white) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.6 }}
        className="md:hidden absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={() => document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.45), rgba(255,255,255,0.04))' }}
        />
      </motion.div>

      {/* ── Scroll indicator — desktop (dark) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.6 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center cursor-pointer"
        onClick={() => document.querySelector('#featured')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(30,28,24,0.2), rgba(30,28,24,0.04))' }}
        />
      </motion.div>
    </section>
  )
}
