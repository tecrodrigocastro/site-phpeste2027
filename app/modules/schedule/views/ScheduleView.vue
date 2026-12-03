<script setup lang="ts">
import TileDivider from '@/application/shared/components/TileDivider.vue'
import ScheduleStepCard from '../components/ScheduleStepCard.vue'
import { useScheduleSteps } from '../composables/useScheduleSteps'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('schedule')

const { steps } = useScheduleSteps()
</script>

<template>
  <TileDivider />
  <section id="programacao" class="schedule">
    <svg class="schedule__cactus schedule__cactus--front" viewBox="0 0 100 220" aria-hidden="true"><use href="#cactus" /></svg>
    <svg class="schedule__cactus schedule__cactus--back" viewBox="0 0 100 220" aria-hidden="true"><use href="#cactus" /></svg>
    <div class="wrap schedule__content">
      <div class="schedule__intro">
        <p class="eyebrow schedule__eyebrow">{{ locale.eyebrow }}</p>
        <h2 class="disp schedule__title">
          {{ locale.titleBefore }} <span class="acc schedule__accent">{{ locale.titleAccent }}</span>
        </h2>
        <p>{{ locale.description }}</p>
      </div>
      <ol class="schedule__steps" :aria-label="locale.stepsLabel">
        <ScheduleStepCard v-for="step in steps" :key="step.number" :step="step" />
      </ol>
    </div>
  </section>
</template>

<style scoped>
.schedule { position: relative; background: var(--c-tint); padding: clamp(56px, 7vw, 104px) 0; overflow: hidden; }
.schedule__cactus { position: absolute; bottom: 0; }
.schedule__cactus--front { right: 30px; width: 80px; color: var(--c-ink); }
.schedule__cactus--back { right: 120px; width: 48px; color: var(--c-water); }
.schedule__content { display: flex; flex-direction: column; gap: 56px; }
.schedule__intro { display: flex; flex-direction: column; gap: 18px; max-width: 680px; }
.schedule__intro p { margin: 0; }
.schedule__eyebrow { color: var(--c-primary); }
.schedule__title { margin: 0; font-size: clamp(38px, 5vw, 68px); line-height: 1; }
.schedule__accent { color: var(--c-primary); }
.schedule__steps {
  list-style: none; margin: 0; padding: 0; display: grid; gap: 30px;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
}
@media (max-width: 860px) {
  .schedule__cactus { display: none; }
}
</style>
