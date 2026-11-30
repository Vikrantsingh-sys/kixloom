import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { GoldLine, Page, Reveal } from '../components/Motion'
import Field from '../components/Field'
import { products } from '../data/products'
import { FAQS, SITE, SIZE_GUIDE, waLink } from '../data/site'
import useTitle from '../hooks/useTitle'

export function About() {
  useTitle('About KIXLOOM', 'The story, philosophy and vision behind KIXLOOM men\'s footwear.')
  const blocks = [['Our Philosophy', 'A well-chosen shoe finishes an outfit. We look for texture, silhouette and finish that reward a second glance.'], ['Our Vision', 'To make India\'s premium men\'s footwear destination feel as considered online as it does in the store.'], ['Our Commitment to Style', 'From loafers to formal lace-ups, every pair we show is chosen to look sharp, sit well in a wardrobe and arrive properly presented.']]
  return (
    <Page>
      <section className="wrap pt-16">
        <h1 className="h-display max-w-4xl text-5xl md:text-8xl">KIXLOOM is where style takes its first step.</h1><GoldLine className="mt-8 w-32" />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-80">KIXLOOM is a premium men's footwear brand based in Kalkaji, Delhi. Our collection brings together designer loafers, Oxford and formal lace-up shoes under one idea: Step Into Style.</p>
      </section>
      <section className="wrap grid gap-6 pt-24 md:grid-cols-2"><Reveal><img src={products[1].imgs[0]} alt="Tan lace-up shoes with box and dust bag" loading="lazy" className="aspect-[4/5] w-full object-cover" /></Reveal>
        <Reveal delay={0.15}><img src={products[3].imgs[0]} alt="Black lace-up shoes with dust bag" loading="lazy" className="aspect-[4/5] w-full object-cover md:mt-24" /></Reveal></section>
      <section className="wrap grid gap-12 pt-24 md:grid-cols-3">{blocks.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><h2 className="font-serif text-3xl text-champ">{t}</h2><GoldLine className="my-4 w-12" /><p className="opacity-80">{d}</p></Reveal>)}</section>
      <div className="wrap pt-20 text-center"><Link to="/collections" className="btn btn-gold">Explore Collections</Link></div>
    </Page>
  )
}

export function Contact() {
  useTitle('Contact Us')
  const [f, setF] = useState({ name: '', phone: '', message: '' }), [err, setErr] = useState({}), [sent, setSent] = useState(false)
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault(); const x = {}
    if (f.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\d{10}$/.test(f.phone.replace(/\D/g, '').slice(-10))) x.phone = 'Enter a valid 10-digit number.'
    if (f.message.trim().length < 5) x.message = 'Write a short message.'
    setErr(x); if (Object.keys(x).length) return
    window.open(waLink(`Hello KIXLOOM,\n${f.message}\n\n– ${f.name}, ${f.phone}`), '_blank', 'noopener'); setSent(true)
  }
  const row = 'flex items-center gap-3 hover:text-champ transition-colors'
  return (
    <Page>
      <div className="wrap grid gap-16 pt-16 lg:grid-cols-2">
        <div>
          <h1 className="h-display text-5xl md:text-7xl">Contact Us</h1>
          <div className="mt-10 space-y-5">
            <a className={row} href="tel:+919625496634"><Phone className="text-gold" size={18} />{SITE.phone}</a>
            <a className={row} href={waLink('Hello KIXLOOM')} target="_blank" rel="noreferrer"><MessageCircle className="text-gold" size={18} />WhatsApp us</a>
            <a className={row} href={SITE.instagram} target="_blank" rel="noreferrer"><Instagram className="text-gold" size={18} />{SITE.handle}</a>
            <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-gold" size={18} />{SITE.address}</p>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-6">
          <Field label="Name" value={f.name} onChange={on('name')} error={err.name} />
          <Field label="Phone" value={f.phone} onChange={on('phone')} error={err.phone} inputMode="tel" />
          <Field as="textarea" rows={4} label="Message" value={f.message} onChange={on('message')} error={err.message} />
          <button className="btn btn-gold">Send via WhatsApp</button>
          {sent && <p role="status" className="text-sm text-champ">WhatsApp is open with your message. Press send to reach us.</p>}
        </form>
      </div>
      <div className="wrap pt-20"><iframe title="KIXLOOM store location, Kalkaji Gol Chakkar, Delhi" src={SITE.mapSrc} loading="lazy" className="h-[420px] w-full border border-gold/30 grayscale invert-[.92] contrast-[.9]" /></div>
    </Page>
  )
}

export function FAQ() {
  useTitle('FAQ & Support'); const { hash } = useLocation(); const [open, setOpen] = useState(0)
  useEffect(() => { if (hash) document.querySelector(hash)?.scrollIntoView() }, [hash])
  return (
    <Page>
      <div className="wrap pt-16">
        <h1 className="h-display text-5xl md:text-7xl">FAQ & Support</h1>
        <p className="mt-4 text-sm opacity-60">Policy answers are drafts. Edit them in src/data/site.js.</p>
        <div className="mt-12 max-w-3xl divide-y divide-gold/20 border-y border-gold/20">
          {FAQS.map((x, i) => (
            <div key={x.q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left"><span><span className="block text-xs text-gold">{x.g}</span><span className="font-serif text-2xl">{x.q}</span></span><ChevronDown className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} /></button>
              {open === i && <p className="pb-6 opacity-80">{x.a}</p>}
            </div>))}
        </div>
        <section id="size-guide" className="mt-24 max-w-2xl scroll-mt-28">
          <h2 className="h-display text-4xl">Size Guide</h2><p className="mt-2 text-sm opacity-60">Approximate conversions. Verify against your own foot length.</p>
          <table className="mt-6 w-full text-left"><thead className="text-gold"><tr><th className="py-3">UK</th><th>EU</th><th>Foot length (cm)</th></tr></thead>
            <tbody className="divide-y divide-gold/20">{SIZE_GUIDE.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="py-3">{c}</td>)}</tr>)}</tbody></table>
        </section>
        <section className="mt-24 flex flex-wrap items-center justify-between gap-6 border border-gold/30 p-10">
          <div><h2 className="font-serif text-3xl">Still need help?</h2><p className="opacity-70">Our team replies on WhatsApp.</p></div>
          <a href={waLink('Hello KIXLOOM, I need support.')} target="_blank" rel="noreferrer" className="btn btn-gold">Contact Support</a>
        </section>
      </div>
    </Page>
  )
}
