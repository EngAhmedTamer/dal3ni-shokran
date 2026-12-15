import { Sparkles } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from '../../data/products'
import { formatPrice } from '../../utils/format'

const messages = [
  `Complimentary delivery across Egypt on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)}`,
  'The Golden Hour edit is here — up to 20% off selected pieces',
  'Free signature gift wrapping on every order this season',
  'دلعني شكراً · Because you deserve a little extra',
  'Cash on delivery available in Cairo, Giza & Alexandria',
]

export function AnnouncementBar() {
  const row = [...messages, ...messages]
  return (
    <div className="relative z-50 overflow-hidden bg-cocoa-dark text-cream" role="region" aria-label="Announcements">
      <div className="flex w-max animate-marquee items-center py-2.5 hover:[animation-play-state:paused]">
        {row.map((m, i) => (
          <span key={i} className="flex items-center gap-6 px-6 text-[11px] uppercase tracking-[0.2em]" aria-hidden={i >= messages.length}>
            {m}
            <Sparkles className="h-3 w-3 text-champagne" strokeWidth={1.4} />
          </span>
        ))}
      </div>
    </div>
  )
}
