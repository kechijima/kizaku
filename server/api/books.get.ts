import { fetchAllBooks } from '../utils/notion'

export default defineEventHandler(async () => {
  return await fetchAllBooks()
})
