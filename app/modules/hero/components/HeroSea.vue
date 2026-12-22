<script setup lang="ts">
import CultureHint from '@/application/shared/components/CultureHint.vue'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('hero')
</script>

<template>
  <div>
  <div class="only-litoral">
  <!-- Mar: três camadas de onda animadas + barco -->
  <svg class="sway1 sea sea--1" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 26 C120 4 240 4 360 26 S600 48 720 26 S960 4 1080 26 S1320 48 1440 26 V150 H0Z" fill="var(--c-water)" />
    <path d="M0 26 C120 4 240 4 360 26 S600 48 720 26 S960 4 1080 26 S1320 48 1440 26" fill="none" stroke="var(--c-white)" stroke-width="4" stroke-linecap="round" />
  </svg>
  <svg class="bob boat" viewBox="0 0 120 100" aria-hidden="true"><use href="#boat" width="120" height="100" /></svg>
  <svg class="sway2 sea sea--2" viewBox="0 0 1440 112" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 24 C120 44 240 44 360 24 S600 4 720 24 S960 44 1080 24 S1320 4 1440 24 V112 H0Z" fill="var(--c-primary)" />
    <path d="M60 40q24 -9 48 0t48 0M520 36q24 -9 48 0t48 0M1000 40q24 -9 48 0t48 0" fill="none" stroke="var(--c-white)" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" />
  </svg>
  <svg class="sway3 sea sea--3" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 20 C120 2 240 2 360 20 S600 38 720 20 S960 2 1080 20 S1320 38 1440 20 V70 H0Z" fill="var(--c-ink)" />
  </svg>

  <!-- Morro com palmeiras e o marco de João Pessoa -->
  <div class="hill">
    <svg viewBox="0 0 500 360" class="hill__art" aria-hidden="true">
      <use href="#palm" x="392" y="96" width="100" height="170" style="color: var(--c-ink)" />
      <use href="#palm2" x="344" y="150" width="62" height="105" style="color: var(--c-water-2)" />
      <path d="M0 360 C20 300 90 262 190 254 C300 246 420 256 500 276 V360Z" fill="var(--c-ink)" />
      <path d="M60 320q18 -8 36 0t36 0M300 326q18 -8 36 0t36 0" fill="none" stroke="var(--c-sky)" stroke-opacity=".55" stroke-width="3" stroke-linecap="round" />
    </svg>
    <img class="hill__monument" src="/images/monumento-joao-pessoa.png" :alt="locale.monumentAlt" />
    <CultureHint item="farol" class="hill__hit" />
  </div>
  </div>

  <!-- Sertão: morros em camadas, marco em sépia e cacto ao lado -->
  <div class="only-sertao">
    <svg class="land" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <use href="#hills" width="1440" height="200" />
    </svg>
    <div class="hill hill--sertao">
      <img class="hill__monument hill__monument--sepia" src="/images/monumento-joao-pessoa.png" :alt="locale.monumentAlt" />
      <svg class="cactus" viewBox="0 0 100 220" aria-hidden="true"><use href="#cactus3" width="100" height="220" style="color: var(--c-leaf)" /></svg>
      <CultureHint item="farol" class="hill__hit hill__hit--sepia" />
      <CultureHint item="mandacaru" class="cactus-hit" />
    </div>
  </div>
  </div>
</template>

<style scoped>
.land { position: absolute; left: 0; bottom: 0; width: 100%; height: clamp(110px, 13vw, 190px); z-index: 3; }
.hill--sertao { bottom: clamp(18px, 2.4vw, 40px); }
.hill__monument.hill__monument--sepia {
  left: 10%; bottom: -3%; width: 64%;
  filter: var(--monument-filter);
}
.cactus { position: absolute; left: -6%; bottom: -4%; width: 14%; z-index: 1; }
.sea { position: absolute; left: -5%; width: 110%; bottom: 0; z-index: 3; }
.sea--1 { height: 150px; }
.sea--2 { height: 104px; }
.sea--3 { height: 60px; }
.boat { position: absolute; left: 8%; bottom: 80px; width: clamp(70px, 8vw, 110px); z-index: 3; }
.hill {
  position: absolute; right: 0; bottom: 34px; width: clamp(230px, 32vw, 460px);
  aspect-ratio: 500 / 360; z-index: 4;
}
.hill__art { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.hill__monument { position: absolute; left: 10%; bottom: 28%; width: 64%; height: auto; }
/* Área da dica cultural: mesma caixa do marco (PNG 900x745) e do cacto (viewBox 100x220) */
.hill__hit { position: absolute; left: 10%; bottom: 28%; width: 64%; aspect-ratio: 900 / 745; z-index: 2; --hint-x: 74%; --hint-y: 22%; }
.hill__hit.hill__hit--sepia { bottom: -3%; }
.cactus-hit { position: absolute; left: -6%; bottom: -4%; width: 14%; aspect-ratio: 100 / 220; z-index: 2; --hint-x: 50%; --hint-y: 4%; }
</style>
