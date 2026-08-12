import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import { GALLERY } from '../data/products'

export default function Gallery() {
  const [active, setActive] = useState(null)

  const next = (e) => {
    e?.stopPropagation()
    setActive((a) => (a + 1) % GALLERY.length)
  }
  const prev = (e) => {
    e?.stopPropagation()
    setActive((a) => (a - 1 + GALLERY.length) % GALLERY.length)
  }

  return (
    <section id="gallery" className="bg-ivory py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">Gallery</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">Installations We're Proud Of</h2>
          <p className="mt-6 text-stone text-base md:text-lg font-light">
            A glimpse into recently completed kitchens and interiors across our client homes.
          </p>
        </Reveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1} className="break-inside-avoid">
              <motion.div
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden cursor-pointer group relative"
                onClick={() => setActive(i)}
              >
                <img
                  src={src}
                  alt={`LUMIÈRE installation ${i + 1}`}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ aspectRatio: i % 4 === 0 ? '3/4' : i % 3 === 0 ? '4/5' : '1/1' }}
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-charcoal/95 flex items-center justify-center px-4"
            onClick={() => setActive(null)}
          >
            <button className="absolute top-6 right-6 text-ivory" onClick={() => setActive(null)}>
              <X size={30} />
            </button>
            <button
              className="absolute left-4 md:left-10 text-ivory/70 hover:text-ivory"
              onClick={prev}
            >
              <ChevronLeft size={36} />
            </button>
            <motion.img
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={GALLERY[active]}
              alt="Gallery preview"
              className="max-h-[85vh] max-w-[90vw] object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 md:right-10 text-ivory/70 hover:text-ivory"
              onClick={next}
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
