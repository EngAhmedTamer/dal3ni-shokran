import { Star } from 'lucide-react'

export function Rating({ value, reviews, size = 13 }: { value: number; reviews?: number; size?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${value} out of 5${reviews ? `, ${reviews} reviews` : ''}`}>
      <div className="flex">
        {Array.from({ length: 5 }, (_, i) => {
          const fill = Math.max(0, Math.min(1, value - i))
          return (
            <span key={i} className="relative" style={{ width: size, height: size }}>
              <Star className="absolute inset-0 text-champagne-light" style={{ width: size, height: size }} strokeWidth={1.2} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="fill-champagne-deep text-champagne-deep" style={{ width: size, height: size }} strokeWidth={1.2} />
              </span>
            </span>
          )
        })}
      </div>
      {reviews !== undefined && <span className="text-xs text-cocoa-light/80">({reviews})</span>}
    </div>
  )
}
