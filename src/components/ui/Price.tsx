import { cn, formatPrice } from '../../utils/format'

export function Price({ price, oldPrice, className }: { price: number; oldPrice?: number; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2.5', className)}>
      <span className={cn('font-normal', oldPrice ? 'text-[#9C3D2E]' : 'text-cocoa-dark')}>{formatPrice(price)}</span>
      {oldPrice && (
        <span className="text-[0.85em] text-cocoa-light/60 line-through">
          <span className="sr-only">Was </span>
          {formatPrice(oldPrice)}
        </span>
      )}
    </div>
  )
}
