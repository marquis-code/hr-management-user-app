// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-04-23',
  srcDir: 'app',
  ssr: false, // For easier SPA-like behavior in internal HR tools

  devtools: { enabled: true },
  devServer: {
    port: 3001
  },

   app: {
    head: {
      title: 'Capital Field HRMS - Enterprise Human Resource Management',
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Capital Field Enterprise HRMS. Streamlined recruitment, onboarding, payroll, and performance management for modern organizations." },
        { name: "format-detection", content: "telephone=no" },
        { name: "keywords", content: "Capital Field, HRMS, HR Management, Payroll, Employee Portal, Recruitment" },
        { name: "robots", content: "index, follow" },

        // Open Graph Meta Tags
        { property: "og:title", content: "Capital Field HRMS - Enterprise Human Resource Management" },
        { property: "og:description", content: "The centralized hub for Capital Field workforce management, excellence, and productivity." },
        { property: "og:image", content: "/logo.png" },
        { property: "og:url", content: "http://localhost:3001" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Capital Field" },

        // Twitter Cards
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Capital Field HRMS" },
        { name: "twitter:description", content: "Enterprise workforce management and HR excellence." },
        { name: "twitter:image", content: "/logo.png" },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", href: "/logo.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Onest:wght@100..900&display=swap" }
      ],
    },
  },

  imports: {
    dirs: [
      'composables/**',
      'composables/modules/**',
      'composables/core/**'
    ]
  },

  modules: [
    '@nuxtjs/tailwindcss',
  ],

  css: [
    '~/assets/css/main.css','~/assets/font/stylesheet.css'
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3000/api',
      appName: process.env.NUXT_PUBLIC_APP_NAME || 'Capital Field HR',
    }
  },
})
