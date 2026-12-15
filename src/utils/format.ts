const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export const formatPrice = (value: number) => `EGP ${formatter.format(value)}`

export const discountPercent = (price: number, oldPrice?: number) =>
  oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0

export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')
