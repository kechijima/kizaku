import type { Book } from '~/types/book'
export { CATEGORIES, CATEGORY_STYLES, getCategoryStyle, formatPrice, formatDate } from '~/types/book'

export function useBooks() {
  return useAsyncData('books', () => $fetch<Book[]>('/api/books'))
}

export function useBook(id: string) {
  return useAsyncData(`book-${id}`, () => $fetch<Book>(`/api/books/${id}`))
}
