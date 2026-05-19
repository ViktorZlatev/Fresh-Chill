import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, X, ExternalLink, Navigation } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=ул.+Николай+Коперник+44+1111+София'

export default function Location() {
  const { tr } = useLang()
  const [popupOpen, setPopupOpen] = useState(false)
  const pop = tr.location.popup

  return (
    <section id="location" className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            {tr.location.title}
          </h2>
          <p className="text-gray-500 text-lg">{tr.location.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Map embed placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-md border border-fresh-100 h-72 md:h-96 bg-fresh-50 group cursor-pointer"
            onClick={() => window.open(MAPS_URL, '_blank')}
          >
            <iframe
              title="Fresh & Chill location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2932.4!2d23.3639!3d42.6869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDQxJzEyLjgiTiAyM8KwMjEnNTAuMCJF!5e0!3m2!1sen!2sbg!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'saturate(0.8)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-fresh-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-md text-fresh-700 text-sm font-medium">
                <ExternalLink size={15} />
                {tr.location.directions}
              </div>
            </div>
          </motion.div>

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            {/* Address */}
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-fresh-50 border border-fresh-100">
              <div className="w-10 h-10 bg-fresh-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={20} className="text-fresh-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 mb-1">Fresh & Chill</p>
                <p className="text-gray-500 text-sm leading-relaxed">{tr.location.address}</p>
              </div>
            </div>

            {/* Hours */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl bg-chill-50 border border-chill-100 cursor-pointer hover:shadow-sm transition-all duration-200"
              onClick={() => setPopupOpen(true)}
            >
              <div className="w-10 h-10 bg-chill-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                <Clock size={20} className="text-chill-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 mb-1">
                  {pop.hours}
                </p>
                {pop.hoursVal.split('\n').map((line, i) => (
                  <p key={i} className="text-gray-500 text-sm">{line}</p>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-fresh-500 text-white font-semibold text-sm shadow-sm hover:bg-fresh-600 transition-all duration-200 cursor-pointer"
              >
                <Navigation size={16} />
                {tr.location.directions}
              </a>
              <button
                onClick={() => setPopupOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-chill-200 text-chill-700 font-semibold text-sm hover:bg-chill-50 transition-all duration-200 cursor-pointer"
              >
                <Clock size={16} />
                {pop.hours}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hours popup */}
      <AnimatePresence>
        {popupOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setPopupOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-sm bg-white rounded-3xl shadow-2xl p-8"
            >
              <button
                onClick={() => setPopupOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-chill-100 rounded-2xl flex items-center justify-center">
                  <Clock size={22} className="text-chill-600" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-gray-800">{pop.name}</h3>
                  <p className="text-sm text-gray-400">{pop.hours}</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { day: 'Пон – Пет / Mon – Fri', time: '07:30 – 19:00', active: true },
                  { day: 'Съб – Нед / Sat – Sun', time: '09:00 – 17:00', active: false },
                ].map((row, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl ${
                      row.active ? 'bg-fresh-50 border border-fresh-100' : 'bg-gray-50 border border-gray-100'
                    }`}
                  >
                    <span className="text-sm text-gray-600">{row.day}</span>
                    <span className={`text-sm font-semibold ${row.active ? 'text-fresh-600' : 'text-gray-600'}`}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-fresh-500 text-white font-semibold text-sm hover:bg-fresh-600 transition-all duration-200"
                >
                  <Navigation size={15} />
                  {tr.location.directions}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
