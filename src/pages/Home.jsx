import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { Magnetic, Page, Reveal, SectionTitle, GoldLine } from '../components/Motion'
import ProductCard from '../components/ProductCard'
import { collections, products } from '../data/products'
import { REVIEWS, SITE } from '../data/site'
import useTitle from '../hooks/useTitle'

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const word = 'STEP INTO STYLE.'.split(' ')
  return (
    <section ref={ref} className="relative -mt-20 min-h-[100svh] overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-y-0 right-0 w-full lg:w-[55%]">
        <motion.img src={products[0].imgs[0]} alt="KIXLOOM crocodile embossed brown penny loafers" fetchpriority="high"
          initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2, ease: [0.2, 0.7, 0.2, 1], delay: 0.3 }}
          className="h-full w-full object-cover object-[50%_75%]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent lg:via-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      </motion.div>
      <div className="wrap relative flex min-h-[100svh] flex-col justify-end pb-16 pt-40 lg:pb-24">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mb-6 font-serif text-xl italic text-champ">KIXLOOM · Luxury Leather</motion.p>
        <h1 className="h-display text-[clamp(3.4rem,11vw,10rem)]" aria-label="Step into style.">
          {word.map((w, i) => (
            <span key={i} className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.5 + i * 0.15, ease: [0.2, 0.7, 0.2, 1] }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.9 }} className="mt-8 max-w-xl">
          <p className="font-serif text-2xl">Where timeless elegance meets modern sophistication.</p>
          <p className="mt-3 opacity-75">Discover a curated collection of premium men's footwear designed to elevate every step.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Magnetic><Link to="/collections" className="btn btn-gold">Explore Collection</Link></Magnetic>
            <Magnetic><Link to="/shop?sort=best" className="btn btn-line">Shop Bestsellers</Link></Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  useTitle(null)
  const best = products.filter((p) => p.bestseller), fresh = products.filter((p) => p.isNew)
  const [rev] = useState(REVIEWS)
  return (
    <Page>
      <Hero />
      <section className="wrap pt-32">
        <SectionTitle title="Featured Collections" sub="Begin with the silhouette that suits the occasion." />
        <div className="grid gap-6 md:grid-cols-3">
          {[collections[0], collections[1], collections[5]].map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.12}>
              <Link to={`/collections/${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-[1400ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6"><h3 className="font-serif text-3xl">{c.title}</h3><GoldLine className="mt-3 w-12 transition-all duration-700 group-hover:w-full" /></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap pt-32">
        <SectionTitle title="Best Sellers" sub="Pairs featured as customer favourites. Flags are editable in the product data." />
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">{best.map((p) => <Reveal key={p.id}><ProductCard p={p} /></Reveal>)}</div>
      </section>

      <section className="my-32 bg-ivory py-28 text-ink">
        <div className="wrap text-center">
          <Reveal><h2 className="h-display mx-auto max-w-4xl text-5xl md:text-8xl">Elegance Is Noticed.<br /><span className="italic text-leather">Style Is Remembered.</span></h2></Reveal>
          <Reveal delay={0.2}><div className="mt-10"><Link to="/about" className="btn btn-dark">Our Story</Link></div></Reveal>
        </div>
      </section>

      <section className="wrap">
        <SectionTitle title="New Arrivals" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">{fresh.map((p) => <Reveal key={p.id}><ProductCard p={p} /></Reveal>)}</div>
      </section>

      <section className="wrap grid items-center gap-12 pt-32 lg:grid-cols-2">
        <Reveal><div className="relative"><img src={products[4].imgs[1]} alt="Embossed emblem loafers, close view" loading="lazy" className="w-full object-cover" /><span className="absolute -bottom-4 -right-4 hidden h-32 w-32 border border-gold md:block" /></div></Reveal>
        <Reveal delay={0.15}>
          <h2 className="h-display text-4xl md:text-6xl">Details you see when you look closely.</h2>
          <GoldLine className="my-6 w-24" />
          <ul className="space-y-6">
            {[['Textured surfaces', 'Crocodile-effect embossing runs across vamps, side panels and straps.'], ['Considered hardware', 'Metal buckles and emblems add a quiet point of focus.'], ['Presented with care', 'Each pair is shown with its box and a satin dust bag.']].map(([t, d]) => (
              <li key={t}><h3 className="font-serif text-2xl text-champ">{t}</h3><p className="opacity-75">{d}</p></li>))}
          </ul>
        </Reveal>
      </section>

      <section className="wrap pt-32">
        <SectionTitle title="Customer Voices" sub="Placeholder text below. Replace with genuine reviews in src/data/site.js." />
        <div className="grid gap-6 md:grid-cols-3">{rev.map((r, i) => <Reveal key={i} delay={i * 0.1}><blockquote className="border border-gold/30 p-8"><p className="font-serif text-2xl italic">“{r.q}”</p><footer className="mt-6 text-sm text-champ">{r.n}</footer></blockquote></Reveal>)}</div>
      </section>

      <section className="wrap pt-32">
        <SectionTitle title={SITE.handle} sub="Follow the latest arrivals on Instagram." />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {products.map((p) => (
            <a key={p.id} href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Open KIXLOOM on Instagram" className="group relative block aspect-square overflow-hidden">
              <img src={p.imgs[1]} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 transition-opacity group-hover:opacity-100"><Instagram /></span>
            </a>))}
        </div>
      </section>
      <Newsletter />
    </Page>
  )
}

function Newsletter() {
  const [email, setEmail] = useState(''), [msg, setMsg] = useState('')
  const submit = (e) => { e.preventDefault(); setMsg(/^\S+@\S+\.\S+$/.test(email) ? 'Thank you. (Demo form: connect a mailing service to store sign-ups.)' : 'Please enter a valid email address.') }
  return (
    <section className="wrap pt-32">
      <div className="border border-gold/40 p-10 text-center md:p-20">
        <h2 className="h-display text-4xl md:text-6xl">Join the KIXLOOM list</h2>
        <p className="mx-auto mt-4 max-w-md opacity-75">New arrivals, first.</p>
        <form onSubmit={submit} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-4 sm:flex-row">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" className="input" />
          <button className="btn btn-gold">Subscribe</button>
        </form>
        {msg && <p role="status" className="mt-4 text-sm text-champ">{msg}</p>}
      </div>
    </section>
  )
}
