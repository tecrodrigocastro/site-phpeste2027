<script setup lang="ts">
import HeroSprites from '../components/HeroSprites.vue'
import HeroNav from '../components/HeroNav.vue'
import HeroIntro from '../components/HeroIntro.vue'
import HeroScene from '../components/HeroScene.vue'
import HeroSea from '../components/HeroSea.vue'
import TileDivider from '../components/TileDivider.vue'
</script>

<template>
  <HeroSprites />

  <!-- HERO: amanhecer em João Pessoa -->
  <section id="topo" class="hero-section">
    <HeroNav />
    <div class="wrap hero-section__grid">
      <HeroIntro />
      <HeroScene />
    </div>
    <HeroSea />
  </section>

  <TileDivider />
</template>

<style scoped>
.hero-section { position: relative; overflow: hidden; background: #8dd0f3; }
.hero-section__grid {
  display: flex; flex-wrap: wrap; align-items: center; gap: clamp(8px, 2vw, 32px);
  padding-top: clamp(8px, 2vw, 24px); padding-bottom: clamp(96px, 10vw, 130px);
}
</style>
