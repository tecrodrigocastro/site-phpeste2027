<script setup lang="ts">
import CultureHint from './CultureHint.vue'

// `hint` liga a dica cultural (azulejo / renda) na faixa. Só uma instância por
// página precisa dela; as demais são apenas divisórias.
defineProps<{ hint?: boolean }>()
</script>

<template>
  <!-- Faixa de azulejo (Litoral) / zigue-zague de renda (Sertão) -->
  <div class="tile-divider">
    <svg class="tile only-litoral" width="100%" height="36" aria-hidden="true">
      <rect width="100%" height="36" fill="url(#tile)" />
    </svg>
    <div class="zig only-sertao" aria-hidden="true" />
    <template v-if="hint">
      <CultureHint item="azulejo" follow-pointer class="tile-divider__hit only-litoral" />
      <CultureHint item="renda" follow-pointer class="tile-divider__hit only-sertao" />
    </template>
  </div>
</template>

<style scoped>
.tile-divider { position: relative; }
.tile-divider__hit { position: absolute; inset: 0; --hint-x: 96%; --hint-y: 50%; }
.tile {
  display: block; box-sizing: content-box; height: 36px;
  border-top: var(--bw) solid var(--c-ink); border-bottom: var(--bw) solid var(--c-ink);
}
.zig {
  height: 20px; background-color: var(--c-ink);
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='20'><rect width='40' height='20' fill='%233B1708'/><path d='M0 20L10 4L20 20Z' fill='%23E9B949'/><path d='M20 20L30 4L40 20Z' fill='%23C4602E'/></svg>");
}
</style>
