<script setup lang="ts">
import { CalendarDays, MapPin } from '@lucide/vue'
import TileDivider from '@/application/shared/components/TileDivider.vue'
import { useVenueInfo } from '../composables/useVenueInfo'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('venue')

const { date, place } = useVenueInfo()
</script>

<template>
  <TileDivider />
  <section id="local" class="venue">
    <div class="wrap">
      <div class="hard venue__card">
        <div class="venue__text">
          <p class="eyebrow venue__eyebrow">{{ locale.eyebrow }}</p>
          <h2 class="disp venue__title">
            {{ locale.titleBefore }} <span class="acc venue__accent">{{ locale.titleAccent }}</span>
          </h2>
          <p class="venue__description">{{ locale.description }}</p>
          <div class="venue__chips">
            <div class="chip">
              <span class="chip__icon" style="background: var(--c-accent)">
                <CalendarDays :size="22" :stroke-width="2" color="var(--c-ink)" aria-hidden="true" />
              </span>
              <div>
                <div class="chip__title">{{ date.title }}</div>
                <div class="chip__sub">{{ date.subtitle }}</div>
              </div>
            </div>
            <div class="chip">
              <span class="chip__icon" style="background: var(--c-sky)">
                <MapPin :size="22" :stroke-width="2" color="var(--c-ink)" aria-hidden="true" />
              </span>
              <div>
                <div class="chip__title">{{ place.title }}</div>
                <div class="chip__sub">{{ place.subtitle }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="venue__art">
          <img
            class="venue__photo only-litoral"
            src="/images/joao-pessoa-letreiro-nascer-do-sol.webp"
            :alt="locale.photoAlt"
            width="1280"
            height="852"
            loading="lazy"
          />
          <svg class="venue__beach only-sertao" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <use href="#beach3" width="400" height="360" />
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.venue { position: relative; padding: clamp(56px, 7vw, 104px) 0; }
.venue__card {
  display: flex; flex-wrap: wrap; align-items: stretch; overflow: hidden;
  background: var(--c-white); box-shadow: calc(10px * var(--sh)) calc(10px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-card);
}
.venue__text {
  flex: 1 1 min(420px, 100%); display: flex; flex-direction: column; justify-content: center;
  gap: 20px; padding: clamp(28px, 4vw, 56px);
}
.venue__text p { margin: 0; }
.venue__eyebrow { color: var(--c-primary); }
.venue__title { margin: 0; font-size: clamp(34px, 4.2vw, 58px); line-height: 1.02; }
.venue__accent { color: var(--c-primary); }
.venue__description { color: var(--c-muted); }
.venue__chips { display: flex; flex-wrap: wrap; gap: 14px; }
.chip {
  display: flex; align-items: center; gap: 12px; padding: 10px 18px 10px 12px;
  background: var(--c-tint); border: var(--bw) solid var(--c-ink);
}
.chip__icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
}
.chip__title { font-weight: 700; line-height: 1.2; }
.chip__sub { font-size: 14px; color: var(--c-muted); }
.venue__art {
  flex: 1 1 min(420px, 100%); position: relative; min-height: 360px;
  background: var(--c-sky-3); border-left: 3px solid var(--c-ink);
}
.venue__beach { position: absolute; inset: 0; width: 100%; height: 100%; }
/* Foto do letreiro: o corte (cover) mantém o letreiro e o sol, que ficam à direita do centro. */
.venue__photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%; }
</style>
