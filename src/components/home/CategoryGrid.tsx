import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories, products } from '../../data/products'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'
import { Reveal } from '../ui/Reveal'
import { CategoryIcon } from '../ui/CategoryIcon'
import { cn } from '../../utils/format'

// Bento layout: two tall tiles bracket four standard tiles on desktop.
const layout = ['lg:row-span-2', '', '', 'lg:row-span-2', '', '']

export function CategoryGrid() {
  return (
    <section id="categories" className="container-luxe scroll-mt-24 py-20 md:py-28">
      <SectionHeading
        eyebrow="Shop by category"
        arabic="اختاري دلعك"
        title={<>Every little <em className="text-champagne-deep">extra</em>, curated</>}
        link={{ to: '/shop', label: 'View all' }}
      />
      <div className="grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] md:gap-5 lg:auto-rows-[250px] lg:grid-cols-4">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length
          return (
            <Reveal key={c.id} delay={i * 0.06} className={cn('h-full', layout[i])}>
              <Link to={`/shop?category=${c.id}`} className="group relative block h-full overflow-hidden">
                <SmartImage
                  id={c.image}
                  alt={c.name}
                  width={800}
                  className="absolute inset-0"
                  imgClassName="transition-transform duration-[1.4s] group-hover:scale-110"
                  fallbackIcon={<CategoryIcon id={c.id} />}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-dark/75 via-cocoa-dark/10 to-transparent transition-opacity duration-700 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-cream md:p-6">
                  <div>
                    <p className="font-arabic text-lg leading-none text-champagne-light" lang="ar">{c.arabic}</p>
                    <h3 className="mt-1 font-display text-[28px] leading-none text-cream md:text-4xl">{c.name}</h3>
                    <p className="mt-2 hidden max-h-0 overflow-hidden text-[13px] text-cream/75 transition-all duration-500 group-hover:max-h-10 sm:block">
                      {c.tagline} · {count} pieces
                    </p>
                  </div>
                  <span className="glass-dark flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45 group-hover:bg-champagne group-hover:text-cocoa-dark">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} />
                  </span>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
