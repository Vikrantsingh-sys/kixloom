import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { inr, SIZES } from '../data/site'
import { useCart } from '../hooks/useCart'
export default function ProductCard({ p }) {
  const { add } = useCart()
  const [open, setOpen] = useState(false)
  return (
    <article className="group">
      <Link to={`/product/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-char" aria-label={p.name}>
        <img src={p.imgs[0]} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] group-hover:opacity-0 group-hover:scale-105" />
        <img src={p.imgs[1]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 scale-110 transition duration-[900ms] group-hover:opacity-100 group-hover:scale-100" />
        <div className="absolute left-3 top-3 flex gap-2 text-[11px] tracking-widest">
          {p.isNew && <span className="bg-ink/80 text-champ px-2 py-1">NEW</span>}
          {p.bestseller && <span className="bg-gold text-ink px-2 py-1">BESTSELLER</span>}
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs opacity-60">{p.category}</p>
          <Link to={`/product/${p.slug}`} className="font-serif text-xl leading-snug hover:text-champ transition-colors">{p.name}</Link>
          <p className="mt-1 text-champ">{inr(p.price)}*</p>
        </div>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Quick add" className="mt-1 shrink-0 border border-gold/50 p-2 text-gold hover:bg-gold hover:text-ink transition-colors"><Plus size={16} /></button>
      </div>
      {open && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose size to add">
          {SIZES.map((s) => <button key={s} onClick={() => { add(p.id, s); setOpen(false) }} className="h-9 w-9 border border-gold/40 text-sm hover:bg-gold hover:text-ink transition-colors">{s}</button>)}
        </div>
      )}
    </article>
  )
}
