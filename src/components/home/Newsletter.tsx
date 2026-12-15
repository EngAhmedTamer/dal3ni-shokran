import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { IMG } from '../../data/images'
import { SmartImage } from '../ui/SmartImage'
import { Reveal } from '../ui/Reveal'
import { useStore } from '../../context/StoreContext'

export function Newsletter() {
  const { notify } = useStore()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
    notify({ tone: 'success', title: 'Welcome to the circle', message: 'Your 10% code: DAL3NI10' })
  }

  return (
    <section className="bg-ivory" aria-labelledby="newsletter-title">
      <div className="container-luxe grid items-center gap-10 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-28">
        <Reveal className="relative mx-auto w-full max-w-sm md:max-w-none">
          <SmartImage id={IMG.goldFlowers} alt="Gold flower-shaped clips and pearls on linen" width={800} className="arch aspect-[4/5]" />
          <div className="glass absolute -bottom-6 -right-2 rounded-sm px-6 py-4 shadow-card sm:-right-6">
            <p className="font-display text-4xl text-cocoa-dark">10%</p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">off your first order</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-3 font-arabic text-2xl text-champagne-deep" lang="ar">خليكي أول من يعرف</p>
          <h2 id="newsletter-title" className="text-4xl leading-[1.05] md:text-[56px]">
            Join the <em className="text-champagne-deep">Dal3ni</em> circle
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cocoa-light">
            Early access to new drops, private sale invitations and styling notes. One beautiful email a week, never more.
          </p>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-10 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cocoa-dark text-champagne">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl">You're on the list.</p>
                  <p className="text-sm text-cocoa-light">Use code <strong className="font-medium text-cocoa-dark">DAL3NI10</strong> at checkout.</p>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="mt-10 max-w-md">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="flex items-end gap-3">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="field"
                    aria-invalid={!!error}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                  />
                  <button type="submit" className="btn btn-dark shrink-0 px-6" aria-label="Subscribe">
                    <span className="hidden sm:inline">Subscribe</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                  </button>
                </div>
                {error && <p id="newsletter-error" className="mt-2 text-sm text-[#9C3D2E]">{error}</p>}
                <p className="mt-4 text-xs text-cocoa-light/80">By subscribing you agree to receive marketing emails. Unsubscribe anytime.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
