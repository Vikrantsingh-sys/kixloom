import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Minus, Plus, Truck } from 'lucide-react'
import { Page } from '../components/Motion'
import ProductCard from '../components/ProductCard'
import { PRICE_NOTE, bySlug, products } from '../data/products'
import { SIZES, inr, waLink } from '../data/site'
import { useCart } from '../hooks/useCart'
import useTitle from '../hooks/useTitle'

export default function Product() {
  const { slug } = useParams(); const p = bySlug(slug); const nav = useNavigate(); const { add } = useCart()
  const [img, setImg] = useState(0), [size, setSize] = useState(''), [qty, setQty] = useState(1), [err, setErr] = useState('')
  useTitle(p?.name, p?.description)
  if (!p) return <Page><div className="wrap py-32 text-center"><h1 className="h-display text-5xl">Product not found</h1><Link to="/shop" className="btn btn-gold mt-8">Back to shop</Link></div></Page>
  const need = () => { if (!size) { setErr('Please select a size.'); return false } setErr(''); return true }
  const related = products.filter((x) => x.id !== p.id && x.collections.some((c) => p.collections.includes(c))).slice(0, 3)
  const wa = waLink(`Hello KIXLOOM, I am interested in:\n${p.name}\nSize: ${size ? 'UK ' + size : 'not selected'}\nQuantity: ${qty}\nPlease share availability and price.`)
  return (
    <Page>
      <div className="wrap grid gap-12 pt-10 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-[88px_1fr]">
          <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
            {p.imgs.map((s, i) => <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`} className={`aspect-[4/5] w-20 overflow-hidden border ${img === i ? 'border-gold' : 'border-transparent opacity-60'}`}><img src={s} alt="" className="h-full w-full object-cover" /></button>)}
          </div>
          <div className="relative order-1 aspect-[4/5] overflow-hidden bg-char sm:order-2">
            <AnimatePresence mode="wait"><motion.img key={img} src={p.imgs[img]} alt={`${p.name}, view ${img + 1}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 h-full w-full object-cover" /></AnimatePresence>
          </div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm text-gold">{p.category}</p>
          <h1 className="h-display mt-2 text-4xl md:text-5xl">{p.name}</h1>
          <p className="mt-4 text-2xl text-champ">{inr(p.price)}*</p><p className="text-xs opacity-50">{PRICE_NOTE}</p>
          <p className="mt-6 max-w-lg leading-relaxed opacity-80">{p.description}</p>
          <fieldset className="mt-8"><legend className="mb-3 text-sm">Size (UK) <Link to="/faq#size-guide" className="ml-2 text-gold underline">Size guide</Link></legend>
            <div className="flex flex-wrap gap-2">{SIZES.map((s) => <motion.button whileTap={{ scale: 0.92 }} key={s} onClick={() => { setSize(s); setErr('') }} aria-pressed={size === s} className={`h-12 w-12 border transition-colors ${size === s ? 'border-gold bg-gold text-ink' : 'border-gold/30 hover:border-gold'}`}>{s}</motion.button>)}</div>
            {err && <p role="alert" className="mt-2 text-sm text-[#e07a5f]">{err}</p>}
          </fieldset>
          <div className="mt-6 flex items-center gap-4"><span className="text-sm">Quantity</span>
            <div className="flex items-center border border-gold/30"><button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))} className="p-3"><Minus size={14} /></button><span className="w-8 text-center" aria-live="polite">{qty}</span><button aria-label="Increase" onClick={() => setQty(Math.min(10, qty + 1))} className="p-3"><Plus size={14} /></button></div></div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => need() && add(p.id, size, qty)} className="btn btn-gold flex-1">Add to Cart</button>
            <button onClick={() => { if (need()) { add(p.id, size, qty); nav('/checkout') } }} className="btn btn-line flex-1">Buy Now</button>
          </div>
          <a href={wa} target="_blank" rel="noreferrer" className="btn btn-line mt-3 w-full"><MessageCircle size={16} />Enquire on WhatsApp</a>
          <div className="mt-10 divide-y divide-gold/20 border-y border-gold/20 text-sm">
            <h2 className="py-3 font-serif text-xl text-champ">Specifications</h2>
            {p.specs.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3"><span className="opacity-60">{k}</span><span className="text-right">{v}</span></div>)}
            {p.packaging && <div className="flex justify-between gap-6 py-3"><span className="opacity-60">Packaging shown</span><span className="text-right">{p.packaging}</span></div>}
            <div className="flex gap-3 py-4 opacity-80"><Truck size={18} className="shrink-0 text-gold" /><p>Delivery from our Delhi store. Cash on Delivery available. Timelines are confirmed on WhatsApp.</p></div>
          </div>
        </div>
      </div>
      <section className="wrap pt-28"><h2 className="h-display mb-10 text-4xl">You may also like</h2>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>
    </Page>
  )
}
