<script setup lang="ts">
import CultureHint from '@/application/shared/components/CultureHint.vue'
import AboutText from '../components/AboutText.vue'
import AboutPostcards from '../components/AboutPostcards.vue'
</script>

<template>
  <section id="sobre" class="about">
    <svg class="about__agave about__agave--front" viewBox="-80 -130 160 130" aria-hidden="true">
      <g fill="currentColor"><use href="#agave" x="-80" y="-130" width="160" height="130" /></g>
    </svg>
    <svg class="about__agave about__agave--back" viewBox="-80 -130 160 130" aria-hidden="true">
      <g fill="currentColor"><use href="#agave" x="-80" y="-130" width="160" height="130" /></g>
    </svg>
    <!-- Dica cultural: cobre os dois agaves (front: right -20px/170px; back: right 92px/110px) -->
    <CultureHint item="agave" class="about__agave-hit" />
    <div class="wrap about__grid">
      <AboutText />
      <AboutPostcards />
    </div>
  </section>
</template>

<style scoped>
.about { position: relative; padding: 0 0 clamp(64px, 8vw, 120px); overflow: hidden; }
.about__grid { display: flex; flex-wrap: wrap; align-items: center; gap: clamp(32px, 6vw, 80px); }
.about__agave { position: absolute; bottom: 20px; }
.about__agave-hit { position: absolute; right: -20px; bottom: 20px; width: 222px; height: 138px; --hint-x: 70%; --hint-y: 6%; }
.about__agave--front { right: -20px; width: 170px; color: var(--c-ink); }
.about__agave--back { right: 92px; width: 110px; color: var(--c-water); }
@media (max-width: 860px) {
  .about__agave, .about__agave-hit { display: none; }
}
</style>
