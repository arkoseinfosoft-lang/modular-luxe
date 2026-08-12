import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'collections', label: 'Collections' },
  { id: 'craft', label: 'Craftsmanship' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ active, onNavigate, onBook }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (id) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
        scrolled ? 'bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(176,141,87,0.25)] py-3' : 'bg-transparent py-6'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <button
          onClick={() => handleClick('home')}
          className="font-display text-2xl md:text-3xl tracking-[0.25em] text-charcoal"
        >
          LUMI<span className="text-gold">È</span>RE
        </button>

        <ul className="hidden md:flex items-center gap-10">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`text-[13px] tracking-[0.15em] uppercase gold-underline transition-colors ${
                  active === link.id ? 'text-gold' : 'text-charcoal/80 hover:text-charcoal'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={onBook}
          className="hidden md:inline-flex items-center border border-charcoal/80 px-6 py-2.5 text-[12px] tracking-[0.2em] uppercase hover:bg-charcoal hover:text-ivory transition-colors duration-400"
        >
          Book Consultation
        </button>

        <button className="md:hidden text-charcoal" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-ivory border-t border-gold/20"
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleClick(link.id)}
                    className={`text-lg font-display tracking-wide ${active === link.id ? 'text-gold' : 'text-charcoal'}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <button
                onClick={() => {
                  setOpen(false)
                  onBook()
                }}
                className="mt-2 border border-charcoal px-6 py-3 text-[12px] tracking-[0.2em] uppercase text-center"
              >
                Book Consultation
              </button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
