import { useState } from 'react'
import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import type { Product } from '../../types'
import { useStore } from '../../context/StoreContext'
import { Rating } from '../ui/Rating'
import { Price } from '../ui/Price'
import { cn, discountPercent, formatPrice } from '../../utils/format'
import { FREE_SHIPPING_THRESHOLD } from '../../data/products'

interface Props {
  product: Product
  compact?: boolean
  onAdded?: () => void
  titleAs?: 'h1' | 'h2'
}

/** Name, price, options, quantity and actions — shared by Quick View and the product page. */
export function ProductPurchase({ product, compact, onAdded, titleAs: Title = 'h1' }: Props) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [color, setColor] = useState(product.colors[0].name)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const saved = isWishlisted(product.id)
  const off = discountPercent(product.price, product.oldPrice)
  const isSize = product.category === 'perfumes'

  const handleAdd = () => {
    addToCart(product, { color, quantity: qty })
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
    onAdded?.()
  }

  return (
    <div className="flex flex-col">
      <p className="eyebrow mb-3">{product.category}</p>
      <Title className={cn('leading-[1.05]', compact ? 'text-4xl' : 'text-4xl md:text-[56px]')}>{product.name}</Title>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Rating value={product.rating} />
        <span className="text-xs text-cocoa-light">{product.rating.toFixed(1)} · {product.reviews} reviews</span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Price price={product.price} oldPrice={product.oldPrice} className="text-xl" />
        {off > 0 && <span className="bg-[#9C3D2E]/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-[#9C3D2E]">Save {off}%</span>}
      </div>
      <p className="mt-5 text-[15px] leading-relaxed text-cocoa-light">{product.description}</p>

      {/* Options */}
      <fieldset className="mt-7">
        <legend className="mb-3 text-[11px] uppercase tracking-[0.2em] text-cocoa-dark">
          {isSize ? 'Size' : 'Finish'} — <span className="normal-case tracking-normal text-cocoa-light">{color}</span>
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {product.colors.map((c) =>
            isSize ? (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                aria-pressed={color === c.name}
                className={cn(
                  'h-11 min-w-[72px] border px-4 text-sm transition-colors',
                  color === c.name ? 'border-cocoa-dark bg-cocoa-dark text-cream' : 'border-cocoa/25 hover:border-cocoa-dark',
                )}
              >
                {c.name}
              </button>
            ) : (
              <button
                key={c.name}
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                aria-pressed={color === c.name}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-full border transition-all',
                  color === c.name ? 'border-cocoa-dark' : 'border-transparent hover:border-cocoa/30',
                )}
              >
                <span className="h-8 w-8 rounded-full ring-1 ring-cocoa/15" style={{ background: c.hex }} />
              </button>
            ),
          )}
        </div>
      </fieldset>

      {/* Quantity + actions */}
      <div className="mt-7 flex flex-wrap gap-3">
        <div className="flex h-12 items-center border border-cocoa/25" role="group" aria-label="Quantity">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-full w-11 items-center justify-center hover:text-champagne-deep" aria-label="Decrease quantity">
            <Minus className="h-4 w-4" strokeWidth={1.4} />
          </button>
          <span className="w-8 text-center tabular-nums" aria-live="polite">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(10, q + 1))} className="flex h-full w-11 items-center justify-center hover:text-champagne-deep" aria-label="Increase quantity">
            <Plus className="h-4 w-4" strokeWidth={1.4} />
          </button>
        </div>
        <button onClick={handleAdd} className="btn btn-dark flex-1 min-w-[180px]">
          {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />}
          {added ? 'Added' : compact ? 'Add to bag' : `Add to bag · ${formatPrice(product.price * qty)}`}
        </button>
        <button
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="flex h-12 w-12 items-center justify-center border border-cocoa/25 transition-colors hover:border-cocoa-dark"
        >
          <Heart className={cn('h-5 w-5 transition-all', saved && 'fill-[#9C3D2E] text-[#9C3D2E]')} strokeWidth={1.4} />
        </button>
      </div>

      <ul className="mt-7 grid gap-3 border-t border-sand pt-6 text-[13px] text-cocoa-light sm:grid-cols-2">
        <li className="flex items-center gap-2.5">
          <Truck className="h-4 w-4 text-champagne-deep" strokeWidth={1.4} />
          Free delivery over {formatPrice(FREE_SHIPPING_THRESHOLD)}
        </li>
        <li className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4 text-champagne-deep" strokeWidth={1.4} />
          14-day returns · authenticity card
        </li>
      </ul>
    </div>
  )
}
