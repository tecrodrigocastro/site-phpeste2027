<script setup lang="ts">
import type { ScheduleStep } from '../types'

defineProps<{ step: ScheduleStep }>()
</script>

<template>
  <li class="hard step" :class="{ 'step--open': step.status === 'open' }">
    <svg v-if="step.status === 'open'" class="bob step__boat" viewBox="0 0 120 100" aria-hidden="true">
      <use href="#boat" width="120" height="100" />
    </svg>
    <span class="disp step__number">{{ step.number }}</span>
    <h3 class="disp step__title">{{ step.title }}</h3>
    <p class="step__text">{{ step.description }}</p>
    <span class="step__badge">{{ step.statusLabel }}</span>
  </li>
</template>

<style scoped>
.step { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 26px; background: var(--c-white); }
.step--open { background: var(--c-accent); }
.step__boat { position: absolute; right: 16px; top: -46px; width: 64px; }
.step__number { font-size: 54px; line-height: 1; color: var(--c-water); }
.step--open .step__number { color: inherit; }
.step__title { margin: 0; font-size: 24px; line-height: 1.1; }
.step__text { margin: 0; font-size: 15px; color: var(--c-muted); }
.step--open .step__text { color: inherit; }
.step__badge {
  margin-top: auto; align-self: flex-start; padding: 5px 12px; border: 2px solid var(--c-ink);
  font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
}
.step--open .step__badge { background: var(--c-ink); color: var(--c-white); }
</style>
