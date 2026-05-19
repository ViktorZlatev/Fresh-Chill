import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Coffee, GlassWater, Leaf, Milk, Zap, Plus,
  Apple, Heart, Sandwich, ChevronRight
} from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { menuCategories } from '../data/menu'

const iconMap = {
  Coffee, GlassWater, Leaf, Milk, Zap, Plus, Apple, Heart, Sandwich,
  Citrus: Coffee,
  Blend: GlassWater,
}

const colorClasses = {
  fresh: {
    tab: 'bg-fresh-500 text-white shadow-fresh-200',
    tabInactive: 'text-fresh-700 hover:bg-fresh-50',
    badge: 'bg-fresh-100 text-fresh-700',
    price: 'text-fresh-600',
    icon: 'text-fresh-500',
    iconBg: 'bg-fresh-50',
    border: 'border-fresh-100',
    dot: 'bg-fresh-400',
  },
  chill: {
    tab: 'bg-chill-400 text-white shadow-chill-200',
    tabInactive: 'text-chill-600 hover:bg-chill-50',
    badge: 'bg-chill-100 text-chill-700',
    price: 'text-chill-600',
    icon: 'text-chill-500',
    iconBg: 'bg-chill-50',
    border: 'border-chill-100',
    dot: 'bg-chill-400',
  },
  zest: {
    tab: 'bg-zest-500 text-white shadow-zest-200',
    tabInactive: 'text-zest-600 hover:bg-zest-50',
    badge: 'bg-zest-100 text-zest-700',
    price: 'text-zest-600',
    icon: 'text-zest-500',
    iconBg: 'bg-zest-50',
    border: 'border-zest-100',
    dot: 'bg-zest-400',
  },
}

const badgeStyle = {
  vegan: 'bg-fresh-100 text-fresh-700',
  detox: 'bg-chill-100 text-chill-700',
  protein: 'bg-zest-100 text-zest-700',
  premium: 'bg-yellow-100 text-yellow-700',
}

const badgeLabel = {
  bg: { vegan: 'Веган', detox: 'Детокс', protein: 'Протеин', premium: 'Премиум' },
  en: { vegan: 'Vegan', detox: 'Detox', protein: 'Protein', premium: 'Premium' },
}

function PriceTag({ eur, bgn, color }) {
  return (
    <div className={`flex flex-col items-end font-semibold ${colorClasses[color].price}`}>
      <span className="text-base">{eur}€</span>
      <span className="text-xs font-normal text-gray-400">{bgn} лв.</span>
    </div>
  )
}

function MenuItem({ item, color, lang, badge: catBadge }) {
  const b = item.badge || catBadge
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      layout
      className={`flex items-center justify-between py-3.5 px-4 rounded-xl border ${colorClasses[color].border} bg-white hover:shadow-sm transition-all duration-200 group`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className={`w-2 h-2 rounded-full shrink-0 ${colorClasses[color].dot}`} />
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 leading-snug">
            {lang === 'bg' ? item.bg : item.en}
          </p>
          {b && (
            <span className={`inline-block text-xs px-2 py-0.5 rounded-full mt-1 font-medium ${badgeStyle[b]}`}>
              {badgeLabel[lang][b]}
            </span>
          )}
        </div>
      </div>
      <PriceTag eur={item.eur} bgn={item.bgn} color={color} />
    </motion.div>
  )
}

function FreshJuices({ cat, lang, tr }) {
  const [size, setSize] = useState('250')
  const items = size === '250' ? cat.items250 : cat.items500
  const color = cat.color

  return (
    <div>
      {/* Size toggle */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm text-gray-500 font-medium">{tr.menu.size}:</span>
        <div className="inline-flex rounded-full bg-gray-100 p-1">
          {['250', '500'].map(s => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                size === s
                  ? `${colorClasses[color].tab} shadow-sm`
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {s} мл
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={size}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        >
          {items.map((item, i) => (
            <MenuItem key={i} item={item} color={color} lang={lang} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function Menu() {
  const { lang, tr } = useLang()
  const [activeId, setActiveId] = useState(menuCategories[0].id)
  const active = menuCategories.find(c => c.id === activeId)

  return (
    <section id="menu" className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            {tr.menu.title}
          </h2>
          <p className="text-gray-500 text-lg">{tr.menu.subtitle}</p>
        </motion.div>

        {/* Category tabs — wraps to 2–3 rows, no scroll */}
        <div className="flex flex-wrap gap-2 mb-8">
          {menuCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Coffee
            const isActive = cat.id === activeId
            return (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? `${colorClasses[cat.color].tab} shadow-sm border-transparent`
                    : `bg-white border-gray-200 ${colorClasses[cat.color].tabInactive}`
                }`}
              >
                <Icon size={15} />
                {tr.menu.categories[cat.id]}
              </button>
            )
          })}
        </div>

        {/* Active category content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            {/* Category header */}
            <div className="flex items-center gap-3 mb-6">
              {(() => {
                const Icon = iconMap[active.icon] || Coffee
                const c = colorClasses[active.color]
                return (
                  <>
                    <div className={`w-10 h-10 rounded-xl ${c.iconBg} flex items-center justify-center`}>
                      <Icon size={20} className={c.icon} />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-gray-800">
                        {tr.menu.categories[active.id]}
                      </h3>
                      {active.note && (
                        <span className="text-sm text-gray-400">{lang === 'bg' ? active.note.bg : active.note.en}</span>
                      )}
                    </div>
                  </>
                )
              })()}
            </div>

            {/* Items */}
            {active.hasSizes ? (
              <FreshJuices cat={active} lang={lang} tr={tr} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {active.items.map((item, i) => (
                  <MenuItem
                    key={i}
                    item={item}
                    color={active.color}
                    lang={lang}
                    badge={active.badge}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigate hint */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => {
              const idx = menuCategories.findIndex(c => c.id === activeId)
              const next = menuCategories[(idx + 1) % menuCategories.length]
              setActiveId(next.id)
            }}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors duration-200 cursor-pointer"
          >
            {tr.menu.categories[menuCategories[(menuCategories.findIndex(c => c.id === activeId) + 1) % menuCategories.length].id]}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
