import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { IMG } from '../../data/images'
import { getProduct } from '../../data/products'
import { SmartImage } from '../ui/SmartImage'
import { Price } from '../ui/Price'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 140])
  const featured = getProduct('nour-twisted-hoops')!

  return (
    <section className="relative isolate h-[calc(100svh-120px)] min-h-[560px] overflow-hidden bg-cocoa-dark md:max-h-[860px]">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <motion.div
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="h-full w-full"
        >
          <SmartImage
            id={IMG.trayOfGold}
            alt="Gold chains, charms and pendants arranged on a silver tray"
            width={2000}
            priority
            fallbackTone="dark"
            className="h-full w-full bg-cocoa-dark"
            imgClassName="object-center"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cocoa-dark/85 via-cocoa-dark/45 to-cocoa-dark/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cocoa-dark/60 via-transparent to-transparent" />

      <div className="container-luxe flex h-full flex-col justify-center pb-16 pt-10">
        <div className="max-w-2xl text-cream">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="mb-5 flex items-center gap-4 text-[11px] uppercase tracking-luxe text-champagne"
          >
            <span className="h-px w-10 bg-champagne" />
            The Golden Hour · Winter 2026
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
            className="font-arabic text-3xl text-champagne-light md:text-4xl"
            lang="ar"
          >
            دلعني شكراً
          </motion.p>
          <h1 className="mt-2 font-display text-[clamp(48px,8vw,104px)] font-normal leading-[0.95] text-cream">
            {['Because you', 'deserve a'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.55 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.em
                className="block text-champagne"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.79, ease }}
              >
                little extra.
              </motion.em>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
            className="mt-6 max-w-md text-[16px] leading-relaxed text-cream/80"
          >
            Hand-finished jewelry, timepieces and leather — designed in Cairo for women who never apologise for a little sparkle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link to="/shop" className="btn btn-gold">
              Shop now <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
            </Link>
            <Link to="/collections" className="btn btn-light">Explore collections</Link>
          </motion.div>
        </div>
      </div>

      {/* Floating "shop the look" card */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.4, ease }}
        className="absolute bottom-8 right-8 hidden lg:block"
      >
        <Link to={`/product/${featured.id}`} className="glass-dark group flex w-80 items-center gap-4 p-3 pr-5 text-cream transition-colors hover:bg-cocoa-dark/60">
          <SmartImage id={featured.images[0]} alt={featured.name} width={200} className="h-20 w-16 shrink-0" imgClassName="group-hover:scale-110" />
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">Shop the look</p>
            <p className="truncate font-display text-xl">{featured.name}</p>
            <Price price={featured.price} className="text-[13px] [&_span]:text-cream/80" />
          </div>
          <ArrowRight className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
        </Link>
      </motion.div>

      <motion.a
        href="#categories"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-cream/70 md:flex"
        aria-label="Scroll to categories"
      >
        Discover
        <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.2} />
      </motion.a>
    </section>
  )
}
