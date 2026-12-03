<script setup lang="ts">
import FaqItem from '../components/FaqItem.vue'
import { useFaq } from '../composables/useFaq'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('faq')

const { entries } = useFaq()

// FAQPage: perguntas e respostas legíveis por buscadores e assistentes de IA.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'pt-BR',
        mainEntity: entries.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: { '@type': 'Answer', text: entry.answer },
        })),
      }),
    },
  ],
})
</script>

<template>
  <section id="faq" class="faq">
    <div class="wrap faq__grid">
      <div class="faq__intro">
        <p class="eyebrow faq__eyebrow">{{ locale.eyebrow }}</p>
        <h2 class="disp faq__title">
          {{ locale.titleBefore }} <span class="acc faq__accent">{{ locale.titleAccent }}</span>
        </h2>
        <svg class="faq__palm only-litoral" viewBox="-130 -110 260 440" aria-hidden="true"><use href="#palm" x="-130" y="-110" width="260" height="440" /></svg>
        <svg class="faq__cactus only-sertao" viewBox="0 0 100 220" aria-hidden="true"><use href="#cactus3" width="100" height="220" /></svg>
      </div>
      <div class="faq__list">
        <FaqItem v-for="entry in entries" :key="entry.id" :entry="entry" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { padding: 0 0 clamp(64px, 8vw, 112px); }
.faq__grid { display: flex; flex-wrap: wrap; gap: clamp(28px, 5vw, 72px); }
.faq__intro { flex: 1 1 min(300px, 100%); max-width: 420px; display: flex; flex-direction: column; gap: 18px; }
.faq__intro p { margin: 0; }
.faq__eyebrow { color: var(--c-primary); }
.faq__title { margin: 0; font-size: clamp(38px, 4.6vw, 60px); line-height: 1; }
.faq__accent { color: var(--c-primary); }
.faq__palm { width: 130px; color: var(--c-ink); margin-top: 12px; }
.faq__cactus { width: 96px; color: var(--c-leaf); margin-top: 12px; }
.faq__list { flex: 2 1 min(420px, 100%); display: flex; flex-direction: column; gap: 16px; }
@media (max-width: 860px) {
  .faq__palm, .faq__cactus { display: none; }
}
</style>
