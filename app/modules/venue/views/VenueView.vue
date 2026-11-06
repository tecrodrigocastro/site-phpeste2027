<script setup lang="ts">
import { CalendarDays, MapPin } from '@lucide/vue'
import TileDivider from '@/application/shared/components/TileDivider.vue'
import { useVenueInfo } from '../composables/useVenueInfo'
import locale from '../locales/pt-br'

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
              <span class="chip__icon" style="background: #f5b826">
                <CalendarDays :size="22" :stroke-width="2" color="#0B2D52" aria-hidden="true" />
              </span>
              <div>
                <div class="chip__title">{{ date.title }}</div>
                <div class="chip__sub">{{ date.subtitle }}</div>
              </div>
            </div>
            <div class="chip">
              <span class="chip__icon" style="background: #8dd0f3">
                <MapPin :size="22" :stroke-width="2" color="#0B2D52" aria-hidden="true" />
              </span>
              <div>
                <div class="chip__title">{{ place.title }}</div>
                <div class="chip__sub">{{ place.subtitle }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="venue__art">
          <svg class="venue__beach" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <use href="#beach" width="400" height="360" />
          </svg>
          <svg class="venue__sun" viewBox="0 0 160 160" aria-hidden="true"><use href="#sun" width="160" height="160" /></svg>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.venue { position: relative; padding: clamp(56px, 7vw, 104px) 0; }
.venue__card {
  display: flex; flex-wrap: wrap; align-items: stretch; overflow: hidden;
  background: #fff; box-shadow: 10px 10px 0 #0b2d52;
}
.venue__text {
  flex: 1 1 min(420px, 100%); display: flex; flex-direction: column; justify-content: center;
  gap: 20px; padding: clamp(28px, 4vw, 56px);
}
.venue__text p { margin: 0; }
.venue__eyebrow { color: #0e78c4; }
.venue__title { margin: 0; font-size: clamp(34px, 4.2vw, 58px); line-height: 1.02; }
.venue__accent { color: #0e78c4; }
.venue__description { color: #3d4f66; }
.venue__chips { display: flex; flex-wrap: wrap; gap: 14px; }
.chip {
  display: flex; align-items: center; gap: 12px; padding: 10px 18px 10px 12px;
  background: #e8f4fc; border: 3px solid #0b2d52;
}
.chip__icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
}
.chip__title { font-weight: 700; line-height: 1.2; }
.chip__sub { font-size: 14px; color: #3d4f66; }
.venue__art {
  flex: 1 1 min(420px, 100%); position: relative; min-height: 360px;
  background: #cfeafb; border-left: 3px solid #0b2d52;
}
.venue__beach { position: absolute; inset: 0; width: 100%; height: 100%; }
.venue__sun { position: absolute; right: 6%; top: 5%; width: 30%; max-width: 140px; }
</style>
