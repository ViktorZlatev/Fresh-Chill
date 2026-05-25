import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

export default function Reviews() {
  const { tr } = useLang()

  return (
    <section style={{ background: 'var(--bg)' }} className="py-14 md:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          className="mb-14 text-center"
        >
          <span
            className="text-[10px] tracking-[0.28em] uppercase block mb-4"
            style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
          >
            {tr.reviews.overline}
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
            {tr.reviews.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tr.reviews.items.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="relative p-5 md:p-8 flex flex-col"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--bd)',
                borderRadius: '2px',
              }}
            >
              <div className="flex gap-0.5 mb-6">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <span key={j} style={{ color: 'var(--zest)', fontSize: '11px' }}>★</span>
                ))}
              </div>

              <div
                className="absolute top-5 right-7 pointer-events-none select-none"
                aria-hidden
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  fontSize: '5rem',
                  lineHeight: 1,
                  color: 'var(--bd)',
                  fontWeight: 300,
                }}
              >
                "
              </div>

              <p
                className="mb-8 leading-[1.85] flex-1"
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  fontSize: '1.08rem',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: 'var(--ink-2)',
                }}
              >
                {review.text}
              </p>

              <div style={{ borderTop: '1px solid var(--bd)', paddingTop: '20px' }}>
                <p
                  className="text-[12px] font-semibold tracking-wide"
                  style={{ color: 'var(--ink)', fontFamily: 'Inter, sans-serif' }}
                >
                  {review.author}
                </p>
                <p
                  className="text-[10px] tracking-[0.12em] uppercase mt-1"
                  style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
                >
                  {review.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
