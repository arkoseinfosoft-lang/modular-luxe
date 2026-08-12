import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star } from 'lucide-react'
import Reveal from './Reveal'

const REVIEWS = [
  {
    name: 'Ananya & Rohan Mehta',
    city: 'Gurugram',
    text: 'From the first sketch to the final install, LUMIÈRE felt less like a vendor and more like a design partner. Our kitchen is now the reason guests never leave.',
  },
  {
    name: 'Karan Bhatia',
    city: 'Mumbai',
    text: 'The attention to detail on our wardrobe system is unmatched — soft-close everything, and finishes that still look brand new two years later.',
  },
  {
    name: 'Sana Qureshi',
    city: 'Bengaluru',
    text: 'Booking the consultation online was effortless, and the payment process for our deposit was quick and completely secure.',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="bg-sand py-28 md:py-32 px-6 md:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">Client Words</p>
          <div className="flex justify-center gap-1 mb-8">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} size={18} className="fill-gold text-gold" />
            ))}
          </div>
        </Reveal>

        <div className="relative h-[220px] md:h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <p className="font-display text-2xl md:text-3xl leading-relaxed text-charcoal">
                "{REVIEWS[i].text}"
              </p>
              <p className="mt-6 text-sm tracking-[0.15em] uppercase text-stone">
                {REVIEWS[i].name} — {REVIEWS[i].city}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                k === i ? 'w-8 bg-gold' : 'w-1.5 bg-gold/30'
              }`}
              aria-label={`Show testimonial ${k + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
