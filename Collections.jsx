import { Link, useParams } from 'react-router-dom'
import { Page, Reveal } from '../components/Motion'
import { collections } from '../data/products'
import Shop from './Shop'
import useTitle from '../hooks/useTitle'
export default function Collections({ notFound }) {
  const { slug } = useParams()
  useTitle(notFound ? 'Page not found' : 'Collections')
  const c = collections.find((x) => x.slug === slug)
  if (c) return <Shop preset={c.slug} heading={c.title} />
  return (
    <Page>
      <div className="wrap pt-16">
        <h1 className="h-display text-5xl md:text-7xl">{notFound ? 'Page not found' : 'Collections'}</h1>
        <p className="mt-4 opacity-70">{notFound ? 'Try one of our collections instead.' : 'Six ways into the KIXLOOM wardrobe.'}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.1}>
              <Link to={`/collections/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden">
                <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-[1400ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6"><h2 className="font-serif text-3xl">{c.title}</h2><p className="text-sm opacity-80">{c.blurb}</p></div>
              </Link>
            </Reveal>))}
        </div>
      </div>
    </Page>
  )
}
