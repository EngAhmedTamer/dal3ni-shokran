import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useEscape, useLockBody } from '../../hooks/useLockBody'
import { products } from '../../data/products'
import { searchProducts } from '../../utils/search'
import { SmartImage } from '../ui/SmartImage'
import { CategoryIcon } from '../ui/CategoryIcon'
import { Price } from '../ui/Price'

const popular = ['Gold hoops', 'Pearl', 'Oud', 'Cat-eye', 'Leather bag', 'Bride']

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const close = () => setSearchOpen(false)
  useLockBody(searchOpen)
  useEscape(searchOpen, close)

  useEffect(() => {
    if (searchOpen) window.setTimeout(() => inputRef.current?.focus(), 50)
    else setQuery('')
  }, [searchOpen])

  const results = useMemo(() => (query.trim() ? searchProducts(products, query).slice(0, 6) : []), [query])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
    close()
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div className="fixed inset-0 z-[65]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-cocoa-dark/40 backdrop-blur-sm" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] overflow-y-auto bg-cream shadow-soft"
          >
            <div className="container-luxe py-8 md:py-12">
              <div className="mb-6 flex items-center justify-between">
                <p className="eyebrow">Search the boutique</p>
                <button onClick={close} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-ivory" aria-label="Close search">
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
              <form onSubmit={submit} className="flex items-center gap-4 border-b border-cocoa-dark pb-3">
                <Search className="h-6 w-6 shrink-0 text-champagne-deep" strokeWidth={1.2} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Hoops, oud, cat-eye, pearl…"
                  aria-label="Search products"
                  className="w-full bg-transparent font-display text-3xl text-cocoa-dark placeholder:text-cocoa-light/40 focus:outline-none md:text-5xl"
                />
              </form>

              {!query.trim() ? (
                <div className="mt-8">
                  <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-cocoa-light">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {popular.map((p) => (
                      <button key={p} onClick={() => setQuery(p)} className="border border-cocoa/20 px-4 py-2 text-sm transition-colors hover:border-cocoa-dark hover:bg-cocoa-dark hover:text-cream">
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="mt-10 font-display text-2xl text-cocoa-light">Nothing found for “{query}” — try “gold” or “pearl”.</p>
              ) : (
                <>
                  <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {results.map((p, i) => (
                      <motion.li key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                        <Link to={`/product/${p.id}`} onClick={close} className="group block">
                          <SmartImage id={p.images[0]} alt={p.name} width={400} className="aspect-[4/5]" imgClassName="group-hover:scale-105" fallbackIcon={<CategoryIcon id={p.category} />} />
                          <p className="mt-2 font-display text-lg leading-tight group-hover:text-champagne-deep">{p.name}</p>
                          <Price price={p.price} oldPrice={p.oldPrice} className="text-[13px]" />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <button onClick={submit} className="group mt-8 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em]">
                    <span className="link-underline">See all results</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
