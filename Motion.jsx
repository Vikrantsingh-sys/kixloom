import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
export function Reveal({ children, delay = 0, y = 36, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  )
}
export function GoldLine({ className = '' }) {
  return <motion.span className={`block h-px bg-gold origin-left ${className}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
    viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }} />
}
export function Magnetic({ children, strength = 0.3 }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  const move = (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength) }
  return <motion.div className="inline-block" style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
}
export function Page({ children }) {
  return <motion.main id="main" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>{children}</motion.main>
}
export function SectionTitle({ title, sub, light }) {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <h2 className={`h-display text-4xl md:text-6xl ${light ? 'text-ink' : ''}`}>{title}</h2>
      <GoldLine className="w-24 mt-6" />
      {sub && <p className={`mt-6 leading-relaxed ${light ? 'text-ink/70' : 'text-ivory/70'}`}>{sub}</p>}
    </div>
  )
}
