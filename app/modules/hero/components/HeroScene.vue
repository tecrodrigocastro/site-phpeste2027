<script setup lang="ts">
import CultureHint from '@/application/shared/components/CultureHint.vue'
</script>

<template>
  <!-- Sol com raios giratórios, nuvens e gaivotas -->
  <div class="scene">
    <div
      class="burst scene__burst only-litoral"
      style="background: repeating-conic-gradient(var(--c-sky) 0 6deg, var(--c-sky-2) 6deg 12deg)"
    />
    <svg viewBox="0 0 600 564" class="scene__art only-litoral" aria-hidden="true">
      <g class="drift"><use href="#cloud" x="10" y="64" width="140" height="70" style="color: var(--c-white)" /></g>
      <g class="drift" style="animation-delay: -6s">
        <use href="#cloud" x="440" y="26" width="120" height="60" style="color: var(--c-white)" />
      </g>
      <circle cx="300" cy="300" r="190" fill="var(--c-accent)" stroke="var(--c-ink)" stroke-width="4" />
      <circle cx="300" cy="300" r="160" fill="none" stroke="var(--c-white)" stroke-opacity=".6" stroke-width="3" />
      <circle cx="300" cy="300" r="130" fill="none" stroke="var(--c-white)" stroke-opacity=".6" stroke-width="3" />
      <g class="fly">
        <use href="#bird" x="96" y="170" width="46" height="19" style="color: var(--c-ink)" />
        <use href="#bird" x="150" y="204" width="30" height="13" style="color: var(--c-ink)" />
      </g>
    </svg>
    <!-- Sertão: sol de raios em ponta -->
    <svg viewBox="0 0 200 200" class="scene__sun3 only-sertao" aria-hidden="true">
      <use href="#sun3" width="200" height="200" style="color: var(--c-water)" />
    </svg>
    <!-- Dica cultural: o sol cobre o disco (Litoral) ou o sol com raios (Sertão) -->
    <CultureHint item="sol" class="scene__hit scene__hit--litoral only-litoral" />
    <CultureHint item="sol" class="scene__hit scene__hit--sertao only-sertao" />
  </div>
</template>

<style scoped>
.scene { flex: 1 1 min(500px, 100%); position: relative; aspect-ratio: 1 / 0.94; min-width: 0; }
.scene__burst {
  position: absolute; left: 50%; top: 53%; width: 2600px; height: 2600px;
  border-radius: 50%; pointer-events: none;
}
.scene__hit { position: absolute; z-index: 2; aspect-ratio: 1; border-radius: 50%; }
/* Disco do sol: círculo r=190 centrado em (300,300) no viewBox 600x564 */
.scene__hit--litoral { left: 18.33%; top: 19.5%; width: 63.33%; --hint-x: 85%; --hint-y: 15%; }
.scene__hit--sertao { left: 6%; top: 0; width: 88%; --hint-x: 76%; --hint-y: 24%; }
.scene__sun3 { position: absolute; left: 6%; top: 0; width: 88%; z-index: 1; }
.scene__art { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
</style>
