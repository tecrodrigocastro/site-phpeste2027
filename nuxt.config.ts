import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: [
    '@fontsource/caprasimo/400.css',
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/rubik-dirt/400.css',
    '@fontsource/lexend/400.css',
    '@fontsource/lexend/500.css',
    '@fontsource/lexend/700.css',
    '~/assets/css/main.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'PHPeste 2027 — João Pessoa',
      // Aplica o tema salvo antes da primeira pintura (evita piscar de tema).
      script: [
        {
          innerHTML:
            "try{var t=localStorage.getItem('phpeste-theme');if(t==='sertao')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
        },
      ],
    },
  },
  // `nuxt generate`: só prerenderiza as rotas listadas. O login (template) linka
  // para /register, que não existe, e derrubava o build com 404.
  nitro: {
    prerender: { crawlLinks: false, routes: ['/', '/login'], failOnError: false },
  },
  vite: {
    plugins: [tailwindcss()]
  },
  // apps/backend's API base URL — this app never talks to a database or a
  // Laravel packages/* module directly, only HTTP. See .claude/rules/architecture.md.
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api/v1',
      // URL pública do site (canonical, Open Graph, JSON-LD). Defina NUXT_PUBLIC_SITE_URL no build.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://phpeste.php-pb.net',
    }
  }
})
