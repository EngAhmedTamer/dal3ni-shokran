# Dal3ni Shokran · دلعني شكراً

**Accessories · Style · Elegance** — *Because you deserve a little extra.*

A frontend-only luxury accessories storefront built with React, TypeScript, Tailwind CSS, Lucide icons and Framer Motion. All data is local mock data; cart and wishlist live in React state (and are remembered in `localStorage`).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

The build uses a hash router and relative paths, so `/dist` can be dropped on any static host (Netlify, Vercel, GitHub Pages, S3…) with no server config.

## Features

- Announcement marquee, sticky glass navbar with mega menu, mobile drawer menu
- Full-bleed hero with staggered headline reveal and parallax
- Bento category grid, new-arrivals carousel, interactive best-seller spotlight, editorial banner, "why us", newsletter
- Product cards: hover image swap + zoom, sale/new badges, wishlist, quick view, add to bag
- Quick View modal and full product page (gallery, cursor magnifier, finish/size picker, quantity, accordions, related products)
- Cart drawer: quantities, remove, free-delivery progress bar, upsells, gift wrap, live totals, demo checkout
- Shop: category filter, price ranges, sale toggle, collection filter, search, 5 sort modes, grid density, mobile filter sheet
- Header search overlay with instant results
- Wishlist page with "add all to bag"; Collections, About and Contact (validated form + FAQ)
- Toast notifications, page transitions, scroll reveals; honours `prefers-reduced-motion`
- Accessible: semantic landmarks, skip link, labelled controls, focus rings, Escape closes overlays, body scroll lock

## Structure

```
src/
  components/
    cart/        CartDrawer
    home/        Hero, CategoryGrid, NewArrivals, BestSellers, EditorialBanner, WhyUs, Newsletter
    layout/      AnnouncementBar, Navbar (+ mega & mobile menu), SearchOverlay, Footer
    product/     ProductCard, ProductPurchase, QuickViewModal
    ui/          SmartImage, Reveal, SectionHeading, PageHeader, Logo, Rating, Price, Toaster, icons
  context/       StoreContext (cart, wishlist, quick view, search, toasts)
  data/          products.ts (27 products, 6 categories, 4 collections), images.ts (photo ids)
  hooks/         useLockBody / useEscape
  pages/         Home, Shop, ProductDetails, Collections, Wishlist, About, Contact, NotFound
  utils/         format, search & sort, safe localStorage
```

## Brand tokens (tailwind.config.js)

| Token | Hex | Use |
| --- | --- | --- |
| `cream` | `#FBF7F0` | page background |
| `ivory` / `sand` | `#F5EEE2` / `#EADFCC` | alternate bands, borders |
| `champagne` / `champagne-deep` | `#D8B987` / `#A47F45` | gold accents, eyebrows |
| `cocoa` / `cocoa-dark` | `#3E271B` / `#24160F` | chocolate text, dark sections |

Fonts (self-hosted via Fontsource): **Cormorant Garamond** (display), **Jost** (body), **Aref Ruqaa** (Arabic wordmark).

## Images

Product and editorial photography comes from [Unsplash](https://unsplash.com) (free under the Unsplash License), referenced by photo id in `src/data/images.ts` and resized by Unsplash's CDN. Swap in your own shoots by changing the ids, or set `VITE_IMAGE_BASE=/images` and place `<id>.jpg` files in `public/images`. If an image can't load, `SmartImage` shows a branded champagne placeholder instead of a broken icon.

## Deploy (GitHub Pages)

Every push to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/deploy.yml`). One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. The site will be live at `https://<username>.github.io/<repo>/`.
