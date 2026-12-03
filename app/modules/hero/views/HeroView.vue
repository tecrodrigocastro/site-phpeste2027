<script setup lang="ts">
import HeroNav from '../components/HeroNav.vue'
import HeroIntro from '../components/HeroIntro.vue'
import HeroScene from '../components/HeroScene.vue'
import HeroSea from '../components/HeroSea.vue'
import TileDivider from '@/application/shared/components/TileDivider.vue'
</script>

<template>
  <!-- HERO: amanhecer em João Pessoa -->
  <section id="topo" class="hero-section">
    <HeroNav />
    <div class="wrap hero-section__grid">
      <HeroIntro />
      <HeroScene />
    </div>
    <HeroSea />
  </section>

  <TileDivider hint />
</template>

<style scoped>
.hero-section { position: relative; overflow: hidden; background: var(--c-sky); }
.hero-section__grid {
  display: flex; flex-wrap: wrap; align-items: center; gap: clamp(8px, 2vw, 32px);
  padding-top: clamp(8px, 2vw, 24px); padding-bottom: clamp(96px, 10vw, 130px);
}

/* Em telas largas o título atinge o teto de 108px e a largura mínima do texto
   passava a não caber ao lado do sol, quebrando a linha. Desktop nunca quebra:
   o sol (min-width: 0) encolhe e fica sempre ao lado. */
@media (min-width: 861px) {
  .hero-section__grid { flex-wrap: nowrap; }
}
</style>
