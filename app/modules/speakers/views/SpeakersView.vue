<script setup lang="ts">
import { ArrowRight, ChevronLeft, ChevronRight } from '@lucide/vue'
import TileDivider from '@/application/shared/components/TileDivider.vue'
import CultureHint from '@/application/shared/components/CultureHint.vue'
import SpeakerCard from '../components/SpeakerCard.vue'
import { useSpeakers } from '../composables/useSpeakers'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('speakers')

const { speakers } = useSpeakers()
</script>

<template>
  <TileDivider />
  <section id="palestrantes" class="speakers">
    <div class="speakers__burst" aria-hidden="true" />
    <svg class="speakers__sun only-litoral" viewBox="0 0 160 160" aria-hidden="true"><use href="#sun" width="160" height="160" /></svg>
    <svg class="speakers__sun only-sertao" viewBox="0 0 200 200" aria-hidden="true">
      <use href="#sun3" width="200" height="200" style="color: var(--c-accent)" />
    </svg>
    <svg class="speakers__town" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <use href="#church" width="1200" height="140" />
    </svg>
    <CultureHint item="centroHistorico" class="speakers__town-hit" />
    <svg class="speakers__agave speakers__agave--front" viewBox="-80 -130 160 130" aria-hidden="true">
      <g fill="currentColor"><use href="#agave" x="-80" y="-130" width="160" height="130" /></g>
    </svg>
    <svg class="speakers__agave speakers__agave--back" viewBox="-80 -130 160 130" aria-hidden="true">
      <g fill="currentColor"><use href="#agave" x="-80" y="-130" width="160" height="130" /></g>
    </svg>

    <div class="wrap speakers__content">
      <div class="speakers__head">
        <div class="speakers__intro">
          <p class="eyebrow speakers__eyebrow">{{ locale.eyebrow }}</p>
          <h2 class="disp speakers__title">
            {{ locale.titleBefore }} <span class="acc speakers__accent">{{ locale.titleAccent }}</span>
          </h2>
          <p class="speakers__text">{{ locale.description }}</p>
        </div>
        <!-- Setas do carrossel: ficam inativas enquanto todos os cartões cabem na grade. -->
        <div class="speakers__nav">
          <button type="button" class="speakers__arrow" :aria-label="locale.previous" disabled>
            <ChevronLeft :size="22" :stroke-width="2.6" aria-hidden="true" />
          </button>
          <button type="button" class="speakers__arrow speakers__arrow--next" :aria-label="locale.next" disabled>
            <ChevronRight :size="22" :stroke-width="2.6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div class="speakers__grid">
        <SpeakerCard v-for="speaker in speakers" :key="speaker.id" :speaker="speaker" />
      </div>

      <div>
        <a class="hero-btn speakers__cta" href="#avise">
          {{ locale.notifyMe }}
          <ArrowRight :size="18" :stroke-width="2.6" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.speakers { position: relative; background: var(--c-ink); color: var(--c-white); overflow: hidden; }
.speakers__burst {
  position: absolute; right: -420px; top: -420px; width: 1000px; height: 1000px; border-radius: 50%;
  background: repeating-conic-gradient(var(--c-ink) 0 6deg, var(--c-ink-2) 6deg 12deg);
}
/* O centro do sol coincide com o centro dos raios (.speakers__burst): 80px da borda direita e do topo. */
.speakers__sun { position: absolute; right: 5px; top: 5px; width: 150px; }
.speakers__town {
  position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 168px; color: var(--c-water); opacity: 0.7;
}
/* z-index acima do conteúdo; a altura fica dentro do padding-bottom dele, então não cobre botões. */
.speakers__town-hit { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: clamp(100px, 12vw, 150px); --hint-x: 52%; --hint-y: 18%; }
.speakers__agave { position: absolute; bottom: 0; }
.speakers__agave--front { left: -10px; width: 170px; color: var(--c-accent); }
.speakers__agave--back { left: 100px; width: 110px; color: var(--c-water); }
.speakers__content {
  display: flex; flex-direction: column; gap: 44px;
  padding-top: clamp(48px, 6vw, 88px); padding-bottom: clamp(130px, 15vw, 200px);
}
.speakers__head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px; }
.speakers__intro { flex: 1 1 min(360px, 100%); display: flex; flex-direction: column; gap: 18px; max-width: 640px; }
.speakers__intro p { margin: 0; }
.speakers__eyebrow { color: var(--c-sky); }
.speakers__title { margin: 0; font-size: clamp(38px, 5vw, 68px); line-height: 1; }
.speakers__accent { color: var(--c-sky); }
.speakers__text { color: var(--c-sky-4); }
.speakers__nav { display: flex; gap: 12px; }
.speakers__arrow {
  display: inline-flex; align-items: center; justify-content: center; width: 54px; height: 54px;
  border: var(--bw) solid var(--c-white); background: transparent; color: var(--c-white); cursor: default; border-radius: var(--r-btn);
}
.speakers__arrow--next { background: var(--c-accent); color: var(--c-ink); }
.speakers__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 26px; }
.speakers__cta {
  display: inline-flex; align-items: center; gap: 12px; min-height: 54px; padding: 0 28px;
  background: var(--c-accent); color: var(--c-ink); border: var(--bw) solid var(--c-white); box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-white); border-radius: var(--r-btn);
  font-weight: 700; font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none;
}
@media (max-width: 860px) {
  .speakers__sun, .speakers__agave { display: none; }
}
</style>
