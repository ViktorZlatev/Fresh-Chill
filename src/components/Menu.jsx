import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Coffee, GlassWater, Leaf, Milk, Zap, Plus, Apple, Heart, Sandwich } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { menuCategories } from '../data/menu'

const ease = [0.76, 0, 0.24, 1]

const iconMap = {
  Coffee, GlassWater, Leaf, Milk, Zap, Plus, Apple, Heart, Sandwich,
  Citrus: Coffee,
  Blend: GlassWater,
}

const badgeLabel = {
  bg: { vegan: 'Веган', detox: 'Детокс', protein: 'Протеин', premium: 'Премиум' },
  en: { vegan: 'Vegan', detox: 'Detox', protein: 'Protein', premium: 'Premium' },
}

const accentForColor = { fresh: 'var(--fresh)', zest: 'var(--zest)', chill: 'var(--chill)' }
const bgForColor = {
  fresh: 'rgba(34,197,94,0.07)',
  zest:  'rgba(249,115,22,0.07)',
  chill: 'rgba(56,189,248,0.07)',
}
const borderForColor = {
  fresh: 'rgba(34,197,94,0.22)',
  zest:  'rgba(249,115,22,0.22)',
  chill: 'rgba(56,189,248,0.22)',
}

function MenuRow({ item, lang, badge: catBadge }) {
  const b = item.badge || catBadge
  return (
    <div style={{ borderBottom: '1px solid var(--bd)' }}>
      <div
        className="flex items-center justify-between py-3.5 px-3 cursor-default"
        style={{
          borderRadius: '10px',
          transition: 'background 0.2s ease, backdrop-filter 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
          e.currentTarget.style.backdropFilter = 'blur(16px)'
          e.currentTarget.style.webkitBackdropFilter = 'blur(16px)'
          e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.3)'
          e.currentTarget.style.outline = '1px solid rgba(255,255,255,0.18)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.backdropFilter = 'blur(0px)'
          e.currentTarget.style.webkitBackdropFilter = 'blur(0px)'
          e.currentTarget.style.boxShadow = 'none'
          e.currentTarget.style.outline = 'none'
        }}
      >
        <div className="pr-4">
          <span
            className="text-[14px] leading-snug font-light"
            style={{ color: 'var(--ink)', fontFamily: 'Inter, sans-serif' }}
          >
            {lang === 'bg' ? item.bg : item.en}
          </span>
          {b && (
            <span
              className="ml-2 text-[8px] tracking-[0.14em] uppercase font-semibold align-middle"
              style={{ color: 'var(--fresh)', fontFamily: 'Inter, sans-serif' }}
            >
              {badgeLabel[lang][b]}
            </span>
          )}
        </div>
        <div className="shrink-0 text-right">
          <span
            className="text-[13px] font-medium"
            style={{ color: 'var(--ink)', fontFamily: 'Inter, sans-serif' }}
          >
            {item.eur}€
          </span>
          <span
            className="text-[11px] ml-1.5"
            style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
          >
            {item.bgn} лв.
          </span>
        </div>
      </div>
    </div>
  )
}

function FreshJuices({ cat, lang, tr }) {
  const [size, setSize] = useState('250')
  const items = size === '250' ? cat.items250 : cat.items500

  return (
    <div>
      <div className="flex items-center gap-5 mb-5">
        <span
          className="text-[10px] tracking-[0.16em] uppercase"
          style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
        >
          {tr.menu.size}
        </span>
        <div className="flex gap-3">
          {['250', '500'].map(s => (
            <motion.button
              key={s}
              onClick={() => setSize(s)}
              className="text-[11px] font-medium cursor-pointer px-3 py-1"
              style={{
                color: size === s ? 'var(--ink)' : 'var(--ink-3)',
                background: 'transparent',
                border: `1px solid ${size === s ? 'var(--ink-2)' : 'var(--bd)'}`,
                borderRadius: '999px',
                fontFamily: 'Inter, sans-serif',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              {s} мл
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={size}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {items.map((item, i) => <MenuRow key={i} item={item} lang={lang} />)}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function Menu() {
  const { lang, tr } = useLang()
  const [activeId, setActiveId] = useState(menuCategories[0].id)
  const active = menuCategories.find(c => c.id === activeId)
  const accent = accentForColor[active.color] || 'var(--fresh)'

  return (
    <section id="menu" style={{ background: 'radial-gradient(ellipse at 15% 40%, rgba(34,197,94,0.07) 0%, transparent 55%), radial-gradient(ellipse at 85% 60%, rgba(56,189,248,0.06) 0%, transparent 55%), var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-20 md:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="mb-14"
        >
          <span
            className="text-[10px] tracking-[0.28em] uppercase block mb-4"
            style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
          >
            {tr.menu.overline}
          </span>
          <h2
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 300,
              color: 'var(--ink)',
              lineHeight: 1.1,
            }}
          >
            {tr.menu.title}
          </h2>
        </motion.div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-12">
          {menuCategories.map(cat => {
            const isActive = cat.id === activeId
            const Icon = iconMap[cat.icon] || Coffee
            const catAccent = accentForColor[cat.color] || 'var(--fresh)'
            const catBg = bgForColor[cat.color] || bgForColor.fresh
            const catBorder = borderForColor[cat.color] || borderForColor.fresh
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-[11px] tracking-widest uppercase font-medium cursor-pointer"
                style={{
                  borderRadius: '999px',
                  fontFamily: 'Inter, sans-serif',
                  background: 'transparent',
                  border: `1px solid ${isActive ? 'var(--ink-2)' : 'var(--bd)'}`,
                  color: isActive ? 'var(--ink)' : 'var(--ink-3)',
                }}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              >
                <Icon size={11} strokeWidth={1.8} />
                {tr.menu.categories[cat.id]}
              </motion.button>
            )
          })}
        </div>

        {/* Content panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {/* Category card */}
            <div
              className="rounded-2xl p-5 md:p-8 max-w-2xl w-full"
              style={{
                background: 'transparent',
                border: '1px solid var(--bd)',
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-2.5 mb-6">
                {(() => {
                  const Icon = iconMap[active.icon] || Coffee
                  return <Icon size={15} strokeWidth={1.5} style={{ color: 'var(--ink-3)' }} />
                })()}
                <span
                  className="text-[10px] tracking-[0.18em] uppercase font-medium"
                  style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
                >
                  {tr.menu.categories[active.id]}
                  {active.note && ` · ${lang === 'bg' ? active.note.bg : active.note.en}`}
                </span>
              </div>

              {active.hasSizes ? (
                <FreshJuices cat={active} lang={lang} tr={tr} />
              ) : (
                <div>
                  {active.items.map((item, i) => (
                    <MenuRow key={i} item={item} lang={lang} badge={active.badge} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
