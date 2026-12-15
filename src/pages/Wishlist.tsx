import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getProduct, bestSellers } from '../data/products'
import { PageHeader } from '../components/ui/PageHeader'
import { ProductCard } from '../components/product/ProductCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { formatPrice } from '../utils/format'
import type { Product } from '../types'

export default function Wishlist() {
  const { wishlist, addToCart, notify, openCart } = useStore()
  const items = wishlist.map(getProduct).filter(Boolean) as Product[]
  const total = items.reduce((s, p) => s + p.price, 0)

  const addAll = () => {
    items.forEach((p) => addToCart(p, { silent: true }))
    notify({ tone: 'success', title: 'Added to your bag', message: `${items.length} wishlist pieces` })
    openCart()
  }

  return (
    <>
      <PageHeader title="Wishlist" arabic="أمنياتي" description="Your saved pieces, kept safe until you're ready to treat yourself." crumbs={[{ label: 'Wishlist' }]} />
      <div className="container-luxe py-12 md:py-16">
        {items.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ivory text-champagne-deep">
              <Heart className="h-8 w-8" strokeWidth={1.1} />
            </span>
            <h2 className="mt-6 text-4xl">Nothing saved yet</h2>
            <p className="mt-3 max-w-sm text-cocoa-light">Tap the heart on any piece you love and it will wait for you here.</p>
            <Link to="/shop" className="btn btn-dark mt-8">Start browsing</Link>
          </div>
        ) : (
          <>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-sand py-4">
              <p className="text-sm text-cocoa-light">
                {items.length} saved {items.length === 1 ? 'piece' : 'pieces'} · <span className="text-cocoa-dark">{formatPrice(total)}</span>
              </p>
              <button onClick={addAll} className="btn btn-dark">
                <ShoppingBag className="h-4 w-4" strokeWidth={1.4} /> Add all to bag
              </button>
            </div>
            <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {items.map((p) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }}>
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </>
        )}
      </div>
      <section className="container-luxe border-t border-sand py-20">
        <SectionHeading eyebrow="You might also love" title="Our most-loved pieces" link={{ to: '/shop?sort=popular', label: 'Shop all' }} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {bestSellers.filter((p) => !wishlist.includes(p.id)).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}
