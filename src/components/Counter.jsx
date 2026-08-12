import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

export default function Counter({ to, suffix = '', duration = 2, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.floor(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <motion.span ref={ref} className={className || 'font-display text-5xl md:text-6xl'}>
      {value}
      {suffix}
    </motion.span>
  )
}
