<script setup lang="ts">
import type { FaqEntry } from '../types'

defineProps<{ entry: FaqEntry }>()
</script>

<template>
  <details class="faq-item">
    <summary class="faq-item__summary">
      {{ entry.question }}
      <span class="faq-item__plus" aria-hidden="true">+</span>
    </summary>
    <p class="faq-item__answer">{{ entry.answer }}</p>
  </details>
</template>

<style scoped>
.faq-item { padding: 4px 24px; background: var(--c-white); border: var(--bw) solid var(--c-ink); box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink);  border-radius: var(--r-card); }
.faq-item__summary {
  display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 62px;
  font-family: var(--font-display); font-size: 20px; cursor: pointer; list-style: none;
}
.faq-item__summary::-webkit-details-marker { display: none; }
.faq-item__plus {
  font-family: var(--font-body); font-size: 30px; line-height: 1; color: var(--c-primary);
  transition: transform 0.2s ease;
}
.faq-item[open] .faq-item__plus { transform: rotate(45deg); }
.faq-item__answer { margin: 0 0 18px; color: var(--c-muted); }
</style>
