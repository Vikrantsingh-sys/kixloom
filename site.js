import logo from '../assets/logo.webp'
export const SITE = {
  name: 'KIXLOOM', tagline: 'Step Into Style', logo,
  phone: '+91 96254 96634', wa: '919625496634', instagram: 'https://www.instagram.com/kixloom_official/', handle: '@kixloom_official',
  address: 'E-156, Unit 1&2, Kalkaji Gol-Chakkar, Delhi – 110019, India',
  mapSrc: 'https://maps.google.com/maps?q=Kalkaji+Gol+Chakkar+Delhi+110019&output=embed',
}
export const waLink = (text) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`
export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN')
export const SIZES = ['6', '7', '8', '9', '10', '11'] // UK sizes – edit freely
// PLACEHOLDER reviews – replace with real customer feedback before launch.
export const REVIEWS = [
  { q: 'Sample review text. Replace with a genuine customer testimonial.', n: 'Customer name, City' },
  { q: 'Sample review text. Replace with a genuine customer testimonial.', n: 'Customer name, City' },
  { q: 'Sample review text. Replace with a genuine customer testimonial.', n: 'Customer name, City' },
]
export const FAQS = [
  { g: 'Shipping', q: 'How long does delivery take?', a: 'Delivery timelines are confirmed on WhatsApp after your order. [Edit with your real shipping policy.]' },
  { g: 'Shipping', q: 'Do you offer Cash on Delivery?', a: 'Yes. Cash on Delivery is available at checkout. Online payment is not connected yet.' },
  { g: 'Returns', q: 'What is the return and exchange policy?', a: 'Please message us on WhatsApp. [Edit with your real returns and exchange policy.]' },
  { g: 'Orders', q: 'How can I track my order?', a: 'After dispatch, tracking details are shared over WhatsApp on the number used at checkout.' },
  { g: 'Care', q: 'How do I care for my shoes?', a: 'Keep them in the dust bag, hold their shape with a shoe tree or paper, wipe with a soft dry cloth, polish with a colour-matched cream and keep them away from water.' },
  { g: 'Sizing', q: 'Which size should I choose?', a: 'Use the size guide below. Between sizes, choose the larger and message us for advice.' },
]
export const SIZE_GUIDE = [['6','40','25.0'],['7','41','25.7'],['8','42','26.3'],['9','43','27.0'],['10','44','27.7'],['11','45','28.3']]
