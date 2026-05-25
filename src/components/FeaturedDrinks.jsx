import { motion } from 'framer-motion'
import { featuredItems } from '../data/featured'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

export default function FeaturedDrinks() {
  const { lang, tr } = useLang()

  return (
    <section id="featured" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 md:py-28">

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
            {tr.featured.overline}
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
            {tr.featured.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {featuredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="relative overflow-hidden group cursor-pointer h-70 md:h-115"
              style={{ borderRadius: '2px' }}
            >
              <img
                src={item.img}
                alt={lang === 'bg' ? item.nameBg : item.nameEn}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 45%, transparent 70%)' }}
              />

              {(lang === 'bg' ? item.badgeBg : item.badgeEn) && (
                <div
                  className="absolute top-4 left-4 px-2 py-1 text-[8px] tracking-[0.16em] uppercase font-semibold"
                  style={{ background: item.accent, color: '#fff', borderRadius: '1px', fontFamily: 'Inter, sans-serif' }}
                >
                  {lang === 'bg' ? item.badgeBg : item.badgeEn}
                </div>
              )}

              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: item.accent }}
              />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                {item.size && (
                  <p
                    className="text-[9px] tracking-[0.18em] uppercase mb-2 font-medium"
                    style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}
                  >
                    {item.size}
                  </p>
                )}
                <h3
                  style={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: '1.4rem',
                    fontWeight: 400,
                    color: '#fff',
                    lineHeight: 1.2,
                    marginBottom: '4px',
                  }}
                >
                  {lang === 'bg' ? item.nameBg : item.nameEn}
                </h3>
                <p
                  className="text-[11px] font-light mb-4"
                  style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}
                >
                  {lang === 'bg' ? item.descBg : item.descEn}
                </p>
                <span
                  className="text-[13px] font-semibold"
                  style={{ color: item.accent, fontFamily: 'Inter, sans-serif' }}
                >
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
