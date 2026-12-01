import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { byId } from '../data/products'
const Ctx = createContext(null)
export const useCart = () => useContext(Ctx)
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('kixloom-cart')) || [] } catch { return [] } })
  const [toast, setToast] = useState(null)
  useEffect(() => { try { localStorage.setItem('kixloom-cart', JSON.stringify(items)) } catch {} }, [items])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2800); return () => clearTimeout(t) }, [toast])
  const add = (id, size, qty = 1) => {
    setItems((cur) => {
      const hit = cur.find((i) => i.id === id && i.size === size)
      return hit ? cur.map((i) => (i === hit ? { ...i, qty: Math.min(10, i.qty + qty) } : i)) : [...cur, { id, size, qty }]
    })
    setToast({ id, size, t: Date.now() })
  }
  const setQty = (id, size, qty) => setItems((c) => c.map((i) => (i.id === id && i.size === size ? { ...i, qty: Math.max(1, Math.min(10, qty)) } : i)))
  const remove = (id, size) => setItems((c) => c.filter((i) => !(i.id === id && i.size === size)))
  const clear = () => setItems([])
  const lines = useMemo(() => items.map((i) => ({ ...i, product: byId(i.id) })).filter((l) => l.product), [items])
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0)
  return <Ctx.Provider value={{ lines, count, subtotal, add, setQty, remove, clear, toast }}>{children}</Ctx.Provider>
}
