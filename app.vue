<script setup lang="ts">
const mobileMenuOpen = ref(false)
const route = useRoute()

watch(() => route.path, () => {
  mobileMenuOpen.value = false
})

const navLinks = [
  { to: '/', label: 'トップ' },
  { to: '/books', label: '書籍一覧' },
  { to: '/about', label: '会社案内' },
  { to: '/order', label: 'ご注文方法' },
]
</script>

<template>
  <div class="min-h-screen flex flex-col bg-stone-50">
    <!-- Header -->
    <header class="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm">
      <div class="container flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-baseline gap-2 group">
          <span class="font-serif text-2xl font-bold text-stone-900 group-hover:text-stone-600 transition-colors">
            萌書房
          </span>
          <span class="text-xs text-stone-400 hidden sm:inline">Kizasu Shobo</span>
        </NuxtLink>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3 py-2 text-sm text-stone-600 hover:text-stone-900 rounded hover:bg-stone-100 transition-colors"
            active-class="text-stone-900 font-medium"
            exact-active-class="text-stone-900 font-medium bg-stone-100"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Mobile hamburger -->
        <button
          class="md:hidden p-2 rounded text-stone-600 hover:bg-stone-100"
          :aria-expanded="mobileMenuOpen"
          aria-label="メニューを開く"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <Transition
        enter-active-class="transition duration-100 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-75 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <nav v-if="mobileMenuOpen" class="md:hidden border-t border-stone-100 bg-white px-4 py-3 flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 rounded transition-colors"
            exact-active-class="font-medium text-stone-900 bg-stone-100"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
      </Transition>
    </header>

    <!-- Page content -->
    <main class="flex-1">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="bg-stone-900 text-stone-400 mt-20">
      <div class="container py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <p class="font-serif text-white text-xl font-bold mb-2">萌書房</p>
            <p class="text-sm leading-relaxed">
              哲学・思想・社会・教育・芸術・文学など<br>
              人文系書籍を専門に刊行する出版社です。
            </p>
          </div>
          <div>
            <p class="text-white text-sm font-semibold mb-3">サイトマップ</p>
            <ul class="space-y-2 text-sm">
              <li v-for="link in navLinks" :key="link.to">
                <NuxtLink :to="link.to" class="hover:text-white transition-colors">
                  {{ link.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <p class="text-white text-sm font-semibold mb-3">お問い合わせ</p>
            <p class="text-sm leading-relaxed">
              書籍のご注文・内容に関するお問い合わせは<br>
              お問い合わせページよりご連絡ください。
            </p>
          </div>
        </div>
        <div class="border-t border-stone-700 pt-6 text-center text-xs text-stone-500">
          <p>© 萌書房 All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
