<script setup lang="ts">
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('serTaoMar')
</script>

<template>
  <section class="stm" :aria-label="locale.label">
    <div class="wrap stm__inner" aria-hidden="true">
      <span
        v-for="(syllable, i) in locale.syllables"
        :key="syllable"
        class="disp stm__line"
        :class="{ 'stm__line--mar': i === locale.syllables.length - 1 }"
        :style="{ '--i': i }"
      >{{ syllable }}</span>
    </div>
  </section>
</template>

<style scoped>
/* Faixa fina e decorativa: as três palavras numa linha só, sem disputar atenção com as seções. */
.stm {
  background: var(--c-ink); color: var(--c-white);
  padding: clamp(14px, 2vw, 26px) 0; overflow: hidden;
}
.stm__inner {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
  gap: 0 clamp(14px, 2.4vw, 36px);
}
.stm__line {
  display: block; font-size: calc(clamp(26px, 4.2vw, 56px) * var(--disp-scale));
  line-height: 1.15; letter-spacing: 0.02em;
}
.stm__line--mar { color: var(--c-accent); }
/* Pontinho entre as palavras */
.stm__line:not(:last-child)::after {
  content: '•'; margin-left: clamp(14px, 2.4vw, 36px); color: var(--c-sky); font-size: 0.5em; vertical-align: 0.35em;
}

@media (prefers-reduced-motion: no-preference) {
  .stm__line { animation: stm-in 600ms cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i) * 100ms); animation-timeline: view(); animation-range: entry 0% entry 70%; }
}
@keyframes stm-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
@supports not (animation-timeline: view()) {
  .stm__line { animation: none; }
}
</style>
