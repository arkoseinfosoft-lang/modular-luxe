import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { COLLECTIONS } from '../data/products'

export default function Collections({ onSelect }) {
  return (
    <section id="collections" className="relative bg-ivory py-28 md:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-16 md:mb-20">
          <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">Our Collections</p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Six Ways to Reimagine Your Space
          </h2>
          <p className="mt-6 text-stone text-base md:text-lg font-light">
            Each collection is fully modular — mix finishes, layouts and hardware to build a
            kitchen or interior that is entirely, uniquely yours.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {COLLECTIONS.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <motion.article
                whileHover="hover"
                className="group relative overflow-hidden bg-charcoal cursor-pointer"
                onClick={() => onSelect(item)}
              >
                <div className="relative h-[420px] overflow-hidden">
                  <motion.img
                    src={item.img}
                    alt={item.title}
                    variants={{ hover: { scale: 1.12 } }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent" />

                  <span className="absolute top-5 left-5 text-[10px] tracking-[0.25em] uppercase bg-ivory/90 text-charcoal px-3 py-1.5">
                    {item.tag}
                  </span>

                  <motion.div
                    variants={{ hover: { y: -6, opacity: 1 } }}
                    initial={{ opacity: 0.95 }}
                    className="absolute bottom-0 left-0 right-0 p-6 md:p-7"
                  >
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl text-ivory">{item.title}</h3>
                        <p className="text-gold-light text-sm mt-1">{item.price}</p>
                      </div>
                      <motion.span
                        variants={{ hover: { rotate: 45, backgroundColor: '#B08D57' } }}
                        className="flex items-center justify-center h-11 w-11 rounded-full border border-ivory/40 text-ivory shrink-0"
                      >
                        <ArrowUpRight size={18} />
                      </motion.span>
                    </div>
                    <motion.p
                      variants={{ hover: { height: 'auto', opacity: 1, marginTop: 12 } }}
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="overflow-hidden text-ivory/70 text-sm font-light leading-relaxed"
                    >
                      {item.desc}
                    </motion.p>
                  </motion.div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
