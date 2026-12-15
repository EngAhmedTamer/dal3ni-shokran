import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'
import { getProduct } from '../data/products'
import { load, save } from '../utils/storage'

export type ToastTone = 'success' | 'info' | 'wishlist'
export interface Toast {
  id: number
  title: string
  message?: string
  image?: string
  tone: ToastTone
}

interface StoreValue {
  // cart
  cart: CartItem[]
  cartCount: number
  subtotal: number
  cartOpen: boolean
  bump: number
  openCart: () => void
  closeCart: () => void
  addToCart: (product: Product, options?: { color?: string; quantity?: number; silent?: boolean }) => void
  updateQuantity: (productId: string, color: string, quantity: number) => void
  removeFromCart: (productId: string, color: string) => void
  clearCart: () => void
  // wishlist
  wishlist: string[]
  isWishlisted: (id: string) => boolean
  toggleWishlist: (product: Product) => void
  // quick view
  quickView: Product | null
  openQuickView: (product: Product) => void
  closeQuickView: () => void
  // search
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  // toasts
  toasts: Toast[]
  notify: (toast: Omit<Toast, 'id'>) => void
  dismissToast: (id: number) => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => load('ds-cart', []))
  const [wishlist, setWishlist] = useState<string[]>(() => load('ds-wishlist', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [bump, setBump] = useState(0)
  const [quickView, setQuickView] = useState<Product | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  useEffect(() => save('ds-cart', cart), [cart])
  useEffect(() => save('ds-wishlist', wishlist), [wishlist])

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const notify = useCallback(
    (toast: Omit<Toast, 'id'>) => {
      const id = ++toastId.current
      setToasts((t) => [...t.slice(-2), { ...toast, id }])
      window.setTimeout(() => dismissToast(id), 3200)
    },
    [dismissToast],
  )

  const addToCart: StoreValue['addToCart'] = useCallback(
    (product, options = {}) => {
      const color = options.color ?? product.colors[0].name
      const quantity = options.quantity ?? 1
      setCart((items) => {
        const existing = items.find((i) => i.productId === product.id && i.color === color)
        if (existing) {
          return items.map((i) => (i === existing ? { ...i, quantity: Math.min(i.quantity + quantity, 10) } : i))
        }
        return [...items, { productId: product.id, color, quantity }]
      })
      setBump((b) => b + 1)
      if (!options.silent) {
        notify({ tone: 'success', title: 'Added to your bag', message: product.name, image: product.images[0] })
      }
    },
    [notify],
  )

  const updateQuantity = useCallback((productId: string, color: string, quantity: number) => {
    setCart((items) =>
      items
        .map((i) => (i.productId === productId && i.color === color ? { ...i, quantity: Math.min(quantity, 10) } : i))
        .filter((i) => i.quantity > 0),
    )
  }, [])

  const removeFromCart = useCallback(
    (productId: string, color: string) => {
      const product = getProduct(productId)
      setCart((items) => items.filter((i) => !(i.productId === productId && i.color === color)))
      if (product) notify({ tone: 'info', title: 'Removed from bag', message: product.name })
    },
    [notify],
  )

  const toggleWishlist = useCallback(
    (product: Product) => {
      const has = wishlist.includes(product.id)
      setWishlist((list) => (has ? list.filter((id) => id !== product.id) : [...list, product.id]))
      notify(
        has
          ? { tone: 'info', title: 'Removed from wishlist', message: product.name }
          : { tone: 'wishlist', title: 'Saved to wishlist', message: product.name, image: product.images[0] },
      )
    },
    [notify, wishlist],
  )

  const cartCount = cart.reduce((n, i) => n + i.quantity, 0)
  const subtotal = cart.reduce((sum, i) => sum + (getProduct(i.productId)?.price ?? 0) * i.quantity, 0)

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      cartCount,
      subtotal,
      cartOpen,
      bump,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart: () => setCart([]),
      wishlist,
      isWishlisted: (id) => wishlist.includes(id),
      toggleWishlist,
      quickView,
      openQuickView: setQuickView,
      closeQuickView: () => setQuickView(null),
      searchOpen,
      setSearchOpen,
      toasts,
      notify,
      dismissToast,
    }),
    [cart, cartCount, subtotal, cartOpen, bump, addToCart, updateQuantity, removeFromCart, wishlist, toggleWishlist, quickView, searchOpen, toasts, notify, dismissToast],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
