import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, ChevronDown } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function Allergens() {
  const { tr } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <section className="py-12 px-4 bg-zest-50 border-t border-zest-100">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setOpen(o => !o)}
          className="w-full flex items-center justify-between gap-3 cursor-pointer group"
          aria-expanded={open}
        >
          <div className="flex items-center gap-3">
            <AlertCircle size={20} className="text-zest-500 shrink-0" />
            <span className="font-semibold text-gray-700 text-base">{tr.allergens.title}</span>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronDown size={18} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
          </motion.div>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {tr.allergens.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white border border-zest-100"
                  >
                    <div className="w-2 h-2 rounded-full bg-zest-400 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-gray-700">{item.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.products}</p>
                    </div>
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
