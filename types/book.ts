export interface Book {
  id: string
  title: string
  author: string
  translator: string
  category: string
  series: string
  publishedDate: string | null
  price: number | null
  isbn: string
  coverImageUrl: string | null
  description: string
  isPublic: boolean
  isNew: boolean
  errataUrl: string | null
}

export const CATEGORIES = [
  '哲学・思想',
  '社会・教育',
  '芸術',
  '政治・法律',
  '経済・経営',
  '小説・評論・エッセイ',
] as const

export type Category = typeof CATEGORIES[number]

export const CATEGORY_STYLES: Record<string, { badge: string; border: string }> = {
  '哲学・思想':        { badge: 'bg-purple-100 text-purple-800', border: 'border-purple-200' },
  '社会・教育':        { badge: 'bg-blue-100 text-blue-800',     border: 'border-blue-200'   },
  '芸術':              { badge: 'bg-pink-100 text-pink-800',      border: 'border-pink-200'   },
  '政治・法律':        { badge: 'bg-orange-100 text-orange-800',  border: 'border-orange-200' },
  '経済・経営':        { badge: 'bg-yellow-100 text-yellow-800',  border: 'border-yellow-200' },
  '小説・評論・エッセイ': { badge: 'bg-green-100 text-green-800', border: 'border-green-200'  },
}

export function getCategoryStyle(category: string) {
  return CATEGORY_STYLES[category] ?? { badge: 'bg-stone-100 text-stone-700', border: 'border-stone-200' }
}

export function formatPrice(price: number | null): string {
  if (price === null) return '価格未定'
  return `${price.toLocaleString('ja-JP')}円（税込）`
}

export function formatDate(date: string | null): string {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
}
