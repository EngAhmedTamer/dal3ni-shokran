import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { newArrivals } from '../../data/products'
import { SectionHeading } from '../ui/SectionHeading'
import { ProductCard } from '../product/ProductCard'

export function NewArrivals() {
  const track = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('article')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 20) * 2, behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-ivory py-20 md:py-28" aria-labelledby="new-arrivals">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Just landed"
          arabic="وصل جديد"
          title={<span id="new-arrivals">New arrivals</span>}
          description="Fresh from our Zamalek atelier: pieces you won't see on everyone else this season."
          link={{ to: '/shop?sort=newest', label: 'Shop new in' }}
        />
        <div className="relative">
          <div
            ref={track}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
            tabIndex={0}
            aria-label="New arrivals carousel"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') scroll(1)
              if (e.key === 'ArrowLeft') scroll(-1)
            }}
          >
            {newArrivals.map((p) => (
              <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[calc(25%-15px)]">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                onClick={() => scroll(d as 1 | -1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cocoa/25 transition-all hover:border-cocoa-dark hover:bg-cocoa-dark hover:text-cream"
                aria-label={d < 0 ? 'Previous products' : 'Next products'}
              >
                {d < 0 ? <ChevronLeft className="h-5 w-5" strokeWidth={1.4} /> : <ChevronRight className="h-5 w-5" strokeWidth={1.4} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
