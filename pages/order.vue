<script setup lang="ts">
useSeoMeta({
  title: 'ご注文方法 | 萌書房',
  description: '萌書房の書籍のご注文方法をご案内します。書店・オンライン書店・直接注文など各種方法に対応しています。',
  ogTitle: 'ご注文方法 | 萌書房',
})

const onlineStores = [
  {
    name: 'Amazon',
    url: 'https://www.amazon.co.jp/s?i=stripbooks&rh=p_30%3Akizasu+shobo',
    description: '在庫確認・お急ぎ便対応',
  },
  {
    name: '楽天ブックス',
    url: 'https://books.rakuten.co.jp/',
    description: '楽天ポイント利用可',
  },
  {
    name: 'honto',
    url: 'https://honto.jp/',
    description: 'e-bookも取り扱い',
  },
  {
    name: '紀伊國屋書店ウェブストア',
    url: 'https://www.kinokuniya.co.jp/',
    description: '専門書に強い',
  },
]
</script>

<template>
  <div>
    <!-- Page header -->
    <div class="bg-stone-900 text-white">
      <div class="container py-14">
        <p class="text-stone-400 text-sm tracking-widest uppercase mb-2">Order</p>
        <h1 class="font-serif text-3xl md:text-4xl font-bold">ご注文方法</h1>
      </div>
    </div>

    <div class="container py-14 max-w-3xl">
      <!-- 書店でのご注文 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          書店でのご注文
        </h2>
        <div class="bg-stone-50 rounded-lg p-6 text-stone-700 leading-relaxed space-y-4 text-sm">
          <p>
            全国の書店店頭にてお求めいただけます。店頭に在庫がない場合は、書店員へ<strong class="text-stone-900">書名・著者名・ISBN</strong>をお伝えいただければ取り寄せが可能です。
          </p>
          <p>
            各書籍のISBNは<NuxtLink to="/books" class="underline hover:text-stone-900 transition-colors">書籍詳細ページ</NuxtLink>に掲載しております。
          </p>
        </div>
      </section>

      <!-- オンライン書店 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          オンライン書店
        </h2>
        <p class="text-sm text-stone-600 mb-5">
          以下のオンライン書店でもご購入いただけます。在庫状況は各書店サイトにてご確認ください。
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            v-for="store in onlineStores"
            :key="store.name"
            :href="store.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-start gap-4 p-4 bg-white border border-stone-200 rounded-lg hover:border-stone-400 hover:shadow-sm transition-all group"
          >
            <div class="flex-1 min-w-0">
              <p class="font-medium text-stone-900 group-hover:text-stone-600 transition-colors">
                {{ store.name }}
                <svg class="inline w-3.5 h-3.5 ml-1 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </p>
              <p class="text-xs text-stone-500 mt-0.5">{{ store.description }}</p>
            </div>
          </a>
        </div>
      </section>

      <!-- 出版社への直接注文 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          出版社への直接注文
        </h2>
        <div class="bg-stone-50 rounded-lg p-6 text-stone-700 leading-relaxed space-y-4 text-sm">
          <p>
            弊社へ直接ご注文いただくことも可能です。下記の内容をご記入のうえ、お電話またはFAXにてご連絡ください。
          </p>
          <div class="border border-stone-200 rounded bg-white p-4 space-y-1 text-stone-600">
            <p>① 書名・ISBN</p>
            <p>② 注文冊数</p>
            <p>③ お名前・ご住所・電話番号</p>
          </div>
          <p class="text-xs text-stone-500">
            ※ お支払いは代金引換（送料・手数料別途）となります。<br>
            ※ 在庫状況によりお届けまでに日数がかかる場合があります。
          </p>
        </div>
      </section>

      <!-- 図書館・学校・法人のご担当者様 -->
      <section class="mb-14">
        <h2 class="font-serif text-2xl font-bold text-stone-900 mb-6 pb-3 border-b border-stone-200">
          図書館・学校・法人のご担当者様へ
        </h2>
        <div class="bg-stone-50 rounded-lg p-6 text-stone-700 leading-relaxed text-sm space-y-4">
          <p>
            図書館・教育機関・法人様からの一括注文にも対応しております。お気軽にお問い合わせください。
          </p>
          <NuxtLink to="/contact" class="btn-primary inline-flex">
            お問い合わせはこちら
          </NuxtLink>
        </div>
      </section>

      <!-- 書籍一覧へ -->
      <div class="flex flex-wrap gap-4">
        <NuxtLink to="/books" class="btn-primary">書籍一覧を見る</NuxtLink>
        <NuxtLink to="/about" class="btn-outline">会社案内</NuxtLink>
      </div>
    </div>
  </div>
</template>
