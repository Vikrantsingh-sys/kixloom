import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Page } from '../components/Motion'
import { inr } from '../data/site'
import { useCart } from '../hooks/useCart'
import useTitle from '../hooks/useTitle'
export default function Cart() {
  useTitle('Your Cart'); const { lines, subtotal, setQty, remove } = useCart()
  return (
    <Page>
      <div className="wrap pt-16">
        <h1 className="h-display text-5xl md:text-7xl">Your Cart</h1>
        {!lines.length ? (
          <div className="py-24 text-center"><p className="font-serif text-3xl opacity-70">Your cart is empty.</p><Link to="/shop" className="btn btn-gold mt-8">Continue Shopping</Link></div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
            <ul className="divide-y divide-gold/20 border-y border-gold/20">
              <AnimatePresence initial={false}>{lines.map((l) => (
                <motion.li key={l.id + l.size} layout exit={{ opacity: 0, height: 0 }} className="flex gap-5 py-6">
                  <img src={l.product.imgs[1]} alt={l.product.name} className="h-32 w-28 object-cover" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-4"><div><Link to={`/product/${l.product.slug}`} className="font-serif text-xl hover:text-champ">{l.product.name}</Link><p className="text-sm opacity-60">Size UK {l.size}</p></div>
                      <button onClick={() => remove(l.id, l.size)} aria-label={`Remove ${l.product.name}`}><X size={18} /></button></div>
                    <div className="flex items-center justify-between"><div className="flex items-center border border-gold/30"><button aria-label="Decrease" onClick={() => setQty(l.id, l.size, l.qty - 1)} className="p-2"><Minus size={14} /></button><span className="w-8 text-center">{l.qty}</span><button aria-label="Increase" onClick={() => setQty(l.id, l.size, l.qty + 1)} className="p-2"><Plus size={14} /></button></div>
                      <p className="text-champ">{inr(l.qty * l.product.price)}*</p></div>
                  </div>
                </motion.li>))}</AnimatePresence>
            </ul>
            <aside className="h-fit border border-gold/30 p-8">
              <h2 className="font-serif text-2xl">Summary</h2>
              <div className="mt-6 flex justify-between"><span>Subtotal</span><span>{inr(subtotal)}*</span></div>
              <div className="mt-2 flex justify-between opacity-70"><span>Shipping</span><span>Confirmed on WhatsApp</span></div>
              <div className="mt-4 flex justify-between border-t border-gold/20 pt-4 text-lg"><span>Total</span><span className="text-champ">{inr(subtotal)}*</span></div>
              <p className="mt-2 text-xs opacity-50">* Sample prices (placeholders).</p>
              <Link to="/checkout" className="btn btn-gold mt-6 w-full">Proceed to Checkout</Link>
              <Link to="/shop" className="btn btn-line mt-3 w-full">Continue Shopping</Link>
            </aside>
          </div>)}
      </div>
    </Page>
  )
}
