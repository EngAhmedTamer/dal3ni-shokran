import { Gem, Handbag, Sparkles, SprayCan, Glasses, Watch } from 'lucide-react'
import type { CategoryId } from '../../types'

const map = { jewelry: Gem, watches: Watch, bags: Handbag, sunglasses: Glasses, perfumes: SprayCan, lifestyle: Sparkles }

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const Icon = map[id]
  return <Icon className={className} />
}
