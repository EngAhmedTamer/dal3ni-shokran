import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

/** Typographic wordmark: DAL3NI SHOKRAN with the Arabic name in Ruqaa script. */
export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link to="/" aria-label="Dal3ni Shokran — home" className={cn('group inline-flex flex-col items-center leading-none', className)}>
      <span
        className={cn(
          'whitespace-nowrap font-display text-[17px] font-medium tracking-[0.14em] sm:text-[26px] sm:tracking-[0.22em]',
          tone === 'dark' ? 'text-cocoa-dark' : 'text-cream',
        )}
      >
        DAL<span className="italic text-champagne-deep">3</span>NI
        <span className="mx-1 inline-block h-1 w-1 sm:mx-1.5 sm:h-1.5 sm:w-1.5 -translate-y-1 rotate-45 bg-champagne align-middle" />
        SHOKRAN
      </span>
      <span
        className={cn('mt-1 font-arabic text-[13px] leading-none sm:text-[15px]', tone === 'dark' ? 'text-champagne-deep' : 'text-champagne')}
        lang="ar"
        dir="rtl"
      >
        دلعني شكراً
      </span>
    </Link>
  )
}
