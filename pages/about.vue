<script setup lang="ts">
useSeoMeta({
  title: '会社案内 | 萌書房',
  description: '萌書房（Kizasu Shobo）の会社案内ページです。',
  ogTitle: '会社案内 | 萌書房',
})
</script>

<template>
  <div>
    <!-- Page header -->
    <div class="bg-stone-900 text-white">
      <div class="container py-14">
        <p class="text-stone-400 text-sm tracking-widest uppercase mb-2">About</p>
        <h1 class="font-serif text-3xl md:text-4xl font-bold">会社案内</h1>
      </div>
    </div>

    <div class="container py-14 max-w-3xl">
      <!-- 代表挨拶 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          代表挨拶
        </h2>
        <div class="prose prose-stone max-w-none text-stone-700 leading-relaxed space-y-4">
          <p>
            萌書房は、哲学・思想・社会・教育・芸術・文学など人文系の書籍を専門に刊行する出版社です。
          </p>
          <p>
            「萌」という字には、草木が芽吹くように、新しい知の営みが始まる場所でありたいという思いが込められています。専門書から一般書まで、読者の皆様の知的探求を支える書籍をお届けしてまいります。
          </p>
          <p>
            ご愛読のほど、よろしくお願い申し上げます。
          </p>
        </div>
      </section>

      <!-- 会社概要 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          会社概要
        </h2>
        <div class="border border-stone-200 rounded-lg overflow-hidden">
          <table class="w-full text-sm">
            <tbody class="divide-y divide-stone-100">
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">社名</th>
                <td class="flex-1 px-5 py-3 text-stone-800">萌書房（Kizasu Shobo）</td>
              </tr>
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">設立</th>
                <td class="flex-1 px-5 py-3 text-stone-800"></td>
              </tr>
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">所在地</th>
                <td class="flex-1 px-5 py-3 text-stone-800"></td>
              </tr>
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">電話</th>
                <td class="flex-1 px-5 py-3 text-stone-800"></td>
              </tr>
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">FAX</th>
                <td class="flex-1 px-5 py-3 text-stone-800"></td>
              </tr>
              <tr class="flex flex-col sm:flex-row">
                <th class="sm:w-36 shrink-0 px-5 py-3 text-left font-medium text-stone-500 bg-stone-50">事業内容</th>
                <td class="flex-1 px-5 py-3 text-stone-800">書籍の企画・編集・出版・販売</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-xs text-stone-400 mt-3">※ 詳細は順次更新予定です。</p>
      </section>

      <!-- リンク -->
      <div class="flex flex-wrap gap-4">
        <NuxtLink to="/books" class="btn-primary">書籍一覧を見る</NuxtLink>
        <NuxtLink to="/order" class="btn-outline">ご注文方法</NuxtLink>
      </div>
    </div>
  </div>
</template>
