import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] bg-ivory flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-5xl tracking-[0.3em] text-charcoal"
          >
            LUMI<span className="text-gold">È</span>RE
          </motion.div>
          <motion.div
            className="mt-6 h-[1px] bg-gold"
            initial={{ width: 0 }}
            animate={{ width: 160 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-4 text-[11px] tracking-[0.4em] text-stone uppercase"
          >
            Modular Kitchens &amp; Furniture
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
