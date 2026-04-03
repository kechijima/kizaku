<script setup lang="ts">
import type { Book } from '~/types/book'
import { getCategoryStyle, formatPrice, formatDate } from '~/types/book'

const route = useRoute()
const id = route.params.id as string

const { data: book, status } = await useAsyncData(`book-${id}`, () =>
  $fetch<Book>(`/api/books/${id}`),
)

// 404 handling
if (status.value === 'error' || (status.value === 'success' && !book.value)) {
  throw createError({ statusCode: 404, statusMessage: 'Book not found' })
}

// SEO
useSeoMeta({
  title: computed(() => book.value ? `${book.value.title} | 萌書房` : '萌書房'),
  description: computed(() => book.value?.description || `${book.value?.title} — 萌書房刊行`),
  ogTitle: computed(() => book.value?.title ?? ''),
  ogDescription: computed(() => book.value?.description ?? ''),
  ogImage: computed(() => book.value?.coverImageUrl ?? undefined),
})
</script>

<template>
  <div class="container py-10">
    <!-- Breadcrumb -->
    <nav class="text-sm text-stone-500 mb-8 flex items-center gap-2">
      <NuxtLink to="/" class="hover:text-stone-800 transition-colors">トップ</NuxtLink>
      <span>/</span>
      <NuxtLink to="/books" class="hover:text-stone-800 transition-colors">書籍一覧</NuxtLink>
      <span>/</span>
      <span class="text-stone-700 truncate max-w-xs">{{ book?.title }}</span>
    </nav>

    <!-- Loading -->
    <div v-if="status === 'pending'" class="py-20 text-center text-stone-500">
      <p>読み込み中...</p>
    </div>

    <!-- Book detail -->
    <div v-else-if="book" class="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
      <!-- Cover image column -->
      <div class="md:col-span-1">
        <div class="aspect-[3/4] bg-stone-100 rounded-lg overflow-hidden shadow-md max-w-xs mx-auto md:max-w-full">
          <img
            v-if="book.coverImageUrl"
            :src="book.coverImageUrl"
            :alt="`${book.title} 表紙`"
            class="w-full h-full object-cover"
          >
          <div
            v-else
            class="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-stone-50"
          >
            <div class="w-full h-1 rounded mb-6" :class="getCategoryStyle(book.category).badge.split(' ')[0]" />
            <p class="font-serif text-xl font-bold text-stone-700 leading-snug">{{ book.title }}</p>
            <p class="text-sm text-stone-500 mt-3">{{ book.author }}</p>
            <div class="w-full h-1 rounded mt-6" :class="getCategoryStyle(book.category).badge.split(' ')[0]" />
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-6 space-y-3 max-w-xs mx-auto md:max-w-full">
          <NuxtLink to="/order" class="btn-primary w-full justify-center">
            ご注文方法を見る
          </NuxtLink>
          <a
            v-if="book.errataUrl"
            :href="book.errataUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline w-full justify-center"
          >
            正誤表をダウンロード
          </a>
        </div>
      </div>

      <!-- Book info column -->
      <div class="md:col-span-2">
        <!-- Category & new badge -->
        <div class="flex items-center gap-2 mb-4">
          <span
            v-if="book.category"
            class="category-badge"
            :class="getCategoryStyle(book.category).badge"
          >
            {{ book.category }}
          </span>
          <span v-if="book.isNew" class="category-badge bg-red-100 text-red-700">
            最新刊
          </span>
        </div>

        <!-- Title -->
        <h1 class="font-serif text-3xl md:text-4xl font-bold text-stone-900 leading-tight mb-4">
          {{ book.title }}
        </h1>

        <!-- Authors -->
        <div class="text-stone-600 mb-6 space-y-1">
          <p v-if="book.author">
            <span class="text-stone-400 text-sm">著者</span>
            <span class="ml-3 font-medium">{{ book.author }}</span>
          </p>
          <p v-if="book.translator">
            <span class="text-stone-400 text-sm">訳者</span>
            <span class="ml-3 font-medium">{{ book.translator }}</span>
          </p>
          <p v-if="book.series">
            <span class="text-stone-400 text-sm">シリーズ</span>
            <span class="ml-3 font-medium">{{ book.series }}</span>
          </p>
        </div>

        <!-- Description -->
        <div v-if="book.description" class="mb-8">
          <h2 class="font-serif text-lg font-bold text-stone-800 mb-3">内容紹介</h2>
          <p class="text-stone-700 leading-relaxed whitespace-pre-line">{{ book.description }}</p>
        </div>

        <!-- Book data table -->
        <div class="border border-stone-200 rounded-lg overflow-hidden">
          <table class="w-full text-sm">
            <tbody class="divide-y divide-stone-100">
              <tr v-if="book.publishedDate" class="flex">
                <th class="w-32 shrink-0 px-4 py-3 text-left font-medium text-stone-500 bg-stone-50">発行年月</th>
                <td class="flex-1 px-4 py-3 text-stone-800">{{ formatDate(book.publishedDate) }}</td>
              </tr>
              <tr v-if="book.price" class="flex">
                <th class="w-32 shrink-0 px-4 py-3 text-left font-medium text-stone-500 bg-stone-50">定価</th>
                <td class="flex-1 px-4 py-3 text-stone-800">{{ formatPrice(book.price) }}</td>
              </tr>
              <tr v-if="book.isbn" class="flex">
                <th class="w-32 shrink-0 px-4 py-3 text-left font-medium text-stone-500 bg-stone-50">ISBN</th>
                <td class="flex-1 px-4 py-3 text-stone-800 font-mono">{{ book.isbn }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Back link -->
        <div class="mt-8">
          <NuxtLink to="/books" class="text-sm text-stone-500 hover:text-stone-800 transition-colors">
            ← 書籍一覧に戻る
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
