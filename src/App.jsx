import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X, XCircle } from 'lucide-react'

import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Collections from './components/Collections'
import About from './components/About'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PaymentModal from './components/PaymentModal'

const SECTION_IDS = ['home', 'collections', 'craft', 'gallery', 'contact']

export default function App() {
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('home')
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState('signature')
  const [banner, setBanner] = useState(null) // 'success' | 'cancelled' | null
  const isClicking = useRef(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const payment = params.get('payment')
    if (payment === 'success' || payment === 'cancelled') {
      setBanner(payment)
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClicking.current) return
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [loading])

  const navigate = (id) => {
    isClicking.current = true
    setActive(id)

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setTimeout(() => (isClicking.current = false), 800)
      return
    }

    const el = document.getElementById(id)
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.offsetHeight : 70
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight + 8

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      })
    }
    setTimeout(() => (isClicking.current = false), 800)
  }

  const openBooking = (packageId) => {
    if (packageId) setSelectedPackage(packageId)
    setModalOpen(true)
  }

  const handleSelectCollection = (item) => {
    const map = {
      'modular-kitchens': 'signature',
      'kitchen-islands': 'essential',
      wardrobes: 'essential',
      'living-room': 'signature',
      dining: 'essential',
      cabinetry: 'atelier',
    }
    openBooking(map[item.id] || 'signature')
  }

  return (
    <>
      <Loader show={loading} />
      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <ScrollProgress />
          <Navbar active={active} onNavigate={navigate} onBook={() => openBooking()} />

          <main>
            <Hero onNavigate={navigate} />
            <Marquee />
            <Collections onSelect={handleSelectCollection} />
            <About />
            <Process />
            <Gallery />
            <Testimonials />
            <Contact onBook={() => openBooking()} />
          </main>

          <Footer onNavigate={navigate} />

          <PaymentModal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            initialPackageId={selectedPackage}
          />

          <AnimatePresence>
            {banner && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[99] bg-charcoal text-ivory px-6 py-4 flex items-center gap-3 shadow-xl max-w-[92vw]"
              >
                {banner === 'success' ? (
                  <CheckCircle2 className="text-gold shrink-0" size={20} />
                ) : (
                  <XCircle className="text-gold shrink-0" size={20} />
                )}
                <p className="text-sm">
                  {banner === 'success'
                    ? 'Payment successful — welcome to LUMIÈRE. We\u2019ll be in touch shortly.'
                    : 'Checkout was cancelled. No amount was charged.'}
                </p>
                <button onClick={() => setBanner(null)} className="ml-2 text-ivory/60 hover:text-ivory">
                  <X size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  )
}
