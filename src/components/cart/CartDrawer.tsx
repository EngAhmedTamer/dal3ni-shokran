import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Lock, Minus, Plus, ShoppingBag, Trash, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useEscape, useLockBody } from '../../hooks/useLockBody'
import { FREE_SHIPPING_THRESHOLD, getProduct, products } from '../../data/products'
import { SmartImage } from '../ui/SmartImage'
import { CategoryIcon } from '../ui/CategoryIcon'
import { formatPrice } from '../../utils/format'

export function CartDrawer() {
  const { cart, cartOpen, closeCart, subtotal, cartCount, updateQuantity, removeFromCart, addToCart, clearCart, notify } = useStore()
  const [giftWrap, setGiftWrap] = useState(false)
  const [placed, setPlaced] = useState(false)
  useLockBody(cartOpen)
  useEscape(cartOpen, closeCart)

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const wrapFee = giftWrap ? 150 : 0
  const inCart = new Set(cart.map((i) => i.productId))
  const suggestion = products.filter((p) => p.category === 'lifestyle' && !inCart.has(p.id)).slice(0, 2)

  const checkout = () => {
    setPlaced(true)
    notify({ tone: 'success', title: 'Order placed', message: 'Thank you — this is a demo checkout' })
    window.setTimeout(() => {
      clearCart()
      setPlaced(false)
      closeCart()
    }, 1800)
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-cocoa-dark/45 backdrop-blur-[2px]"
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-cream shadow-soft"
          >
            <header className="flex items-center justify-between border-b border-sand px-6 py-5">
              <div>
                <h2 className="text-3xl">Your bag</h2>
                <p className="text-xs uppercase tracking-[0.18em] text-cocoa-light">
                  {cartCount} {cartCount === 1 ? 'piece' : 'pieces'}
                </p>
              </div>
              <button onClick={closeCart} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-ivory" aria-label="Close bag" autoFocus>
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>
            </header>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-ivory text-champagne-deep">
                  <ShoppingBag className="h-8 w-8" strokeWidth={1.1} />
                </div>
                <p className="font-arabic text-2xl text-champagne-deep" lang="ar">دلعي نفسك</p>
                <h3 className="mt-1 text-3xl">Your bag is empty</h3>
                <p className="mt-3 text-sm text-cocoa-light">Go on, treat yourself. You deserve a little extra.</p>
                <Link to="/shop" onClick={closeCart} className="btn btn-dark mt-8">
                  Discover the boutique <ArrowRight className="h-4 w-4" strokeWidth={1.4} />
                </Link>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="border-b border-sand bg-ivory/70 px-6 py-4">
                  <p className="mb-2 text-[13px] text-cocoa">
                    {remaining > 0 ? (
                      <>You're <strong className="font-medium">{formatPrice(remaining)}</strong> away from free delivery</>
                    ) : (
                      <>✦ You've unlocked <strong className="font-medium">free express delivery</strong></>
                    )}
                  </p>
                  <div className="h-[3px] overflow-hidden bg-sand">
                    <motion.div className="h-full bg-champagne-deep" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} />
                  </div>
                </div>

                <ul className="flex-1 divide-y divide-sand overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => {
                      const p = getProduct(item.productId)
                      if (!p) return null
                      return (
                        <motion.li
                          key={item.productId + item.color}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -30, height: 0, paddingTop: 0, paddingBottom: 0 }}
                          transition={{ duration: 0.35 }}
                          className="flex gap-4 overflow-hidden py-5"
                        >
                          <Link to={`/product/${p.id}`} onClick={closeCart} className="shrink-0">
                            <SmartImage id={p.images[0]} alt={p.name} width={200} className="h-28 w-[88px]" fallbackIcon={<CategoryIcon id={p.category} />} />
                          </Link>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate font-display text-xl leading-tight">{p.name}</h3>
                                <p className="mt-0.5 text-xs text-cocoa-light">{item.color}</p>
                              </div>
                              <button
                                onClick={() => removeFromCart(p.id, item.color)}
                                className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center text-cocoa-light hover:text-[#9C3D2E]"
                                aria-label={`Remove ${p.name}`}
                              >
                                <Trash className="h-4 w-4" strokeWidth={1.4} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <div className="flex h-9 items-center border border-cocoa/20" role="group" aria-label={`Quantity of ${p.name}`}>
                                <button onClick={() => updateQuantity(p.id, item.color, item.quantity - 1)} className="flex h-full w-9 items-center justify-center hover:text-champagne-deep" aria-label="Decrease quantity">
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                                <button onClick={() => updateQuantity(p.id, item.color, item.quantity + 1)} className="flex h-full w-9 items-center justify-center hover:text-champagne-deep" aria-label="Increase quantity">
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="text-sm tabular-nums">{formatPrice(p.price * item.quantity)}</p>
                            </div>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>

                  {suggestion.length > 0 && (
                    <li className="py-5">
                      <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-champagne-deep">A little extra?</p>
                      <div className="grid grid-cols-2 gap-3">
                        {suggestion.map((s) => (
                          <button key={s.id} onClick={() => addToCart(s)} className="group flex items-center gap-2.5 bg-ivory p-2 text-left transition-colors hover:bg-sand/60">
                            <SmartImage id={s.images[0]} alt="" width={120} className="h-12 w-12 shrink-0" fallbackIcon={<CategoryIcon id={s.category} />} />
                            <span className="min-w-0">
                              <span className="block truncate text-[13px]">{s.name}</span>
                              <span className="flex items-center gap-1 text-xs text-cocoa-light">
                                <Plus className="h-3 w-3" /> {formatPrice(s.price)}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </li>
                  )}
                </ul>

                <footer className="border-t border-sand px-6 py-5">
                  <label className="mb-4 flex cursor-pointer items-center gap-3 text-[13px]">
                    <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="h-4 w-4 accent-cocoa-dark" />
                    <Gift className="h-4 w-4 text-champagne-deep" strokeWidth={1.4} />
                    Signature gift wrap & handwritten note (+{formatPrice(150)})
                  </label>
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-cocoa-light">
                      <dt>Subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-cocoa-light">
                      <dt>Delivery</dt>
                      <dd>{remaining > 0 ? formatPrice(85) : 'Free'}</dd>
                    </div>
                    {giftWrap && (
                      <div className="flex justify-between text-cocoa-light">
                        <dt>Gift wrap</dt>
                        <dd>{formatPrice(wrapFee)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between pt-2 font-display text-2xl text-cocoa-dark">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{formatPrice(subtotal + wrapFee + (remaining > 0 ? 85 : 0))}</dd>
                    </div>
                  </dl>
                  <button onClick={checkout} disabled={placed} className="btn btn-dark mt-5 w-full">
                    <Lock className="h-4 w-4" strokeWidth={1.4} /> {placed ? 'Placing order…' : 'Secure checkout'}
                  </button>
                  <button onClick={closeCart} className="mt-3 w-full text-center text-[12px] uppercase tracking-[0.2em] text-cocoa-light hover:text-cocoa-dark">
                    Continue shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
