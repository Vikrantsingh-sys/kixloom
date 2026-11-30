import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Instagram, MapPin, Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react'
import { SITE, waLink } from '../data/site'
import { useCart } from '../hooks/useCart'
import { Cursor, Loader, Toast } from '../components/Extras'

const NAV = [['Shop', '/shop'], ['Collections', '/collections'], ['About', '/about'], ['Contact', '/contact'], ['FAQ', '/faq']]

function Header() {
  const { count } = useCart(); const nav = useNavigate(); const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false), [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [q, setQ] = useState('')
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { setMenu(false); setSearch(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : '' }, [menu])
  const go = (e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q.trim())}`); setQ('') }
  return (
    <>
      <div className="bg-gold text-ink text-center text-xs tracking-[0.2em] py-2 px-4">COMPLIMENTARY DUST BAG WITH EVERY PAIR · ORDER ON WHATSAPP +91 96254 96634</div>
      <header className={`sticky top-0 z-50 transition-colors duration-500 ${scrolled || menu ? 'bg-ink/95 backdrop-blur border-b border-gold/20' : 'bg-gradient-to-b from-ink/80 to-transparent'}`}>
        <div className="wrap flex h-20 items-center justify-between">
          <button className="lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu"><Menu /></button>
          <nav aria-label="Primary" className="hidden lg:flex gap-10 text-[13px] tracking-[0.18em] uppercase">
            {NAV.slice(0, 3).map(([l, to]) => <NavLink key={to} to={to} className={({ isActive }) => `hover:text-champ transition-colors ${isActive ? 'text-champ' : ''}`}>{l}</NavLink>)}
          </nav>
          <Link to="/" aria-label="KIXLOOM home" className="absolute left-1/2 -translate-x-1/2"><img src={SITE.logo} alt="KIXLOOM" className="h-14 w-14 rounded-full" /></Link>
          <div className="flex items-center gap-6">
            <nav aria-label="Secondary" className="hidden lg:flex gap-10 text-[13px] tracking-[0.18em] uppercase">
              {NAV.slice(3).map(([l, to]) => <NavLink key={to} to={to} className={({ isActive }) => `hover:text-champ transition-colors ${isActive ? 'text-champ' : ''}`}>{l}</NavLink>)}
            </nav>
            <button onClick={() => setSearch(!search)} aria-label="Search"><Search size={20} /></button>
            <Link to="/cart" aria-label={`Cart, ${count} items`} className="relative">
              <ShoppingBag size={20} />
              <AnimatePresence mode="popLayout">{count > 0 && <motion.span key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="absolute -right-3 -top-2 grid h-5 w-5 place-items-center rounded-full bg-gold text-[11px] text-ink">{count}</motion.span>}</AnimatePresence>
            </Link>
          </div>
        </div>
        <AnimatePresence>{search && (
          <motion.form onSubmit={go} initial={{ height: 0, opacity: 0 }} animate={{ height: 72, opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold/20 bg-ink">
            <div className="wrap flex h-[72px] items-center gap-4"><Search size={18} className="text-gold" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search loafers, oxford, black…" aria-label="Search products" className="input !border-0 text-lg" /></div>
          </motion.form>)}
        </AnimatePresence>
      </header>
      <AnimatePresence>{menu && (
        <motion.div className="fixed inset-0 z-[60] bg-ink" initial={{ clipPath: 'circle(0% at 0 0)' }} animate={{ clipPath: 'circle(150% at 0 0)' }} exit={{ clipPath: 'circle(0% at 0 0)' }} transition={{ duration: 0.7 }}>
          <div className="wrap flex h-20 items-center justify-between"><img src={SITE.logo} alt="KIXLOOM" className="h-14 w-14 rounded-full" /><button onClick={() => setMenu(false)} aria-label="Close menu"><X /></button></div>
          <nav className="wrap mt-10 flex flex-col gap-5">
            {[['Home', '/'], ...NAV].map(([l, to], i) => <motion.div key={to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.07 }}><Link to={to} className="h-display text-5xl">{l}</Link></motion.div>)}
          </nav>
        </motion.div>)}
      </AnimatePresence>
    </>
  )
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-gold/30 bg-char">
      <div className="wrap grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <img src={SITE.logo} alt="KIXLOOM" className="h-24 w-24 rounded-full" />
          <p className="mt-6 max-w-sm font-serif text-2xl">Elegance Is Noticed. Style Is Remembered.</p>
        </div>
        <div className="space-y-3 text-sm"><p className="text-champ tracking-widest">EXPLORE</p>{[['Shop All', '/shop'], ['Collections', '/collections'], ['About', '/about'], ['FAQ & Support', '/faq'], ['Cart', '/cart']].map(([l, t]) => <Link key={t} to={t} className="block opacity-80 hover:text-champ">{l}</Link>)}</div>
        <div className="space-y-3 text-sm">
          <p className="text-champ tracking-widest">VISIT & CONTACT</p>
          <p className="flex gap-2 opacity-80"><MapPin size={16} className="mt-1 shrink-0 text-gold" />{SITE.address}</p>
          <a href="tel:+919625496634" className="flex gap-2 opacity-80 hover:text-champ"><Phone size={16} className="text-gold" />{SITE.phone}</a>
          <a href={waLink('Hello KIXLOOM, I would like to know more.')} target="_blank" rel="noreferrer" className="flex gap-2 opacity-80 hover:text-champ"><MessageCircle size={16} className="text-gold" />WhatsApp</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="flex gap-2 opacity-80 hover:text-champ"><Instagram size={16} className="text-gold" />{SITE.handle}</a>
        </div>
      </div>
      <div className="border-t border-gold/20 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} KIXLOOM. All rights reserved.</div>
    </footer>
  )
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[200] focus:bg-gold focus:p-2 focus:text-ink">Skip to content</a>
      <Loader /><Cursor /><Header />{children}<Footer /><Toast />
      <a href={waLink('Hello KIXLOOM, I have a question.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 left-5 z-[70] grid h-12 w-12 place-items-center rounded-full bg-gold text-ink shadow-xl hover:bg-champ transition-colors"><MessageCircle /></a>
    </>
  )
}
