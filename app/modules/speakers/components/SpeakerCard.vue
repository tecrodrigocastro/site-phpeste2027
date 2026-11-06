<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { Speaker } from '../types'

defineProps<{ speaker: Speaker }>()
</script>

<template>
  <article class="card-lift speaker">
    <div class="speaker__photo" :style="{ background: speaker.background }">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="38" r="17" fill="var(--c-ink)" />
        <path d="M14 100c2-26 17-38 36-38s34 12 36 38z" fill="var(--c-ink)" />
        <path d="M0 86 C20 80 40 92 60 86 S88 82 100 86 V100 H0Z" fill="var(--c-white)" opacity=".5" />
      </svg>
    </div>
    <div class="speaker__footer">
      <div class="speaker__info">
        <div class="disp speaker__name">{{ speaker.name }}</div>
        <div class="speaker__role">{{ speaker.role }}</div>
      </div>
      <span class="speaker__go" aria-hidden="true"><ArrowRight :size="18" :stroke-width="2.4" /></span>
    </div>
  </article>
</template>

<style scoped>
.card-lift { transition: transform 0.18s ease; }
.card-lift:hover { transform: translate(-3px, -3px); }
.speaker {
  display: flex; flex-direction: column; gap: 14px; padding: 12px 12px 16px;
  background: var(--c-white); color: var(--c-ink); border: var(--bw) solid var(--c-white); box-shadow: calc(6px * var(--sh)) calc(6px * var(--sh)) 0 var(--c-accent); border-radius: var(--r-card);
}
.speaker__photo { position: relative; aspect-ratio: 1 / 1; border-radius: var(--r-card); border: var(--bw) solid var(--c-ink); overflow: hidden; }
.speaker__photo svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.speaker__footer { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 4px; }
.speaker__info { min-width: 0; }
.speaker__name { font-size: 18px; line-height: 1.2; }
.speaker__role { font-size: 14px; color: var(--c-muted); }
.speaker__go {
  flex: none; display: inline-flex; align-items: center; justify-content: center;
  width: 38px; height: 38px; background: var(--c-ink); color: var(--c-white);
}
</style>
