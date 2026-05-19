import { motion } from 'framer-motion'
import { Leaf, CupSoda, HeartPulse } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const icons = [Leaf, CupSoda, HeartPulse]
const colors = [
  { bg: 'bg-fresh-100', icon: 'text-fresh-600', border: 'border-fresh-200' },
  { bg: 'bg-zest-100', icon: 'text-zest-500', border: 'border-zest-200' },
  { bg: 'bg-chill-100', icon: 'text-chill-500', border: 'border-chill-200' },
]

export default function About() {
  const { tr } = useLang()

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            {tr.about.title}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            {tr.about.subtitle}
          </p>
        </motion.div>

        {/* Slogan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative text-center mb-16 py-8 px-6"
        >
          {/* Decorative line left */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden sm:block w-1/4 h-px bg-gradient-to-r from-transparent to-fresh-200" />
          {/* Decorative line right */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:block w-1/4 h-px bg-gradient-to-l from-transparent to-fresh-200" />

          <p className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-snug">
            <span className="text-gray-400 font-light italic text-xl sm:text-2xl block mb-1">"</span>
            <span className="text-gray-700">if you </span>
            <span className="text-fresh-500">DREAM</span>
            <span className="text-gray-700"> it you can </span>
            <span className="text-zest-500">DO</span>
            <span className="text-gray-700"> it</span>
            <span className="text-gray-400 font-light italic text-xl sm:text-2xl">"</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tr.about.cards.map((card, i) => {
            const Icon = icons[i]
            const c = colors[i]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className={`rounded-2xl p-8 border ${c.border} bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mb-5`}>
                  <Icon size={24} className={c.icon} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-gray-800 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {card.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
