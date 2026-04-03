export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-11-01',

  // Nuxt 3 convention: keep pages/ composables/ etc. at root
  srcDir: '.',
  serverDir: 'server',

  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      failOnError: false,
    },
  },

  runtimeConfig: {
    notionApiKey: process.env.NOTION_API_KEY || '',
    notionDatabaseId: process.env.NOTION_DATABASE_ID || '336f60684cc88010be53fcc26107c6b1',
    public: {
      firebaseApiKey: process.env.FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || 'kizaku-66762.firebaseapp.com',
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID || 'kizaku-66762',
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'kizaku-66762.firebasestorage.app',
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.FIREBASE_APP_ID || '',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ja' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'description', content: '萌書房（Kizasu Shobo）公式サイト。哲学・思想・社会・教育・芸術・文学など人文系書籍を刊行する出版社です。' },
        { name: 'theme-color', content: '#1c1917' },
      ],
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;700&family=Noto+Sans+JP:wght@400;500;700&display=swap',
        },
      ],
    },
  },
})
