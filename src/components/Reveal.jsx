import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'

export default function Reveal({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <m.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: 'easeOut' }}
    >
      {children}
    </m.div>
  )
}
