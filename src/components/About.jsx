import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

const features = [
  { accent: 'var(--fresh)', bg: 'rgba(34,197,94,0.07)',  border: 'rgba(34,197,94,0.2)'  },
  { accent: 'var(--zest)',  bg: 'rgba(249,115,22,0.07)', border: 'rgba(249,115,22,0.2)' },
  { accent: 'var(--chill)', bg: 'rgba(56,189,248,0.07)', border: 'rgba(56,189,248,0.2)' },
]

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -7, scale: 1.02 },
}
const spring = { type: 'spring', stiffness: 280, damping: 22 }

export default function About() {
  const { tr } = useLang()

  return (
    <section id="about" style={{ background: 'var(--bg-alt)' }}>

      {/* Slogan stripe */}
      <div
        className="overflow-hidden py-10 md:py-20"
        style={{ borderTop: '1px solid var(--bd)', borderBottom: '1px solid var(--bd)' }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease }}
          className="text-center px-6"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: 'clamp(1.5rem, 4.5vw, 3.5rem)',
            fontWeight: 300,
            lineHeight: 1.15,
            color: 'var(--ink)',
          }}
        >
          if you{' '}
          <em style={{ color: 'var(--fresh)', fontStyle: 'italic' }}>DREAM</em>
          {' '}it —{' '}
          you can{' '}
          <em style={{ color: 'var(--zest)', fontStyle: 'italic' }}>DO</em>
          {' '}it
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 md:py-28">

        {/* Header card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease }}
          variants={cardHover}
          initial="rest"
          whileHover="hover"
          transition={spring}
          className="mb-8 p-6 md:p-14 cursor-default"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--bd)',
            borderRadius: '20px',
          }}
        >
          <span
            className="text-[10px] tracking-[0.28em] uppercase block mb-5"
            style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
          >
            {tr.about.overline}
          </span>
          <h2
            className="mb-6"
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(1.7rem, 4vw, 3rem)',
              fontWeight: 300,
              color: 'var(--ink)',
              lineHeight: 1.2,
            }}
          >
            {tr.about.title}
          </h2>
          <p
            style={{
              color: 'var(--ink-2)',
              fontSize: '15px',
              lineHeight: 1.85,
              fontWeight: 300,
              fontFamily: 'Inter, sans-serif',
              maxWidth: '560px',
            }}
          >
            {tr.about.subtitle}
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tr.about.features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
              variants={cardHover}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              className="relative p-5 md:p-8 cursor-default"
              style={{
                background: features[i].bg,
                border: `1px solid ${features[i].border}`,
                borderRadius: '20px',
              }}
            >
              {/* Number */}
              <span
                className="block mb-5"
                style={{
                  fontFamily: 'Cormorant Garamond, Georgia, serif',
                  fontSize: '2.5rem',
                  fontWeight: 300,
                  lineHeight: 1,
                  color: features[i].accent,
                  opacity: 0.35,
                }}
              >
                0{i + 1}
              </span>

              <p
                className="text-[11px] font-semibold tracking-[0.14em] uppercase mb-3"
                style={{ color: features[i].accent, fontFamily: 'Inter, sans-serif' }}
              >
                {feat.title}
              </p>
              <p
                style={{
                  color: 'var(--ink-2)',
                  fontSize: '13px',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
