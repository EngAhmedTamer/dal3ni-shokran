import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, LayoutGrid, Grid2x2, Search, SlidersHorizontal, X } from 'lucide-react'
import { categories, getCollection, products } from '../data/products'
import type { CategoryId, SortOption } from '../types'
import { searchProducts, sortProducts } from '../utils/search'
import { ProductCard } from '../components/product/ProductCard'
import { PageHeader } from '../components/ui/PageHeader'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { useEscape, useLockBody } from '../hooks/useLockBody'
import { cn, formatPrice } from '../utils/format'

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

const priceRanges = [
  { id: 'u2', label: `Under ${formatPrice(2000)}`, min: 0, max: 1999 },
  { id: '2-5', label: `${formatPrice(2000)} – ${formatPrice(5000)}`, min: 2000, max: 5000 },
  { id: '5-10', label: `${formatPrice(5000)} – ${formatPrice(10000)}`, min: 5001, max: 10000 },
  { id: 'o10', label: `Over ${formatPrice(10000)}`, min: 10001, max: Infinity },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [dense, setDense] = useState(false)
  useLockBody(filtersOpen)
  useEscape(filtersOpen, () => setFiltersOpen(false))

  const category = (params.get('category') as CategoryId | null) ?? null
  const query = params.get('q') ?? ''
  const sort = (params.get('sort') as SortOption) ?? 'featured'
  const price = params.get('price')
  const sale = params.get('sale') === '1'
  const collection = getCollection(params.get('collection') ?? '')

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const base = useMemo(() => (query ? searchProducts(products, query) : products), [query])

  const results = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price)
    const filtered = base.filter(
      (p) =>
        (!category || p.category === category) &&
        (!range || (p.price >= range.min && p.price <= range.max)) &&
        (!sale || !!p.oldPrice) &&
        (!collection || p.collection === collection.id),
    )
    return query && sort === 'featured' ? filtered : sortProducts(filtered, sort)
  }, [base, category, price, sale, sort, query, collection])

  const activeCategory = categories.find((c) => c.id === category)
  const activeCount = [category, price, sale ? '1' : null, query, collection?.id].filter(Boolean).length

  const Filters = (
    <div className="space-y-10">
      <div>
        <h3 className="mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.22em] text-cocoa-dark">Category</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => update('category', null)}
              className={cn('flex w-full items-center justify-between py-2 text-left text-[15px]', !category ? 'text-cocoa-dark' : 'text-cocoa-light hover:text-cocoa-dark')}
            >
              <span className={cn(!category && 'font-normal')}>All pieces</span>
              <span className="text-xs">{base.length}</span>
            </button>
          </li>
          {categories.map((c) => {
            const count = base.filter((p) => p.category === c.id).length
            const on = category === c.id
            return (
              <li key={c.id}>
                <button
                  onClick={() => update('category', on ? null : c.id)}
                  aria-pressed={on}
                  className={cn('group flex w-full items-center gap-3 py-2 text-left text-[15px] transition-colors', on ? 'text-cocoa-dark' : 'text-cocoa-light hover:text-cocoa-dark')}
                >
                  <CategoryIcon id={c.id} className={cn('h-4 w-4', on ? 'text-champagne-deep' : 'text-cocoa-light/60')} />
                  <span className={cn('flex-1', on && 'font-normal')}>{c.name}</span>
                  <span className="text-xs">{count}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div>
        <h3 className="mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.22em] text-cocoa-dark">Price</h3>
        <div className="flex flex-wrap gap-2">
          {priceRanges.map((r) => (
            <button
              key={r.id}
              onClick={() => update('price', price === r.id ? null : r.id)}
              aria-pressed={price === r.id}
              className={cn(
                'border px-3 py-2 text-[13px] transition-colors',
                price === r.id ? 'border-cocoa-dark bg-cocoa-dark text-cream' : 'border-cocoa/20 hover:border-cocoa-dark',
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.22em] text-cocoa-dark">Offers</h3>
        <label className="flex cursor-pointer items-center justify-between gap-3 text-[15px] text-cocoa">
          Private sale only
          <span className="relative">
            <input type="checkbox" className="peer sr-only" checked={sale} onChange={(e) => update('sale', e.target.checked ? '1' : null)} />
            <span className="block h-6 w-11 rounded-full bg-sand transition-colors peer-checked:bg-cocoa-dark peer-focus-visible:ring-2 peer-focus-visible:ring-champagne-deep" />
            <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-cream shadow transition-transform peer-checked:translate-x-5" />
          </span>
        </label>
      </div>
      {activeCount > 0 && (
        <button onClick={() => setParams({}, { replace: true })} className="link-underline text-[12px] uppercase tracking-[0.2em] text-champagne-deep">
          Clear all filters
        </button>
      )}
    </div>
  )

  return (
    <>
      <PageHeader
        title={collection ? collection.name : activeCategory ? activeCategory.name : query ? `“${query}”` : 'The Boutique'}
        arabic={collection ? collection.arabic : activeCategory ? activeCategory.arabic : 'المحل'}
        description={
          collection
            ? collection.description
            : activeCategory
            ? `${activeCategory.tagline}. Every piece hand-checked in our Cairo atelier before it reaches you.`
            : 'Jewelry, timepieces, leather, eyewear and fragrance — everything you need for a little extra.'
        }
        crumbs={[{ label: 'Shop', to: activeCategory || query ? '/shop' : undefined }, ...(activeCategory ? [{ label: activeCategory.name }] : [])]}
      />

      <div className="container-luxe py-10 md:py-14">
        {/* Category chips */}
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {[{ id: null, name: 'All' }, ...categories].map((c) => (
            <button
              key={c.id ?? 'all'}
              onClick={() => update('category', c.id)}
              className={cn(
                'shrink-0 rounded-full border px-5 py-2.5 text-[13px] transition-all duration-300',
                category === c.id ? 'border-cocoa-dark bg-cocoa-dark text-cream' : 'border-cocoa/20 hover:border-cocoa-dark',
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="mb-8 flex flex-wrap items-center gap-3 border-y border-sand py-4">
          <button onClick={() => setFiltersOpen(true)} className="flex h-11 items-center gap-2 border border-cocoa/20 px-4 text-[12px] uppercase tracking-[0.18em] lg:hidden">
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.4} /> Filters {activeCount > 0 && `(${activeCount})`}
          </button>
          <div className="relative order-last w-full sm:order-none sm:w-64">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-light" strokeWidth={1.4} />
            <input
              value={query}
              onChange={(e) => update('q', e.target.value || null)}
              placeholder="Search the boutique"
              aria-label="Search products"
              className="field h-11 pl-7"
            />
            {query && (
              <button onClick={() => update('q', null)} className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center" aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="text-sm text-cocoa-light" aria-live="polite">
            {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </p>
          <div className="ml-auto flex items-center gap-2">
            <label className="relative flex items-center">
              <span className="sr-only">Sort by</span>
              <select
                value={sort}
                onChange={(e) => update('sort', e.target.value === 'featured' ? null : e.target.value)}
                className="h-11 appearance-none border border-cocoa/20 bg-transparent pl-4 pr-10 text-[13px] focus:border-cocoa-dark focus:outline-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4" strokeWidth={1.4} />
            </label>
            <div className="hidden border border-cocoa/20 md:flex">
              {[false, true].map((d) => (
                <button
                  key={String(d)}
                  onClick={() => setDense(d)}
                  aria-pressed={dense === d}
                  aria-label={d ? 'Show 4 per row' : 'Show 3 per row'}
                  className={cn('flex h-[42px] w-11 items-center justify-center transition-colors', dense === d ? 'bg-cocoa-dark text-cream' : 'hover:bg-ivory')}
                >
                  {d ? <LayoutGrid className="h-4 w-4" strokeWidth={1.4} /> : <Grid2x2 className="h-4 w-4" strokeWidth={1.4} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-28">{Filters}</div>
          </aside>

          <div>
            {results.length === 0 ? (
              <div className="flex flex-col items-center py-24 text-center">
                <p className="font-arabic text-3xl text-champagne-deep" lang="ar">ولا حاجة</p>
                <h2 className="mt-2 text-4xl">Nothing matches — yet</h2>
                <p className="mt-3 max-w-sm text-cocoa-light">Try a different search, or clear your filters to see the whole boutique.</p>
                <button onClick={() => setParams({}, { replace: true })} className="btn btn-dark mt-8">Clear filters</button>
              </div>
            ) : (
              <motion.ul
                layout
                className={cn('grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6', dense ? 'md:grid-cols-3 xl:grid-cols-4' : 'md:grid-cols-3')}
              >
                <AnimatePresence mode="popLayout">
                  {results.map((p, i) => (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03 }}
                    >
                      <ProductCard product={p} priority={i < 3} />
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div className="absolute inset-0 bg-cocoa-dark/50" onClick={() => setFiltersOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-2xl bg-cream"
            >
              <div className="flex items-center justify-between border-b border-sand px-6 py-4">
                <h2 className="text-3xl">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Close filters" autoFocus>
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6">{Filters}</div>
              <div className="border-t border-sand p-4">
                <button onClick={() => setFiltersOpen(false)} className="btn btn-dark w-full">Show {results.length} pieces</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
