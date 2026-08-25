import { motion } from 'framer-motion'

// Premium scroll-in reveal for imagery. The element rests at scale 0.94 /
// opacity 0.65 below the fold and settles to 1 / 1 as it enters view — once,
// with a slow, expensive easing. No rotation, no large movement.
export default function MotionReveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ scale: 0.94, opacity: 0.65 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
