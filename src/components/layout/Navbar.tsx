import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useEscape, useLockBody } from '../../hooks/useLockBody'
import { categories } from '../../data/products'
import { IMG } from '../../data/images'
import { Logo } from '../ui/Logo'
import { SmartImage } from '../ui/SmartImage'
import { socials } from '../ui/BrandIcons'
import { cn } from '../../utils/format'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop', mega: true },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Badge({ count, pulse }: { count: number; pulse?: number }) {
  if (!count) return null
  return (
    <motion.span
      key={pulse}
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-champagne-deep px-1 text-[10px] font-medium text-cream"
    >
      {count}
    </motion.span>
  )
}

export function Navbar() {
  const { cartCount, wishlist, openCart, setSearchOpen, bump } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const location = useLocation()
  useLockBody(mobileOpen)
  useEscape(mobileOpen, () => setMobileOpen(false))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [location.pathname, location.search])

  const iconBtn = 'relative flex h-11 w-11 items-center justify-center rounded-full text-cocoa-dark transition-colors hover:bg-ivory'

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b transition-all duration-500',
          scrolled ? 'border-sand/80 bg-cream/80 shadow-[0_8px_30px_-20px_rgba(62,39,27,0.35)] backdrop-blur-xl' : 'border-transparent bg-cream',
        )}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className={cn('container-luxe grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-500', scrolled ? 'h-[68px]' : 'h-[84px]')}>
          {/* Left: menu / links */}
          <div className="flex items-center">
            <button className={cn(iconBtn, '-ml-2 lg:hidden')} onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen}>
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onMouseEnter={() => setMegaOpen(!!l.mega)}
                  onFocus={() => setMegaOpen(!!l.mega)}
                  className={({ isActive }) =>
                    cn('link-underline py-2 text-[12px] uppercase tracking-[0.2em] text-cocoa-dark', isActive && 'active')
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Logo className={cn('transition-transform duration-500', scrolled && 'scale-[0.92]')} />

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <button className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search className="h-5 w-5" strokeWidth={1.4} />
            </button>
            <Link to="/wishlist" className={cn(iconBtn, 'hidden sm:flex')} aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart className="h-5 w-5" strokeWidth={1.4} />
              <Badge count={wishlist.length} pulse={wishlist.length} />
            </Link>
            <motion.button
              key={bump}
              animate={bump ? { rotate: [0, -12, 10, -6, 0] } : undefined}
              transition={{ duration: 0.6 }}
              className={iconBtn}
              onClick={openCart}
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.4} />
              <Badge count={cartCount} pulse={bump} />
            </motion.button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 top-full hidden border-b border-sand bg-cream/95 shadow-soft backdrop-blur-xl lg:block"
            >
              <div className="container-luxe grid grid-cols-[1fr_1fr_1.1fr] gap-10 py-10">
                <div>
                  <p className="eyebrow mb-5">Shop by category</p>
                  <ul className="space-y-3">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Link to={`/shop?category=${c.id}`} className="group flex items-baseline gap-3 font-display text-2xl text-cocoa-dark hover:text-champagne-deep">
                          {c.name}
                          <span className="font-arabic text-base text-champagne-deep opacity-0 transition-opacity group-hover:opacity-100" lang="ar">{c.arabic}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-5">Discover</p>
                  <ul className="space-y-3 text-[15px] text-cocoa">
                    <li><Link to="/shop?sort=newest" className="hover:text-champagne-deep">New arrivals</Link></li>
                    <li><Link to="/shop?sort=popular" className="hover:text-champagne-deep">Best sellers</Link></li>
                    <li><Link to="/shop?sale=1" className="hover:text-champagne-deep">The private sale</Link></li>
                    <li><Link to="/collections" className="hover:text-champagne-deep">The Bride Edit</Link></li>
                    <li><Link to="/shop" className="hover:text-champagne-deep">Gifts under EGP 2,000</Link></li>
                  </ul>
                </div>
                <Link to="/collections" className="group relative block overflow-hidden">
                  <SmartImage id={IMG.portraitBun} alt="The Golden Hour edit" width={700} className="aspect-[16/10]" imgClassName="group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-dark/70 to-transparent" />
                  <div className="absolute bottom-5 left-5 text-cream">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">New season</p>
                    <p className="font-display text-3xl">The Golden Hour</p>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div className="absolute inset-0 bg-cocoa-dark/50" onClick={() => setMobileOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.nav
              aria-label="Mobile"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-cream"
            >
              <div className="flex items-center justify-between border-b border-sand px-5 py-4">
                <Logo />
                <button onClick={() => setMobileOpen(false)} className={iconBtn} aria-label="Close menu" autoFocus>
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto px-5 py-4">
                {links.map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) =>
                        cn('flex items-center justify-between border-b border-sand/70 py-4 font-display text-3xl', isActive ? 'text-champagne-deep' : 'text-cocoa-dark')
                      }
                    >
                      {l.label}
                      <ArrowRight className="h-4 w-4 text-champagne-deep" strokeWidth={1.4} />
                    </NavLink>
                  </motion.li>
                ))}
                <li className="pt-6">
                  <p className="eyebrow mb-3">Categories</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <Link key={c.id} to={`/shop?category=${c.id}`} className="border border-cocoa/20 px-4 py-2.5 text-sm">
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </li>
                <li className="pt-6">
                  <Link to="/wishlist" className="flex items-center gap-3 text-sm">
                    <Heart className="h-4 w-4" strokeWidth={1.4} /> Wishlist ({wishlist.length})
                  </Link>
                </li>
              </ul>
              <div className="flex gap-2 border-t border-sand px-5 py-4">
                {socials.map(({ name, href, Icon }) => (
                  <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className={iconBtn}>
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
