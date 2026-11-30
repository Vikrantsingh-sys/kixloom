import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../components/Motion'
import Field from '../components/Field'
import { SITE, inr, waLink } from '../data/site'
import { useCart } from '../hooks/useCart'
import useTitle from '../hooks/useTitle'
const empty = { name: '', phone: '', email: '', address: '', city: '', state: '', pin: '', note: '' }
export default function Checkout() {
  useTitle('Checkout'); const { lines, subtotal, clear } = useCart()
  const [f, setF] = useState(empty), [err, setErr] = useState({}), [done, setDone] = useState(false)
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault(); const x = {}
    if (f.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) x.phone = 'Enter a valid 10-digit mobile number.'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email.'
    if (f.address.trim().length < 6) x.address = 'Enter your full address.'
    if (!f.city.trim()) x.city = 'Required.'
    if (!f.state.trim()) x.state = 'Required.'
    if (!/^\d{6}$/.test(f.pin)) x.pin = 'Enter a 6-digit PIN code.'
    setErr(x); if (Object.keys(x).length) return
    const items = lines.map((l, i) => `${i + 1}. ${l.product.name}\n   Size: UK ${l.size} | Qty: ${l.qty} | ${inr(l.qty * l.product.price)}`).join('\n')
    const text = `NEW ORDER – KIXLOOM\n\n${items}\n\nSubtotal: ${inr(subtotal)}\nPayment: Cash on Delivery\n\nName: ${f.name}\nPhone: ${f.phone}\n${f.email ? 'Email: ' + f.email + '\n' : ''}Address: ${f.address}, ${f.city}, ${f.state} – ${f.pin}\n${f.note ? 'Note: ' + f.note : ''}`
    window.open(waLink(text), '_blank', 'noopener'); setDone(true); clear()
  }
  if (done) return <Page><div className="wrap py-32 text-center"><h1 className="h-display text-5xl">Almost there</h1><p className="mx-auto mt-6 max-w-md opacity-80">Your order message is ready in WhatsApp. Press send to confirm it with KIXLOOM. Your order is not placed until we reply.</p><Link to="/shop" className="btn btn-gold mt-8">Continue Shopping</Link></div></Page>
  if (!lines.length) return <Page><div className="wrap py-32 text-center"><h1 className="h-display text-5xl">Nothing to check out</h1><Link to="/shop" className="btn btn-gold mt-8">Shop now</Link></div></Page>
  return (
    <Page>
      <div className="wrap pt-16">
        <h1 className="h-display text-5xl md:text-7xl">Checkout</h1>
        <form onSubmit={submit} noValidate className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name" value={f.name} onChange={on('name')} error={err.name} autoComplete="name" />
            <Field label="Mobile / WhatsApp number" value={f.phone} onChange={on('phone')} error={err.phone} inputMode="tel" autoComplete="tel" />
            <div className="sm:col-span-2"><Field label="Email (optional)" value={f.email} onChange={on('email')} error={err.email} type="email" /></div>
            <div className="sm:col-span-2"><Field label="Shipping address" value={f.address} onChange={on('address')} error={err.address} autoComplete="street-address" /></div>
            <Field label="City" value={f.city} onChange={on('city')} error={err.city} />
            <Field label="State" value={f.state} onChange={on('state')} error={err.state} />
            <Field label="PIN code" value={f.pin} onChange={on('pin')} error={err.pin} inputMode="numeric" maxLength={6} />
            <div className="sm:col-span-2"><Field label="Order note (optional)" value={f.note} onChange={on('note')} /></div>
            <div className="border border-gold/30 p-5 text-sm sm:col-span-2"><p className="font-serif text-xl text-champ">Payment: Cash on Delivery</p>
              <p className="mt-2 opacity-75">Pay when your order arrives. Submitting opens WhatsApp with your order pre-filled; send it to confirm. Online payment is not connected and no order is stored on this website.</p></div>
          </div>
          <aside className="h-fit border border-gold/30 p-8">
            <h2 className="font-serif text-2xl">Order Summary</h2>
            <ul className="mt-6 space-y-4 text-sm">{lines.map((l) => <li key={l.id + l.size} className="flex gap-3"><img src={l.product.imgs[1]} alt="" className="h-16 w-14 object-cover" /><div className="flex-1"><p>{l.product.name}</p><p className="opacity-60">UK {l.size} × {l.qty}</p></div><p>{inr(l.qty * l.product.price)}</p></li>)}</ul>
            <div className="mt-6 flex justify-between border-t border-gold/20 pt-4 text-lg"><span>Total</span><span className="text-champ">{inr(subtotal)}*</span></div>
            <p className="mt-1 text-xs opacity-50">* Sample prices. Shipping confirmed on WhatsApp.</p>
            <button className="btn btn-gold mt-6 w-full">Confirm via WhatsApp</button>
          </aside>
        </form>
      </div>
    </Page>
  )
}
