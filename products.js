import p1 from '../assets/p1.webp'; import p1d from '../assets/p1-detail.webp'
import p2 from '../assets/p2.webp'; import p2d from '../assets/p2-detail.webp'
import p3 from '../assets/p3.webp'; import p3d from '../assets/p3-detail.webp'
import p4 from '../assets/p4.webp'; import p4d from '../assets/p4-detail.webp'
import p5 from '../assets/p5.webp'; import p5d from '../assets/p5-detail.webp'

export const PRICE_NOTE = '* Sample prices are placeholders. Edit them in src/data/products.js'
const spec = (p) => [['Colour', p.color], ['Style', p.style], ['Upper material', 'To be confirmed (edit before launch)'], ['Sole', 'To be confirmed'], ['Presentation', 'Box and dust bag as shown in photos']]

// price = PLACEHOLDER. isNew / bestseller = editable flags, not sales data.
export const products = [
  { id: 1, slug: 'signature-crocodile-embossed-brown-penny-loafers', name: 'Signature Crocodile Embossed Brown Penny Loafers', category: 'Premium Loafers', collections: ['loafers', 'signature'], color: 'Dark Brown', style: 'Crocodile embossed vamp with red inner lining', packaging: 'Alfred Magalito (as shown on box)', price: 4999, isNew: true, bestseller: true, imgs: [p1, p1d],
    description: 'A penny loafer with a crocodile-embossed vamp, a clean saddle strap and a vivid red interior that shows each time you step in.' },
  { id: 2, slug: 'classic-tan-crocodile-texture-lace-up-shoes', name: 'Classic Tan Crocodile Texture Lace-Up Shoes', category: 'Formal Lace-Up Shoes', collections: ['oxford', 'formal'], color: 'Tan Brown', style: 'Crocodile texture side panels with lace-up detailing', packaging: 'Vast Wragger (as shown on box)', price: 5499, isNew: false, bestseller: true, imgs: [p2, p2d],
    description: 'A tan lace-up with crocodile-textured side panels and fine perforated edging, shown with its gift box, dust bag and shoe horn.' },
  { id: 3, slug: 'premium-brown-embossed-buckle-loafers', name: 'Premium Brown Embossed Buckle Loafers', category: 'Luxury Loafers', collections: ['loafers', 'casual'], color: 'Dark Brown', style: 'Decorative buckle with embossed leather texture', packaging: '', price: 4799, isNew: true, bestseller: false, imgs: [p3, p3d],
    description: 'A burnished brown loafer with a metal buckle strap and a deep embossed texture across the upper.' },
  { id: 4, slug: 'black-crocodile-texture-formal-lace-up-shoes', name: 'Black Crocodile Texture Formal Lace-Up Shoes', category: 'Formal Shoes', collections: ['oxford', 'formal'], color: 'Black', style: 'All-over embossed texture with lace-up design', packaging: '', price: 5299, isNew: false, bestseller: true, imgs: [p4, p4d],
    description: 'A sleek black lace-up with an all-over crocodile-effect texture, made for evenings and formal occasions.' },
  { id: 5, slug: 'signature-dark-brown-embossed-emblem-loafers', name: 'Signature Dark Brown Embossed Emblem Loafers', category: 'Designer Loafers', collections: ['loafers', 'signature'], color: 'Dark Brown', style: 'Embossed texture with metallic emblem', packaging: '', price: 5199, isNew: true, bestseller: false, imgs: [p5, p5d],
    description: 'A dark brown embossed loafer finished with a metallic emblem on the strap.' },
].map((p) => ({ ...p, specs: spec(p) }))

export const collections = [
  { slug: 'loafers', title: 'Premium Loafers', blurb: 'Penny, buckle and emblem styles.', img: p1 },
  { slug: 'oxford', title: 'Oxford Shoes', blurb: 'Closed-lacing silhouettes for formal dressing.', img: p4 },
  { slug: 'derby', title: 'Derby Shoes', blurb: 'Open-lacing styles. Arriving soon.', img: p2 },
  { slug: 'formal', title: 'Formal Footwear', blurb: 'For the office, the ceremony, the evening.', img: p2 },
  { slug: 'casual', title: 'Casual Luxury', blurb: 'Dressed-down, never underdressed.', img: p3 },
  { slug: 'signature', title: 'Signature Collection', blurb: 'Our most distinctive pairs.', img: p5 },
]
export const byId = (id) => products.find((p) => p.id === id)
export const bySlug = (s) => products.find((p) => p.slug === s)
