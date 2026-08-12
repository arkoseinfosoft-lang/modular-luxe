import { motion } from 'framer-motion'
import { Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react'

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-ivory pt-20 pb-8 px-6 md:px-10 border-t border-charcoal/10 relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <p className="font-display text-3xl tracking-[0.2em] mb-4">
            LUMI<span className="text-gold">È</span>RE
          </p>
          <p className="text-stone text-sm font-light max-w-sm leading-relaxed">
            Bespoke modular kitchens and luxury furniture, designed with precision and crafted to
            last generations.
          </p>
          <div className="flex gap-4 mt-6">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 flex items-center justify-center border border-charcoal/15 hover:border-gold hover:text-gold transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-stone mb-4">Navigate</p>
          <ul className="space-y-2.5 text-sm">
            {[
              ['home', 'Home'],
              ['collections', 'Collections'],
              ['craft', 'Craftsmanship'],
              ['gallery', 'Gallery'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <li key={id}>
                <button onClick={() => onNavigate(id)} className="gold-underline text-charcoal/70 hover:text-charcoal">
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-stone mb-4">Studio</p>
          <ul className="space-y-2.5 text-sm text-charcoal/70">
            <li>Civil Lines, Kanpur, UP</li>
            <li>+91 98765 43210</li>
            <li>studio@lumiere.example</li>
            <li>Mon – Sat, 10am – 7pm</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-charcoal/10">
        <p className="text-xs text-stone">© {new Date().getFullYear()} LUMIÈRE Interiors. All rights reserved.</p>
        <motion.button
          whileHover={{ y: -3 }}
          onClick={() => onNavigate('home')}
          className="h-10 w-10 rounded-full border border-charcoal/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </motion.button>
      </div>
    </footer>
  )
}
