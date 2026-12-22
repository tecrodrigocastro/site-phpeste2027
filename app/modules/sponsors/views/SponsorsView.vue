<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import SponsorSlotCard from '../components/SponsorSlotCard.vue'
import { useSponsors } from '../composables/useSponsors'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('sponsors')

const { slots } = useSponsors()
</script>

<template>
  <section id="patrocinio" class="sponsors">
    <div class="wrap sponsors__content">
      <div class="sponsors__head">
        <div class="sponsors__intro">
          <p class="eyebrow sponsors__eyebrow">{{ locale.eyebrow }}</p>
          <h2 class="disp sponsors__title">
            {{ locale.titleBefore }} <span class="acc sponsors__accent">{{ locale.titleAccent }}</span>
          </h2>
          <p>{{ locale.description }}</p>
        </div>
        <a class="hero-btn sponsors__cta" :href="locale.ctaHref" target="_blank" rel="noopener">
          {{ locale.cta }}
          <ArrowRight :size="18" :stroke-width="2.6" aria-hidden="true" />
        </a>
      </div>
      <ul class="sponsors__grid" :aria-label="locale.slotsLabel">
        <SponsorSlotCard
          v-for="slot in slots"
          :key="slot.kind === 'sponsor' ? slot.sponsor.id : slot.id"
          :slot="slot"
        />
      </ul>
    </div>
  </section>
</template>

<style scoped>
.sponsors { padding: 0 0 clamp(64px, 8vw, 112px); }
.sponsors__content { display: flex; flex-direction: column; gap: 36px; }
.sponsors__head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; }
.sponsors__intro { flex: 1 1 min(360px, 100%); max-width: 680px; display: flex; flex-direction: column; gap: 18px; }
.sponsors__intro p { margin: 0; }
.sponsors__eyebrow { color: var(--c-primary); }
.sponsors__title { margin: 0; font-size: clamp(38px, 5vw, 68px); line-height: 1; }
.sponsors__accent { color: var(--c-primary); }
.sponsors__cta {
  display: inline-flex; align-items: center; gap: 12px; min-height: 54px; padding: 0 28px;
  background: var(--c-white); color: var(--c-ink); border: var(--bw) solid var(--c-ink); box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-btn);
  font-weight: 700; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none;
}
.sponsors__grid {
  list-style: none; margin: 0; padding: 0; display: grid; gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
}
</style>
