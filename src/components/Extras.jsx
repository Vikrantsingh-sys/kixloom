import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { SITE } from '../data/site'
import { byId } from '../data/products'
import { useCart } from '../hooks/useCart'
export function Loader() {
  const [show, setShow] = useState(() => !sessionStorage.getItem('kx-seen'))
  useEffect(() => { if (!show) return; const t = setTimeout(() => { setShow(false); sessionStorage.setItem('kx-seen', '1') }, 1900); return () => clearTimeout(t) }, [show])
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-ink" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <div className="text-center">
            <motion.img src={SITE.logo} alt="KIXLOOM" className="mx-auto h-40 w-40 rounded-full" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} />
            <motion.span className="mx-auto mt-8 block h-px bg-gold" initial={{ width: 0 }} animate={{ width: 160 }} transition={{ duration: 1.5 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 400, damping: 30 }), sy = useSpring(y, { stiffness: 400, damping: 30 })
  const [on, setOn] = useState(false), [big, setBig] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setOn(true); document.documentElement.classList.add('fine-cursor')
    const mv = (e) => { x.set(e.clientX - 14); y.set(e.clientY - 14); setBig(!!e.target.closest?.('a,button,[role=button]')) }
    window.addEventListener('mousemove', mv)
    return () => { window.removeEventListener('mousemove', mv); document.documentElement.classList.remove('fine-cursor') }
  }, [])
  if (!on) return null
  return <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-7 w-7 rounded-full border border-gold mix-blend-difference" style={{ x: sx, y: sy }} animate={{ scale: big ? 1.9 : 1 }} />
}
export function Toast() {
  const { toast } = useCart()
  const p = toast && byId(toast.id)
  return (
    <AnimatePresence>
      {p && (
        <motion.div key={toast.t} role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
          className="fixed bottom-5 right-5 z-[80] flex max-w-sm items-center gap-4 border border-gold/50 bg-char p-3 shadow-2xl">
          <img src={p.imgs[1]} alt="" className="h-16 w-14 object-cover" />
          <div className="text-sm"><p className="text-champ">Added to cart</p><p className="line-clamp-1">{p.name}</p><p className="opacity-60">Size UK {toast.size}</p></div>
          <Link to="/cart" className="ml-2 text-xs tracking-widest text-gold underline">VIEW</Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
