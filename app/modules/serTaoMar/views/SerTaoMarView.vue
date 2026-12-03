<script setup lang="ts">
import locale from '../locales/pt-br'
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
.stm {
  background: var(--c-ink); color: var(--c-white);
  padding: clamp(40px, 6vw, 96px) 0; overflow: hidden;
}
.stm__inner { display: flex; flex-direction: column; align-items: flex-start; }
.stm__line {
  display: block; font-size: calc(clamp(72px, 17vw, 240px) * var(--disp-scale));
  line-height: 0.92; letter-spacing: -0.01em;
  /* Escada: cada sílaba entra um passo à direita, como as ondas. */
  margin-left: calc(var(--i) * clamp(16px, 7vw, 120px));
}
.stm__line--mar { color: var(--c-accent); }

@media (prefers-reduced-motion: no-preference) {
  .stm__line { animation: stm-in 700ms cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i) * 120ms); animation-timeline: view(); animation-range: entry 0% entry 60%; }
}
@keyframes stm-in {
  from { opacity: 0; transform: translateX(-24px); }
  to { opacity: 1; transform: none; }
}
@supports not (animation-timeline: view()) {
  .stm__line { animation: none; }
}
</style>
