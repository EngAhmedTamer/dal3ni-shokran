export type CategoryId =
  | 'jewelry'
  | 'watches'
  | 'bags'
  | 'sunglasses'
  | 'perfumes'
  | 'lifestyle'

export interface Category {
  id: CategoryId
  name: string
  arabic: string
  tagline: string
  image: string
}

export interface Product {
  id: string
  name: string
  category: CategoryId
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  /** Higher = more popular. Drives "Best Sellers" and popularity sort. */
  popularity: number
  images: [string, string]
  colors: { name: string; hex: string }[]
  material: string
  description: string
  details: string[]
  isNew?: boolean
  isBestSeller?: boolean
  collection?: string
  createdAt: string
}

export interface Collection {
  id: string
  name: string
  arabic: string
  description: string
  image: string
  tone: 'light' | 'dark'
}

export interface CartItem {
  productId: string
  color: string
  quantity: number
}

export type SortOption = 'featured' | 'popular' | 'newest' | 'price-asc' | 'price-desc'
