import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { getCategory, getCollection, getProduct, products } from '../data/products'
import { photo } from '../data/images'
import { SmartImage } from '../components/ui/SmartImage'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { ProductPurchase } from '../components/product/ProductPurchase'
import { ProductCard } from '../components/product/ProductCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cn } from '../utils/format'
import NotFound from './NotFound'

function Accordion({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className="border-b border-sand">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-5 text-left text-[12px] uppercase tracking-[0.2em] text-cocoa-dark">
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-500', open && 'rotate-180')} strokeWidth={1.4} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="pb-6 text-[15px] leading-relaxed text-cocoa-light">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Main image with a cursor-following magnifier on desktop. */
function ZoomImage({ id, alt, category }: { id: string; alt: string; category: Parameters<typeof CategoryIcon>[0]['id'] }) {
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  return (
    <div
      className="relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-ivory"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
      }}
      onMouseLeave={() => setZoom(null)}
    >
      <SmartImage id={id} alt={alt} width={1200} priority className="h-full w-full" fallbackIcon={<CategoryIcon id={category} />} fallbackLabel={alt} />
      <div
        aria-hidden
        className={cn('pointer-events-none absolute inset-0 hidden bg-no-repeat transition-opacity duration-300 md:block', zoom ? 'opacity-100' : 'opacity-0')}
        style={{
          backgroundImage: `url(${photo(id, 2000)})`,
          backgroundSize: '220%',
          backgroundPosition: zoom ? `${zoom.x}% ${zoom.y}%` : 'center',
        }}
      />
    </div>
  )
}

export default function ProductDetails() {
  const { id = '' } = useParams()
  const product = getProduct(id)
  const [active, setActive] = useState(0)

  if (!product) return <NotFound />

  const category = getCategory(product.category)!
  const collection = product.collection ? getCollection(product.collection) : undefined
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const more = related.length < 4 ? products.filter((p) => p.category !== product.category && p.isBestSeller).slice(0, 4 - related.length) : []

  return (
    <div key={product.id}>
      <div className="container-luxe pt-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-cocoa-light">
          <Link to="/" className="hover:text-cocoa-dark">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/shop" className="hover:text-cocoa-dark">Shop</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/shop?category=${category.id}`} className="hover:text-cocoa-dark">{category.name}</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-cocoa-dark">{product.name}</span>
        </nav>
      </div>

      <section className="container-luxe grid gap-10 py-8 md:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Gallery */}
        <div className="grid gap-3 md:grid-cols-[84px_1fr]">
          <div className="order-last flex gap-3 md:order-none md:flex-col">
            {product.images.map((img, i) => (
              <button
                key={img + i}
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === active}
                className={cn('w-20 overflow-hidden border transition-all md:w-full', i === active ? 'border-cocoa-dark' : 'border-transparent opacity-60 hover:opacity-100')}
              >
                <SmartImage id={img} alt="" width={200} className="aspect-[4/5]" fallbackIcon={<CategoryIcon id={product.category} />} />
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <ZoomImage id={product.images[active]} alt={product.name} category={product.category} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductPurchase key={product.id} product={product} />
          <div className="mt-8">
            <Accordion title="Details & materials" defaultOpen>
              <p className="mb-3">{product.material}.</p>
              <ul className="list-inside list-disc space-y-1 marker:text-champagne-deep">
                {product.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </Accordion>
            <Accordion title="Care">
              Store in the soft pouch provided, away from humidity. Remove before swimming or applying perfume, and polish gently with the included cloth to keep that just-bought glow.
            </Accordion>
            <Accordion title="Delivery & returns">
              Next-day delivery in Cairo & Giza, 2–4 working days to the rest of Egypt. Free on orders over EGP 2,500. Changed your mind? Return or exchange unworn pieces within 14 days.
            </Accordion>
          </div>
          {collection && (
            <Link to="/collections" className="group mt-8 flex items-center gap-4 bg-ivory p-4 transition-colors hover:bg-sand/60">
              <SmartImage id={collection.image} alt="" width={200} className="h-16 w-16 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-deep">Part of the collection</p>
                <p className="font-display text-xl">{collection.name}</p>
              </div>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
            </Link>
          )}
        </div>
      </section>

      <section className="container-luxe border-t border-sand py-20">
        <SectionHeading eyebrow="Complete the look" arabic="كملي اللوك" title="You may also love" link={{ to: `/shop?category=${category.id}`, label: `All ${category.name.toLowerCase()}` }} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {[...related, ...more].map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
