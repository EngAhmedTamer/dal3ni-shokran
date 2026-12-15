import { lazy, Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { StoreProvider } from './context/StoreContext'
import { AnnouncementBar } from './components/layout/AnnouncementBar'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { SearchOverlay } from './components/layout/SearchOverlay'
import { CartDrawer } from './components/cart/CartDrawer'
import { QuickViewModal } from './components/product/QuickViewModal'
import { Toaster } from './components/ui/Toaster'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Collections = lazy(() => import('./pages/Collections'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        id="main"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault()
            const main = document.getElementById('main')
            main?.setAttribute('tabindex', '-1')
            main?.focus()
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-cocoa-dark focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        <ScrollToTop />
        <AnnouncementBar />
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <SearchOverlay />
        <Toaster />
      </StoreProvider>
    </HashRouter>
  )
}
