<script setup lang="ts">
import type { Book } from '~/types/book'
import { CATEGORIES, getCategoryStyle, formatPrice, formatDate } from '~/types/book'

useSeoMeta({
  title: '書籍一覧 | 萌書房',
  description: '萌書房の書籍一覧です。哲学・思想・社会・教育・芸術・政治・法律・経済・経営・小説・評論・エッセイなど幅広いジャンルの書籍を刊行しています。',
})

const { data: books, status } = await useAsyncData('books', () => $fetch<Book[]>('/api/books'))

const selectedCategory = ref<string>('すべて')

const filteredBooks = computed(() => {
  if (!books.value) return []
  if (selectedCategory.value === 'すべて') return books.value
  return books.value.filter(b => b.category === selectedCategory.value)
})

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { 'すべて': books.value?.length ?? 0 }
  for (const cat of CATEGORIES) {
    counts[cat] = books.value?.filter(b => b.category === cat).length ?? 0
  }
  return counts
})

const filterCategories = computed(() => ['すべて', ...CATEGORIES])
</script>

<template>
  <div class="container py-10">
    <!-- Page header -->
    <div class="mb-8">
      <h1 class="font-serif text-3xl font-bold text-stone-900">書籍一覧</h1>
      <p class="text-stone-500 mt-2 text-sm">
        全{{ books?.length ?? 0 }}冊
      </p>
    </div>

    <!-- Category filter -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        v-for="cat in filterCategories"
        :key="cat"
        class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors border"
        :class="
          selectedCategory === cat
            ? cat === 'すべて'
              ? 'bg-stone-900 text-white border-stone-900'
              : `${getCategoryStyle(cat).badge} border-transparent`
            : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
        "
        @click="selectedCategory = cat"
      >
        {{ cat }}
        <span class="ml-1 text-xs opacity-70">({{ categoryCounts[cat] }})</span>
      </button>
    </div>

    <!-- Loading -->
    <div v-if="status === 'pending'" class="py-16 text-center text-stone-500">
      <p>読み込み中...</p>
    </div>

    <!-- Books grid -->
    <div v-else-if="filteredBooks.length > 0" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
      <NuxtLink
        v-for="book in filteredBooks"
        :key="book.id"
        :to="`/books/${book.id}`"
        class="book-card group"
      >
        <!-- Cover image -->
        <div class="aspect-[3/4] overflow-hidden bg-stone-100">
          <img
            v-if="book.coverImageUrl"
            :src="book.coverImageUrl"
            :alt="`${book.title} 表紙`"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          >
          <div
            v-else
            class="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-stone-50"
          >
            <span
              class="w-full h-1 mb-3 rounded"
              :class="getCategoryStyle(book.category).badge.split(' ')[0]"
            />
            <span class="font-serif text-sm font-bold text-stone-700 leading-snug">{{ book.title }}</span>
            <span class="text-xs text-stone-400 mt-2">{{ book.author }}</span>
          </div>
        </div>

        <!-- Metadata -->
        <div class="p-3">
          <span
            v-if="book.category"
            class="category-badge text-xs"
            :class="getCategoryStyle(book.category).badge"
          >
            {{ book.category }}
          </span>
          <h2 class="font-serif text-sm font-bold text-stone-900 leading-snug mt-2 line-clamp-2">
            {{ book.title }}
          </h2>
          <p class="text-xs text-stone-500 mt-1 truncate">{{ book.author }}</p>
          <div class="mt-2 flex items-center justify-between">
            <p v-if="book.price" class="text-xs text-stone-600">{{ formatPrice(book.price) }}</p>
            <p v-if="book.publishedDate" class="text-xs text-stone-400">{{ formatDate(book.publishedDate) }}</p>
          </div>
        </div>
      </NuxtLink>
    </div>

    <!-- Empty state -->
    <div v-else class="py-16 text-center text-stone-500">
      <p class="text-lg mb-2">該当する書籍が見つかりませんでした。</p>
      <button
        class="text-sm underline hover:text-stone-800 transition-colors"
        @click="selectedCategory = 'すべて'"
      >
        絞り込みを解除する
      </button>
    </div>
  </div>
</template>
