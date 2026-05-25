import { motion } from 'framer-motion'
import { MapPin, Clock, Navigation } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const ease = [0.76, 0, 0.24, 1]

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=ул.+Николай+Коперник+44,+1111+София,+Гео+Милев'

export default function Location() {
  const { tr } = useLang()

  return (
    <section id="location" className="py-20 md:py-28" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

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
            {tr.location.overline}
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
            {tr.location.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease }}
          >
            {/* Address */}
            <div className="flex items-start gap-4 py-7" style={{ borderBottom: '1px solid var(--bd)' }}>
              <MapPin
                size={16}
                strokeWidth={1.5}
                style={{ color: 'var(--fresh)', marginTop: '2px', flexShrink: 0 }}
              />
              <div>
                <p
                  className="text-[10px] tracking-[0.16em] uppercase mb-2 font-medium"
                  style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
                >
                  Fresh &amp; Chill
                </p>
                <p
                  style={{
                    color: 'var(--ink-2)',
                    fontSize: '14px',
                    fontWeight: 300,
                    lineHeight: 1.7,
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {tr.location.address}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 py-7" style={{ borderBottom: '1px solid var(--bd)' }}>
              <Clock
                size={16}
                strokeWidth={1.5}
                style={{ color: 'var(--chill)', marginTop: '2px', flexShrink: 0 }}
              />
              <div className="w-full">
                <p
                  className="text-[10px] tracking-[0.16em] uppercase mb-4 font-medium"
                  style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
                >
                  {tr.location.hours}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        color: 'var(--ink-2)',
                        fontSize: '13px',
                        fontWeight: 300,
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {tr.location.hoursWeek}
                    </span>
                    <span
                      style={{
                        color: 'var(--ink)',
                        fontSize: '13px',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 500,
                      }}
                    >
                      {tr.location.hoursWeekTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        color: 'var(--ink-2)',
                        fontSize: '13px',
                        fontWeight: 300,
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {tr.location.hoursWeekend}
                    </span>
                    <span
                      style={{
                        color: 'var(--ink)',
                        fontSize: '13px',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 500,
                      }}
                    >
                      {tr.location.hoursWeekendTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-8">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-[11px] tracking-[0.12em] uppercase font-semibold transition-opacity duration-200 hover:opacity-80"
                style={{
                  background: 'var(--fresh)',
                  color: '#fff',
                  borderRadius: '2px',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <Navigation size={12} />
                {tr.location.directions}
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease }}
            className="relative overflow-hidden h-65 md:h-105"
            style={{ borderRadius: '2px', border: '1px solid var(--bd)' }}
          >
            <iframe
              title="Fresh & Chill location"
              src="https://maps.google.com/maps?q=ул.+Николай+Коперник+44,+1111+София,+Гео+Милев&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block', filter: 'saturate(0.75)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
