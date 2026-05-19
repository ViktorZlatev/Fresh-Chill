import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=600&fit=crop&auto=format',
    alt: { bg: 'Прясно изцеден портокалов сок', en: 'Freshly squeezed orange juice' },
    span: 'col-span-1 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&h=400&fit=crop&auto=format',
    alt: { bg: 'Зелен смути', en: 'Green smoothie' },
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop&auto=format',
    alt: { bg: 'Кафе капучино', en: 'Cappuccino coffee' },
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&h=400&fit=crop&auto=format',
    alt: { bg: 'Плодова салата', en: 'Fruit salad' },
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&h=400&fit=crop&auto=format',
    alt: { bg: 'Смути с ягоди', en: 'Strawberry smoothie' },
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop&auto=format',
    alt: { bg: 'Сандвич чабата', en: 'Ciabatta sandwich' },
    span: 'col-span-1 row-span-2',
  },
]

export default function Gallery() {
  const { lang, tr } = useLang()

  return (
    <section id="gallery" className="py-24 px-4 bg-fresh-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            {tr.gallery.title}
          </h2>
          <p className="text-gray-500 text-lg">{tr.gallery.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={lang === 'bg' ? photo.alt.bg : photo.alt.en}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 right-3 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white text-sm font-medium drop-shadow">
                  {lang === 'bg' ? photo.alt.bg : photo.alt.en}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
