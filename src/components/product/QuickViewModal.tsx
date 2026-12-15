import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useEscape, useLockBody } from '../../hooks/useLockBody'
import { SmartImage } from '../ui/SmartImage'
import { CategoryIcon } from '../ui/CategoryIcon'
import { ProductPurchase } from './ProductPurchase'
import { cn } from '../../utils/format'

export function QuickViewModal() {
  const { quickView: product, closeQuickView } = useStore()
  const [active, setActive] = useState(0)
  useLockBody(!!product)
  useEscape(!!product, closeQuickView)

  return (
    <AnimatePresence onExitComplete={() => setActive(0)}>
      {product && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-cocoa-dark/50 backdrop-blur-sm" onClick={closeQuickView} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-cream shadow-soft md:grid-cols-2"
          >
            <button
              onClick={closeQuickView}
              className="glass absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full"
              aria-label="Close quick view"
              autoFocus
            >
              <X className="h-5 w-5" strokeWidth={1.4} />
            </button>

            <div className="relative bg-ivory">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="aspect-[4/5] md:h-full md:aspect-auto md:min-h-[560px]"
                >
                  <SmartImage
                    id={product.images[active]}
                    alt={product.name}
                    width={900}
                    className="h-full w-full"
                    fallbackIcon={<CategoryIcon id={product.category} />}
                    fallbackLabel={product.name}
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-4 left-4 flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1}`}
                    className={cn('h-16 w-14 overflow-hidden border-2 transition-colors', i === active ? 'border-cream' : 'border-transparent opacity-70')}
                  >
                    <SmartImage id={img} alt="" width={140} className="h-full w-full" fallbackIcon={<CategoryIcon id={product.category} />} />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-10">
              <ProductPurchase key={product.id} product={product} compact titleAs="h2" />
              <Link
                to={`/product/${product.id}`}
                onClick={closeQuickView}
                className="group mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-cocoa-dark"
              >
                <span className="link-underline">View full details</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
