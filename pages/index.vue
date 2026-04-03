<script setup lang="ts">
import type { Book } from '~/types/book'
import { getCategoryStyle, formatPrice, formatDate } from '~/types/book'

useSeoMeta({
  title: '萌書房（Kizasu Shobo）公式サイト',
  description: '哲学・思想・社会・教育・芸術・文学など人文系書籍を刊行する出版社、萌書房の公式サイトです。',
  ogTitle: '萌書房（Kizasu Shobo）公式サイト',
  ogDescription: '人文系書籍を専門に刊行する出版社です。',
})

const { data: books, status } = await useAsyncData('books', () => $fetch<Book[]>('/api/books'))

const latestBooks = computed(() => books.value?.filter(b => b.isNew) ?? [])
const recentBooks = computed(() => books.value?.slice(0, 8) ?? [])
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-stone-900 text-white">
      <div class="container py-20 md:py-28">
        <p class="text-stone-400 text-sm tracking-widest uppercase mb-4">Kizasu Shobo</p>
        <h1 class="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
          萌書房
        </h1>
        <p class="text-stone-300 text-lg md:text-xl max-w-xl leading-relaxed">
          哲学・思想・社会・教育・芸術・文学など<br class="hidden md:block">
          人文系書籍を専門に刊行する出版社です。
        </p>
        <div class="mt-8 flex gap-4">
          <NuxtLink to="/books" class="btn-primary bg-white text-stone-900 hover:bg-stone-100">
            書籍一覧を見る
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Loading state -->
    <div v-if="status === 'pending'" class="container py-16 text-center text-stone-500">
      <p>読み込み中...</p>
    </div>

    <template v-else>
      <!-- 最新刊 -->
      <section v-if="latestBooks.length > 0" class="container py-16">
        <div class="flex items-center justify-between mb-8">
          <h2 class="font-serif text-2xl font-bold text-stone-900">最新刊</h2>
          <NuxtLink to="/books" class="text-sm text-stone-500 hover:text-stone-800 transition-colors">
            すべての書籍を見る →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          <NuxtLink
            v-for="book in latestBooks"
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
                class="w-full h-full flex items-center justify-center p-4 text-center"
                :class="getCategoryStyle(book.category).badge.replace('text-', 'bg-').split(' ')[0]"
              >
                <span class="font-serif text-sm font-bold text-stone-700 leading-snug">{{ book.title }}</span>
              </div>
            </div>

            <!-- Metadata -->
            <div class="p-3">
              <span
                class="category-badge text-xs mb-2"
                :class="getCategoryStyle(book.category).badge"
              >
                {{ book.category }}
              </span>
              <h3 class="font-serif text-sm font-bold text-stone-900 leading-snug mt-1 line-clamp-2">
                {{ book.title }}
              </h3>
              <p class="text-xs text-stone-500 mt-1">{{ book.author }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- 既刊案内（最新刊がある場合は「その他の書籍」として表示） -->
      <section class="bg-stone-100 py-16">
        <div class="container">
          <div class="flex items-center justify-between mb-8">
            <h2 class="font-serif text-2xl font-bold text-stone-900">
              {{ latestBooks.length > 0 ? '既刊案内' : '書籍一覧' }}
            </h2>
            <NuxtLink to="/books" class="text-sm text-stone-500 hover:text-stone-800 transition-colors">
              すべて見る →
            </NuxtLink>
          </div>

          <div v-if="recentBooks.length > 0" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            <NuxtLink
              v-for="book in recentBooks"
              :key="book.id"
              :to="`/books/${book.id}`"
              class="book-card group"
            >
              <div class="aspect-[3/4] overflow-hidden bg-stone-200">
                <img
                  v-if="book.coverImageUrl"
                  :src="book.coverImageUrl"
                  :alt="`${book.title} 表紙`"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                >
                <div
                  v-else
                  class="w-full h-full flex items-center justify-center p-4 text-center bg-stone-100"
                >
                  <span class="font-serif text-sm font-bold text-stone-600 leading-snug">{{ book.title }}</span>
                </div>
              </div>
              <div class="p-3">
                <span class="category-badge text-xs mb-1" :class="getCategoryStyle(book.category).badge">
                  {{ book.category }}
                </span>
                <h3 class="font-serif text-sm font-bold text-stone-900 leading-snug mt-1 line-clamp-2">
                  {{ book.title }}
                </h3>
                <p class="text-xs text-stone-500 mt-1">{{ book.author }}</p>
                <p v-if="book.publishedDate" class="text-xs text-stone-400 mt-0.5">
                  {{ formatDate(book.publishedDate) }}
                </p>
              </div>
            </NuxtLink>
          </div>

          <div v-else class="text-center py-12 text-stone-500">
            <p>書籍情報がまだ登録されていません。</p>
          </div>

          <div class="text-center mt-10">
            <NuxtLink to="/books" class="btn-outline">
              全書籍一覧を見る
            </NuxtLink>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
