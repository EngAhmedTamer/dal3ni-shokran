import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { categories } from '../../data/products'
import { PaymentBadges, socials } from '../ui/BrandIcons'

const columns = [
  {
    title: 'Shop',
    links: categories.map((c) => ({ label: c.name, to: `/shop?category=${c.id}` })),
  },
  {
    title: 'Maison',
    links: [
      { label: 'Our story', to: '/about' },
      { label: 'Collections', to: '/collections' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Client care',
    links: [
      { label: 'Shipping & delivery', to: '/contact' },
      { label: 'Returns & exchanges', to: '/contact' },
      { label: 'Jewelry care', to: '/about' },
      { label: 'Size guide', to: '/contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa-dark text-cream/80">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
      <div className="container-luxe relative pt-20">
        <div className="grid gap-12 border-b border-cream/10 pb-16 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-block">
              <p className="font-display text-4xl tracking-[0.16em] text-cream">
                DAL<span className="italic text-champagne">3</span>NI SHOKRAN
              </p>
              <p className="mt-1 font-arabic text-2xl text-champagne" lang="ar">دلعني شكراً</p>
            </Link>
            <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-champagne/80">Accessories · Style · Elegance</p>
            <p className="mt-6 max-w-sm font-display text-xl italic leading-snug text-cream/70">“Because you deserve a little extra.”</p>
            <ul className="mt-8 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" strokeWidth={1.4} />
                26 July St., Zamalek, Cairo, Egypt
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.4} />
                <a href="tel:+201000000000" className="hover:text-champagne">+20 100 000 0000</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.4} />
                <a href="mailto:hello@dal3nishokran.com" className="hover:text-champagne">hello@dal3nishokran.com</a>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="mb-5 font-sans text-[11px] font-normal uppercase tracking-[0.25em] text-champagne">{col.title}</h3>
                <ul className="space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="link-underline transition-colors hover:text-cream">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Dal3ni Shokran on ${name}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:text-champagne"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <PaymentBadges className="flex flex-wrap gap-2" />
        </div>
        <div className="flex flex-col gap-2 border-t border-cream/10 py-6 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Dal3ni Shokran. All rights reserved.</p>
          <p>Made with love in Cairo · Photography via Unsplash</p>
        </div>
      </div>
    </footer>
  )
}
