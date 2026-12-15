import type { Product, SortOption } from '../types'

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/** Matches every word of the query against name, category, material, description and collection. */
export function searchProducts(list: Product[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list
    .map((p) => {
      const name = normalize(p.name)
      const haystack = normalize([p.name, p.category, p.material, p.description, p.collection ?? '', ...p.colors.map((c) => c.name)].join(' '))
      const matches = words.every((w) => haystack.includes(w) || haystack.includes(w.replace(/s$/, '')))
      const score = words.reduce((s, w) => s + (name.includes(w) ? 3 : 1), 0)
      return { p, matches, score }
    })
    .filter((r) => r.matches)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p)
}

export function sortProducts(list: Product[], sort: SortOption) {
  const copy = [...list]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'popular':
      return copy.sort((a, b) => b.popularity - a.popularity)
    case 'newest':
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    default:
      return copy.sort((a, b) => Number(!!b.isBestSeller) - Number(!!a.isBestSeller) || b.rating - a.rating)
  }
}
