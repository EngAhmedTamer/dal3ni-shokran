import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Reveal } from './Reveal'

interface Props {
  title: string
  arabic?: string
  description?: string
  crumbs?: { label: string; to?: string }[]
}

export function PageHeader({ title, arabic, description, crumbs = [] }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-sand bg-ivory">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-champagne-light/50 blur-3xl" />
      <div className="container-luxe relative py-14 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-cocoa-light">
          <Link to="/" className="hover:text-cocoa-dark">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" />
              {c.to ? <Link to={c.to} className="hover:text-cocoa-dark">{c.label}</Link> : <span className="text-cocoa-dark">{c.label}</span>}
            </span>
          ))}
        </nav>
        <Reveal>
          {arabic && <p className="mb-2 font-arabic text-2xl text-champagne-deep" lang="ar">{arabic}</p>}
          <h1 className="text-5xl leading-none md:text-7xl">{title}</h1>
          {description && <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-cocoa-light">{description}</p>}
        </Reveal>
      </div>
    </header>
  )
}
