import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '../../types'
import { useStore } from '../../context/StoreContext'
import { SmartImage } from '../ui/SmartImage'
import { Rating } from '../ui/Rating'
import { Price } from '../ui/Price'
import { CategoryIcon } from '../ui/CategoryIcon'
import { cn, discountPercent } from '../../utils/format'

interface Props {
  product: Product
  priority?: boolean
  variant?: 'default' | 'feature'
}

export function ProductCard({ product, priority, variant = 'default' }: Props) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore()
  const saved = isWishlisted(product.id)
  const off = discountPercent(product.price, product.oldPrice)
  const fallbackIcon = <CategoryIcon id={product.category} />

  return (
    <article className="group relative flex flex-col">
      <div className={cn('relative overflow-hidden bg-ivory', variant === 'feature' ? 'aspect-[3/4]' : 'aspect-[4/5]')}>
        <Link to={`/product/${product.id}`} aria-label={product.name} className="absolute inset-0 block">
          <SmartImage
            id={product.images[0]}
            alt={product.name}
            width={700}
            priority={priority}
            className="absolute inset-0"
            imgClassName="group-hover:scale-[1.06]"
            fallbackIcon={fallbackIcon}
            fallbackLabel={product.name}
          />
          {/* Second image cross-fades in on hover */}
          <SmartImage
            id={product.images[1]}
            alt=""
            width={700}
            className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-luxe group-hover:opacity-100 [@media(hover:none)]:hidden"
            imgClassName="scale-[1.06] group-hover:scale-100"
            fallbackIcon={fallbackIcon}
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {off > 0 && (
            <span className="bg-cocoa-dark px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cream">−{off}%</span>
          )}
          {product.isNew && (
            <span className="bg-cream/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cocoa-dark backdrop-blur">New</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="glass absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-cocoa-dark transition-transform duration-300 hover:scale-110 active:scale-95"
        >
          <Heart
            className={cn('h-[18px] w-[18px] transition-all duration-300', saved && 'scale-110 fill-[#9C3D2E] text-[#9C3D2E]')}
            strokeWidth={1.4}
          />
        </button>

        {/* Hover actions (always visible on touch screens) */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-0 gap-2 opacity-100 transition-all duration-500 ease-luxe md:translate-y-4 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <button
            onClick={() => addToCart(product)}
            className="btn btn-dark min-h-[44px] flex-1 px-3 text-[11px]"
            aria-label={`Add ${product.name} to bag`}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
            <span className="hidden sm:inline">Add to bag</span>
          </button>
          <button
            onClick={() => openQuickView(product)}
            className="glass flex h-11 w-11 shrink-0 items-center justify-center text-cocoa-dark transition-colors hover:bg-cream"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-[18px] w-[18px]" strokeWidth={1.4} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="mb-1 flex items-center justify-between gap-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-deep">{product.category}</p>
          <Rating value={product.rating} reviews={product.reviews} size={11} />
        </div>
        <h3 className="font-display text-[22px] leading-tight">
          <Link to={`/product/${product.id}`} className="hover:text-champagne-deep">
            {product.name}
          </Link>
        </h3>
        <Price price={product.price} oldPrice={product.oldPrice} className="mt-1.5 text-[14px]" />
        {product.colors.length > 1 && (
          <div className="mt-2.5 flex gap-1.5" aria-label={`${product.colors.length} options`}>
            {product.colors.map((c) => (
              <span key={c.name} title={c.name} className="h-3 w-3 rounded-full ring-1 ring-cocoa/15" style={{ background: c.hex }} />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
