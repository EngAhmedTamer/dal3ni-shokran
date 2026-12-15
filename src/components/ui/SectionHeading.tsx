import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { cn } from '../../utils/format'

interface Props {
  eyebrow: string
  title: ReactNode
  arabic?: string
  description?: string
  link?: { to: string; label: string }
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
}

export function SectionHeading({ eyebrow, title, arabic, description, link, align = 'left', tone = 'light' }: Props) {
  const center = align === 'center'
  return (
    <Reveal
      className={cn(
        'mb-10 flex flex-col gap-6 md:mb-14',
        center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
      )}
    >
      <div className={cn('max-w-2xl', center && 'flex flex-col items-center')}>
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-champagne-deep/60" />
          {eyebrow}
          {arabic && <span className="font-arabic text-base normal-case tracking-normal">· {arabic}</span>}
        </p>
        <h2 className={cn('text-balance text-4xl leading-[1.05] md:text-[52px]', tone === 'dark' && 'text-cream')}>{title}</h2>
        {description && (
          <p className={cn('mt-4 max-w-xl text-[15px] leading-relaxed', tone === 'dark' ? 'text-cream/70' : 'text-cocoa-light')}>
            {description}
          </p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className={cn(
            'group inline-flex shrink-0 items-center gap-2 text-[12px] uppercase tracking-[0.2em]',
            tone === 'dark' ? 'text-champagne' : 'text-cocoa-dark',
          )}
        >
          <span className="link-underline">{link.label}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.4} />
        </Link>
      )}
    </Reveal>
  )
}
