<script setup lang="ts">
useSeoMeta({
  title: 'お問い合わせ | 萌書房',
  description: '萌書房へのお問い合わせページです。',
  ogTitle: 'お問い合わせ | 萌書房',
})
</script>

<template>
  <div>
    <div class="bg-stone-900 text-white">
      <div class="container py-14">
        <p class="text-stone-400 text-sm tracking-widest uppercase mb-2">Contact</p>
        <h1 class="font-serif text-3xl md:text-4xl font-bold">お問い合わせ</h1>
      </div>
    </div>

    <div class="container py-14 max-w-2xl">
      <div class="bg-stone-100 rounded-lg p-8 text-center text-stone-600">
        <p class="text-lg mb-2">お問い合わせフォームは準備中です。</p>
        <p class="text-sm">
          お急ぎの方は、書籍一覧ページの各書籍詳細よりご確認いただくか、<br>
          直接ご連絡ください。
        </p>
      </div>

      <div class="mt-8 flex gap-4">
        <NuxtLink to="/books" class="btn-primary">書籍一覧を見る</NuxtLink>
        <NuxtLink to="/order" class="btn-outline">ご注文方法</NuxtLink>
      </div>
    </div>
  </div>
</template>
