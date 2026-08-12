import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { IMAGES } from '../data/products'

export default function Hero({ onNavigate }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const heading = 'Kitchens & Interiors, Crafted Without Compromise'

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMAGES.heroKitchen}
          alt="Luxury white and gold modular kitchen"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/20 to-ivory" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-gold-light text-[12px] md:text-sm tracking-[0.5em] uppercase mb-6"
        >
          Bespoke Modular Living
        </motion.p>

        <h1 className="max-w-4xl font-display text-4xl sm:text-6xl md:text-7xl leading-[1.05] text-ivory">
          {heading.split(' ').map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-3 md:mr-4">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-8 max-w-xl text-ivory/80 text-base md:text-lg font-light"
        >
          Modular kitchens, wardrobes and furniture designed around your life, built by master
          craftsmen and installed with white-glove precision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => onNavigate('collections')}
            className="px-9 py-4 bg-ivory text-charcoal text-[12px] tracking-[0.25em] uppercase hover:bg-gold hover:text-ivory transition-colors duration-500"
          >
            Explore Collections
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="px-9 py-4 border border-ivory/60 text-ivory text-[12px] tracking-[0.25em] uppercase hover:bg-ivory/10 transition-colors duration-500"
          >
            Book a Consultation
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => onNavigate('collections')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 2 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-ivory/80"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  )
}
