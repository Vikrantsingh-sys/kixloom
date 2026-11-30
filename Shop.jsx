import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Page } from '../components/Motion'
import ProductCard from '../components/ProductCard'
import { PRICE_NOTE, collections, products } from '../data/products'
import useTitle from '../hooks/useTitle'

const PRICES = [['', 'Any price'], ['5000', 'Under ₹5,000'], ['5500', 'Under ₹5,500']]
export default function Shop({ preset, heading }) {
  useTitle(heading || 'Shop All', 'Browse KIXLOOM premium men\'s footwear.')
  const [sp, setSp] = useSearchParams()
  const cat = preset || sp.get('cat') || '', q = (sp.get('q') || '').toLowerCase(), max = Number(sp.get('max')) || Infinity, sort = sp.get('sort') || ''
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }) }
  const list = useMemo(() => {
    let l = products.filter((p) => (!cat || p.collections.includes(cat)) && p.price <= max && (!q || `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(q)))
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'new') l = [...l].sort((a, b) => Number(b.isNew) - Number(a.isNew))
    if (sort === 'best') l = [...l].sort((a, b) => Number(b.bestseller) - Number(a.bestseller))
    return l
  }, [cat, q, max, sort])
  const chip = (on) => `border px-4 py-2 text-sm transition-colors ${on ? 'border-gold bg-gold text-ink' : 'border-gold/30 hover:border-gold'}`
  return (
    <Page>
      <div className="wrap pb-10 pt-16">
        <h1 className="h-display text-5xl md:text-7xl">{heading || 'Shop All'}</h1>
        {q && <p className="mt-3 opacity-70">Results for “{sp.get('q')}”</p>}
        {!preset && (
          <div className="mt-10 flex flex-col gap-6 border-y border-gold/20 py-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
              <button className={chip(!cat)} onClick={() => set('cat', '')}>All</button>
              {collections.filter((c) => c.slug !== 'derby').map((c) => <button key={c.slug} className={chip(cat === c.slug)} onClick={() => set('cat', c.slug)}>{c.title}</button>)}
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <select aria-label="Price" value={sp.get('max') || ''} onChange={(e) => set('max', e.target.value)} className="border border-gold/30 bg-ink px-3 py-2">{PRICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              <select aria-label="Sort" value={sort} onChange={(e) => set('sort', e.target.value)} className="border border-gold/30 bg-ink px-3 py-2">
                <option value="">Featured</option><option value="new">New arrivals</option><option value="best">Bestsellers</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
              </select>
            </div>
          </div>)}
      </div>
      <div className="wrap">
        {list.length ? <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <p className="py-24 text-center font-serif text-3xl opacity-70">{preset ? 'This collection is arriving soon.' : 'No products match your filters.'}</p>}
        <p className="mt-12 text-xs opacity-50">{PRICE_NOTE}</p>
      </div>
    </Page>
  )
}
