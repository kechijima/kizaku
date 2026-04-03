import { fetchBookById } from '../../utils/notion'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, message: 'ID is required' })

  const book = await fetchBookById(id)
  if (!book) throw createError({ statusCode: 404, message: 'Book not found' })

  return book
})
