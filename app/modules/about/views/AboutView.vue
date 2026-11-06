<script setup lang="ts">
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
.about__agave--front { right: -20px; width: 170px; color: var(--c-ink); }
.about__agave--back { right: 92px; width: 110px; color: var(--c-water); }
@media (max-width: 860px) {
  .about__agave { display: none; }
}
</style>
