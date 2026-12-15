import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Eye, ShoppingBag } from 'lucide-react'
import { bestSellers } from '../../data/products'
import { useStore } from '../../context/StoreContext'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'
import { Rating } from '../ui/Rating'
import { Price } from '../ui/Price'
import { CategoryIcon } from '../ui/CategoryIcon'
import { cn } from '../../utils/format'

/** Dark editorial showcase: a list of best sellers drives one large spotlight image. */
export function BestSellers() {
  const [active, setActive] = useState(0)
  const { addToCart, openQuickView } = useStore()
  const list = bestSellers.slice(0, 6)
  const p = list[active]

  return (
    <section className="relative overflow-hidden bg-cocoa-dark py-20 text-cream md:py-28" aria-labelledby="best-sellers">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-champagne/10 blur-3xl" />
      <div className="container-luxe relative">
        <SectionHeading
          tone="dark"
          eyebrow="Most loved"
          arabic="الأكثر طلباً"
          title={<span id="best-sellers">The best sellers</span>}
          description="The pieces our clients come back for, again and again."
          link={{ to: '/shop?sort=popular', label: 'Shop best sellers' }}
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Spotlight */}
          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-[620px]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={p.id}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <SmartImage id={p.images[0]} alt={p.name} width={1100} className="h-full w-full" fallbackIcon={<CategoryIcon id={p.category} />} fallbackLabel={p.name} />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cocoa-dark/80 to-transparent p-6 pt-24 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45 }}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">No. {String(active + 1).padStart(2, '0')} · {p.category}</p>
                  <h3 className="mt-1 font-display text-4xl text-cream md:text-5xl">{p.name}</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button onClick={() => addToCart(p)} className="btn btn-gold min-h-[44px] px-6">
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.4} /> Add to bag
                    </button>
                    <button onClick={() => openQuickView(p)} className="btn btn-light min-h-[44px] px-6">
                      <Eye className="h-4 w-4" strokeWidth={1.4} /> Quick view
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Ranked list */}
          <ol className="flex flex-col divide-y divide-cream/10 border-y border-cream/10">
            {list.map((item, i) => (
              <li key={item.id}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className="group flex w-full items-center gap-4 py-4 text-left md:gap-6 md:py-5"
                >
                  <span className={cn('w-8 font-display text-2xl italic transition-colors', i === active ? 'text-champagne' : 'text-cream/30')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <SmartImage id={item.images[0]} alt="" width={160} className="h-16 w-14 shrink-0 md:h-20 md:w-16" fallbackIcon={<CategoryIcon id={item.category} />} />
                  <span className="min-w-0 flex-1">
                    <span className={cn('block truncate font-display text-xl transition-colors md:text-2xl', i === active ? 'text-cream' : 'text-cream/70 group-hover:text-cream')}>
                      {item.name}
                    </span>
                    <span className="mt-1 flex items-center gap-3 [&_*]:!text-cream/60">
                      <Rating value={item.rating} size={11} />
                      <span className="text-xs">{item.reviews} reviews</span>
                    </span>
                  </span>
                  <Price price={item.price} oldPrice={item.oldPrice} className="hidden shrink-0 text-sm sm:flex [&>span:first-child]:text-cream" />
                  <ArrowRight className={cn('h-4 w-4 shrink-0 transition-all duration-500', i === active ? 'translate-x-0 text-champagne opacity-100' : '-translate-x-2 opacity-0')} />
                </button>
              </li>
            ))}
            <li className="pt-6">
              <Link to={`/product/${p.id}`} className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-champagne">
                <span className="link-underline">Discover {p.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
              </Link>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
