<template>
  <!-- Faixa de azulejo -->
  <svg class="tile" width="100%" height="36" aria-hidden="true">
    <rect width="100%" height="36" fill="url(#tile)" />
  </svg>
</template>

<style scoped>
.tile {
  display: block; box-sizing: content-box; height: 36px;
  border-top: 3px solid var(--c-ink); border-bottom: 3px solid var(--c-ink);
}
</style>
