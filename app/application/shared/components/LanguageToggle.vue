<script setup lang="ts">
import { useLang, type Lang } from '../composables/useLocale'

defineProps<{ label: string }>()

const lang = useLang()
const route = useRoute()

// Cada idioma é uma página própria (`/` e `/en`); a troca mantém a seção (#hash).
const options: { id: Lang; short: string; name: string; hreflang: string; path: string }[] = [
  { id: 'pt-br', short: 'PT', name: 'Português', hreflang: 'pt-BR', path: '/' },
  { id: 'en', short: 'EN', name: 'English', hreflang: 'en', path: '/en' },
]
</script>

<template>
  <div class="lang-toggle" role="group" :aria-label="label">
    <NuxtLink
      v-for="option in options"
      :key="option.id"
      :to="{ path: option.path, hash: route.hash }"
      class="lang-toggle__link"
      :lang="option.hreflang"
      :hreflang="option.hreflang"
      :aria-label="option.name"
      :aria-current="lang === option.id ? 'page' : undefined"
    >
      {{ option.short }}
    </NuxtLink>
  </div>
</template>

<style scoped>
.lang-toggle {
  display: inline-flex; padding: 3px; gap: 2px; background: var(--c-white);
  border: var(--bw) solid var(--c-ink); border-radius: var(--r-btn);
}
.lang-toggle__link {
  display: inline-flex; align-items: center; min-height: 34px; padding: 0 10px;
  color: var(--c-ink); border-radius: var(--r-btn); text-decoration: none;
  font-family: var(--font-body); font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
}
.lang-toggle__link[aria-current='page'] { background: var(--c-ink); color: var(--c-white); }
.lang-toggle__link:focus-visible { outline: 3px solid var(--c-primary); outline-offset: 2px; }
</style>
