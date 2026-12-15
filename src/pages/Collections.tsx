import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { collections, products } from '../data/products'
import { PageHeader } from '../components/ui/PageHeader'
import { SmartImage } from '../components/ui/SmartImage'
import { Reveal } from '../components/ui/Reveal'
import { ProductCard } from '../components/product/ProductCard'
import { cn } from '../utils/format'

export default function Collections() {
  return (
    <>
      <PageHeader
        title="Collections"
        arabic="الكولكشنز"
        description="Four stories, one feeling. Each edit is designed around a moment worth dressing up for."
        crumbs={[{ label: 'Collections' }]}
      />
      {collections.map((c, i) => {
        const items = products.filter((p) => p.collection === c.id).slice(0, 3)
        const dark = c.tone === 'dark'
        const flip = i % 2 === 1
        return (
          <section key={c.id} id={c.id} className={cn('scroll-mt-24', dark ? 'bg-cocoa-dark text-cream' : i % 2 ? 'bg-ivory' : 'bg-cream')} aria-labelledby={`${c.id}-title`}>
            <div className="container-luxe grid gap-10 py-20 md:py-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <Reveal className={cn('relative', flip && 'lg:order-last')}>
                <Link to={`/shop?collection=${c.id}`} className="group block overflow-hidden">
                  <SmartImage id={c.image} alt={c.name} width={1000} className="arch aspect-[4/5]" imgClassName="transition-transform duration-[1.6s] group-hover:scale-105" fallbackTone={dark ? 'dark' : 'light'} />
                </Link>
                <span className={cn('absolute -bottom-5 left-6 font-display text-[120px] italic leading-none md:text-[160px]', dark ? 'text-champagne/20' : 'text-champagne/40')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Reveal>
              <div className="flex flex-col justify-center">
                <Reveal>
                  <p className={cn('font-arabic text-3xl', dark ? 'text-champagne' : 'text-champagne-deep')} lang="ar">{c.arabic}</p>
                  <h2 id={`${c.id}-title`} className={cn('mt-2 text-5xl leading-none md:text-7xl', dark && 'text-cream')}>{c.name}</h2>
                  <p className={cn('mt-5 max-w-md text-[16px] leading-relaxed', dark ? 'text-cream/70' : 'text-cocoa-light')}>{c.description}</p>
                </Reveal>
                <div className={cn('mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3', dark && '[&_h3]:text-cream [&_h3_a:hover]:text-champagne [&_.text-cocoa-dark]:text-cream')}>
                  {items.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                <Link to={`/shop?collection=${c.id}`} className={cn('group mt-10 inline-flex items-center gap-2 self-start text-[12px] uppercase tracking-[0.2em]', dark ? 'text-champagne' : 'text-cocoa-dark')}>
                  <span className="link-underline">Shop the full edit</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                </Link>
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}
