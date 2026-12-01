// Product photos and the logo live in src/assets (e.g. p1.webp, p1-detail.webp, logo.webp).
// Any file found there is used automatically; missing ones fall back to a branded placeholder
// so the site still builds and renders until the real photos are added.
const files = import.meta.glob('../assets/*.{webp,jpg,jpeg,png,avif}', { eager: true, import: 'default' })

const find = (name) => {
  const hit = Object.keys(files).find((k) => k.replace(/^.*\//, '').replace(/\.[^.]+$/, '') === name)
  return hit ? files[hit] : null
}

const placeholder = (label) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1610"/><stop offset="1" stop-color="#080808"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g)"/><rect x="40" y="40" width="720" height="920" fill="none" stroke="#C9A45C" stroke-opacity=".35"/><text x="400" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="64" letter-spacing="10" fill="#C9A45C">KIXLOOM</text><text x="400" y="550" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" letter-spacing="6" fill="#E5C98B" fill-opacity=".7">${label}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const photo = (name, label = 'PHOTO COMING SOON') => find(name) ?? placeholder(label)
export const logo = find('logo') ?? '/favicon.png'
