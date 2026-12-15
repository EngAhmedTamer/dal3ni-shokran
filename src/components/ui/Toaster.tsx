import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Info, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { SmartImage } from './SmartImage'

const icons = { success: Check, info: Info, wishlist: Heart }

export function Toaster() {
  const { toasts, dismissToast } = useStore()
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:items-end"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const Icon = icons[t.tone]
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="glass-dark pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-sm bg-cocoa-dark/90 p-3 pr-2 text-cream shadow-soft"
            >
              {t.image ? (
                <SmartImage id={t.image} alt="" width={120} className="h-12 w-12 shrink-0" />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne/15 text-champagne">
                  <Icon className="h-4 w-4" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-champagne">
                  {t.image && <Icon className={t.tone === 'wishlist' ? 'h-3 w-3 fill-champagne' : 'h-3 w-3'} />}
                  {t.title}
                </p>
                {t.message && <p className="truncate font-display text-lg leading-tight">{t.message}</p>}
              </div>
              <button
                onClick={() => dismissToast(t.id)}
                className="flex h-9 w-9 shrink-0 items-center justify-center text-cream/60 hover:text-cream"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
