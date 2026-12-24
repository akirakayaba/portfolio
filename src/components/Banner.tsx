import { motion, useReducedMotion } from 'motion/react'

// Slow concentric rings behind the hero name.
export function Banner() {
  const still = useReducedMotion()
  const spin = (seconds: number, dir = 1) =>
    still ? {} : { animate: { rotate: 360 * dir }, transition: { duration: seconds, ease: 'linear' as const, repeat: Infinity } }
  return (
    <div aria-hidden className="pointer-events-none absolute top-1/2 -right-40 h-[620px] w-[620px] -translate-y-1/2 opacity-40 sm:-right-24 sm:opacity-70">
      <motion.svg viewBox="-100 -100 200 200" className="absolute inset-0" {...spin(90)}>
        <circle r="96" fill="none" stroke="#77776f" strokeWidth=".3" strokeDasharray="3 5" />
        <circle r="74" fill="none" stroke="#3a3a37" strokeWidth=".4" />
        <path d="M 74 0 A 74 74 0 0 1 37 64" fill="none" stroke="#d4ef4f" strokeWidth=".8" />
        <circle cx="96" cy="0" r="1.6" fill="#d4ef4f" />
      </motion.svg>
      <motion.svg viewBox="-100 -100 200 200" className="absolute inset-0" {...spin(60, -1)}>
        <polygon points="0,-55 48,-27 48,27 0,55 -48,27 -48,-27" fill="none" stroke="#55554f" strokeWidth=".4" />
        <polygon points="0,-32 28,16 -28,16" fill="none" stroke="#d4ef4f" strokeWidth=".4" />
      </motion.svg>
    </div>
  )
}
