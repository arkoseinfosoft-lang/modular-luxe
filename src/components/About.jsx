import { motion } from 'framer-motion'
import { Hammer, Ruler, ShieldCheck, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import Counter from './Counter'
import { IMAGES } from '../data/products'

const POINTS = [
  { icon: Ruler, title: 'Precision Design', text: 'Every module is drawn to your exact measurements before a single cut is made.' },
  { icon: Hammer, title: 'Master Craftsmen', text: 'In-house carpenters and finishers with an average of 15 years experience.' },
  { icon: ShieldCheck, title: '10-Year Warranty', text: 'Structural hardware and carcass covered, with lifetime service support.' },
  { icon: Sparkles, title: 'Premium Finishes', text: 'Italian laminates, natural veneers and hand-lacquered surfaces.' },
]

export default function About() {
  return (
    <section id="craft" className="relative bg-charcoal text-ivory py-28 md:py-36 px-6 md:px-10 overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden">
              <motion.img
                src={IMAGES.kitchenWood}
                alt="Craftsman finishing a modular kitchen cabinet"
                initial={{ scale: 1.25 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-[520px] object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="absolute -bottom-8 -right-6 md:-right-10 bg-ivory text-charcoal px-8 py-6 shadow-xl"
            >
              <Counter to={24} suffix="+" className="font-display text-5xl md:text-6xl text-charcoal" />
              <p className="text-[11px] tracking-[0.2em] uppercase text-stone mt-1">Years of Craft</p>
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-gold text-[12px] tracking-[0.4em] uppercase mb-4">Our Craftsmanship</p>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Where Old-World Joinery Meets Modern Precision
            </h2>
            <p className="mt-6 text-ivory/70 font-light text-base md:text-lg leading-relaxed">
              Every LUMIÈRE piece begins as a hand-drawn sketch and ends as a millimetre-accurate
              installation. We blend traditional cabinet-making with CNC precision engineering —
              so every drawer glides, every seam disappears, and every finish lasts a lifetime.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-8 mt-12">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="flex gap-4">
                  <p.icon className="text-gold shrink-0 mt-1" size={26} strokeWidth={1.4} />
                  <div>
                    <h4 className="font-display text-xl mb-1">{p.title}</h4>
                    <p className="text-ivory/60 text-sm font-light leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal className="max-w-7xl mx-auto mt-24 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-ivory/10 pt-14">
        {[
          { to: 3200, suffix: '+', label: 'Kitchens Installed' },
          { to: 24, suffix: '', label: 'Cities Served' },
          { to: 98, suffix: '%', label: 'Client Satisfaction' },
          { to: 15, suffix: '', label: 'Design Awards' },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <Counter to={s.to} suffix={s.suffix} className="font-display text-4xl md:text-5xl text-ivory" />
            <p className="text-[11px] tracking-[0.2em] uppercase text-ivory/50 mt-2">{s.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
