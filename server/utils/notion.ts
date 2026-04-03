import { Client } from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import type { Book } from '../../types/book'

// ─── Property helpers ────────────────────────────────────────────────────────

function getTitle(page: PageObjectResponse, name: string): string {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'title') return ''
  return prop.title[0]?.plain_text ?? ''
}

function getText(page: PageObjectResponse, name: string): string {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'rich_text') return ''
  return prop.rich_text[0]?.plain_text ?? ''
}

function getSelect(page: PageObjectResponse, name: string): string {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'select') return ''
  return prop.select?.name ?? ''
}

function getDate(page: PageObjectResponse, name: string): string | null {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'date') return null
  return prop.date?.start ?? null
}

function getNumber(page: PageObjectResponse, name: string): number | null {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'number') return null
  return prop.number
}

function getCheckbox(page: PageObjectResponse, name: string): boolean {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'checkbox') return false
  return prop.checkbox
}

function getUrl(page: PageObjectResponse, name: string): string | null {
  const prop = page.properties[name]
  if (!prop || prop.type !== 'url') return null
  return prop.url
}

// ─── Mapper ──────────────────────────────────────────────────────────────────

export function pageToBook(page: PageObjectResponse): Book {
  return {
    id: page.id,
    title: getTitle(page, '書名'),
    author: getText(page, '著者'),
    translator: getText(page, '訳者'),
    category: getSelect(page, 'カテゴリ'),
    series: getText(page, 'シリーズ'),
    publishedDate: getDate(page, '発行年月'),
    price: getNumber(page, '価格（税込）'),
    isbn: getText(page, 'ISBN'),
    coverImageUrl: getUrl(page, '表紙画像URL'),
    description: getText(page, '内容紹介'),
    isPublic: getCheckbox(page, '公開'),
    isNew: getCheckbox(page, '最新刊'),
    errataUrl: getUrl(page, '正誤表URL'),
  }
}

// ─── Notion client ───────────────────────────────────────────────────────────

function createClient(): Client {
  const config = useRuntimeConfig()
  return new Client({ auth: config.notionApiKey })
}

// ─── Data fetchers ───────────────────────────────────────────────────────────

export async function fetchAllBooks(): Promise<Book[]> {
  const config = useRuntimeConfig()

  if (!config.notionApiKey) {
    console.warn('[notion] NOTION_API_KEY is not set. Returning empty book list.')
    return []
  }

  const notion = createClient()
  const results: PageObjectResponse[] = []
  let cursor: string | undefined

  try {
    do {
      const res = await notion.databases.query({
        database_id: config.notionDatabaseId,
        filter: { property: '公開', checkbox: { equals: true } },
        sorts: [{ property: '発行年月', direction: 'descending' }],
        start_cursor: cursor,
        page_size: 100,
      })

      results.push(
        ...res.results.filter(
          (p): p is PageObjectResponse => p.object === 'page' && 'properties' in p,
        ),
      )

      cursor = res.has_more ? (res.next_cursor ?? undefined) : undefined
    } while (cursor)
  }
  catch (err) {
    console.error('[notion] Failed to fetch books:', err)
    return []
  }

  return results.map(pageToBook)
}

export async function fetchBookById(id: string): Promise<Book | null> {
  const notion = createClient()

  try {
    const page = await notion.pages.retrieve({ page_id: id })
    if (page.object !== 'page' || !('properties' in page)) return null
    const book = pageToBook(page as PageObjectResponse)
    if (!book.isPublic) return null
    return book
  }
  catch {
    return null
  }
}
