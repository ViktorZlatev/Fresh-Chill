import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function Allergens() {
  const { tr } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <section
      className="px-6 sm:px-10"
      style={{ background: 'var(--bg)', borderTop: '1px solid var(--bd)' }}
    >
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between cursor-pointer group py-5"
          aria-expanded={open}
        >
          <div className="flex items-center gap-3">
            {/* Coloured pill */}
            <span
              className="px-3 py-1 text-[9px] tracking-[0.2em] uppercase font-semibold"
              style={{
                background: 'rgba(249,115,22,0.12)',
                color: 'var(--zest)',
                borderRadius: '999px',
                fontFamily: 'Inter, sans-serif',
                border: '1px solid rgba(249,115,22,0.2)',
              }}
            >
              {tr.allergens.title}
            </span>
            <span
              className="text-[11px] font-light hidden sm:block"
              style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
            >
              {open ? '↑' : '↓'} {open ? 'Скрий' : 'Покажи'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-[10px] tracking-widest"
              style={{ color: 'var(--ink-3)', fontFamily: 'Inter, sans-serif' }}
            >
              {open ? '' : `${tr.allergens.items.length} алергена`}
            </span>
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.22 }}
              className="flex items-center justify-center w-7 h-7"
              style={{
                background: open ? 'var(--zest)' : 'rgba(249,115,22,0.1)',
                borderRadius: '50%',
                border: '1px solid rgba(249,115,22,0.25)',
              }}
            >
              <ChevronDown size={14} style={{ color: open ? '#fff' : 'var(--zest)' }} />
            </motion.div>
          </div>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden"
            >
              <div
                className="py-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-5"
                style={{ borderTop: '1px solid var(--bd)' }}
              >
                {tr.allergens.items.map((item, i) => (
                  <div key={i}>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-wider mb-1"
                      style={{ color: 'var(--zest)', fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-[11px] leading-relaxed"
                      style={{ color: 'var(--ink-2)', fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.products}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
