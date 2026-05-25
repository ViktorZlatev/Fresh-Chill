import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

const photos = [
  {
    src: '/banana.png',
    alt: { bg: 'Бананов милкшейк', en: 'Milkshake' },
    cls: 'col-span-2 md:col-span-1 row-span-2',
  },
  {
    src: '/detox.png',
    alt: { bg: 'Зелено смути', en: 'Green smoothie' },
    cls: 'col-span-1 row-span-1',
  },
  {
    src: '/coffee.png',
    alt: { bg: 'Ароматно Кафе', en: 'Coffee' },
    cls: 'col-span-1 row-span-1',
  },
  {
    src: '/sandwich.png',
    alt: { bg: 'Сандвич', en: 'Sandwich' },
    cls: 'col-span-1 row-span-1',
  },
  {
    src: '/orange.png',
    alt: { bg: 'Прясно изцеден портокалов сок', en: 'Freshly squeezed orange juice' },
    cls: 'col-span-1 row-span-1',
  },
]

export default function Gallery() {
  const { lang, tr } = useLang()

  return (
    <section id="gallery" className="py-20 md:py-28 px-6 sm:px-10" style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="mb-12"
        >
          <span
            className="text-[10px] tracking-[0.28em] uppercase block mb-4"
            style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
          >
            {tr.gallery.overline}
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
            {tr.gallery.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 auto-rows-[170px] md:auto-rows-[220px]">
          {photos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className={`relative overflow-hidden group cursor-pointer ${p.cls}`}
              style={{ borderRadius: '16px' }}
            >
              <img
                src={p.src}
                alt={lang === 'bg' ? p.alt.bg : p.alt.en}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <span
                className="absolute bottom-4 left-4 text-[9px] tracking-[0.14em] uppercase font-medium opacity-0 group-hover:opacity-75 transition-opacity duration-300"
                style={{ color: '#fff', fontFamily: 'Inter, sans-serif' }}
              >
                {lang === 'bg' ? p.alt.bg : p.alt.en}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
