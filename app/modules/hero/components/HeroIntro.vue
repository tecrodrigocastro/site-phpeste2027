<script setup lang="ts">
import { ArrowRight, CalendarDays, MapPin } from '@lucide/vue'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('hero')
</script>

<template>
  <div class="intro">
    <div>
      <span class="eyebrow intro__eyebrow">{{ locale.presents }}</span>
    </div>

    <h1 class="disp intro__title">
      <span class="intro__line">{{ locale.titleBefore }} <span class="acc intro__accent">{{ locale.titleAccent }}</span> {{ locale.titleAfter }}</span>
      <span class="intro__line intro__line--block">{{ locale.titleEnd }}</span>
    </h1>

    <p class="intro__text">{{ locale.description }}</p>

    <div class="intro__chips">
      <div class="chip">
        <span class="chip__icon" style="background: var(--c-accent)">
          <CalendarDays :size="22" :stroke-width="2" color="var(--c-ink)" aria-hidden="true" />
        </span>
        <div>
          <div class="chip__title">{{ locale.dateTitle }}</div>
          <div class="chip__sub" style="color: var(--c-muted)">{{ locale.dateSubtitle }}</div>
        </div>
      </div>
      <div class="chip">
        <span class="chip__icon" style="background: var(--c-sky)">
          <MapPin :size="22" :stroke-width="2" color="var(--c-ink)" aria-hidden="true" />
        </span>
        <div>
          <div class="chip__title">{{ locale.placeTitle }}</div>
          <div class="chip__sub" style="color: var(--c-primary-d)">{{ locale.placeSubtitle }}</div>
        </div>
      </div>
    </div>

    <div class="intro__actions">
      <a class="hero-btn intro__cta" href="#avise">
        {{ locale.notifyMe }}
        <ArrowRight :size="20" :stroke-width="2.6" aria-hidden="true" />
      </a>
      <a class="intro__link" href="#sobre">{{ locale.discoverEvent }}</a>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: relative; z-index: 5; flex: 1 1 min(500px, 100%); min-width: min-content;
  display: flex; flex-direction: column; gap: 26px;
}
.intro__eyebrow {
  display: inline-block; padding: 9px 16px; background: var(--c-white); color: var(--c-ink);
  border: var(--bw) solid var(--c-ink); box-shadow: calc(3px * var(--sh)) calc(3px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-card);
}
.intro__title {
  margin: 0; font-size: clamp(50px, 7.4vw, 108px); line-height: 1.06; letter-spacing: -0.01em;
  color: var(--c-ink); text-shadow: 4px 4px 0 var(--c-white);
}
.intro__accent { color: var(--c-primary); }
.intro__line { white-space: nowrap; }
.intro__line--block { display: block; }
.intro__text {
  margin: 0; max-width: 30em; font-size: clamp(17px, 1.5vw, 20px); font-weight: 500; color: var(--c-ink);
}
.intro__chips { display: flex; flex-wrap: wrap; gap: 14px; }
.chip {
  display: flex; align-items: center; gap: 12px; padding: 10px 18px 10px 12px;
  background: var(--c-white); border: var(--bw) solid var(--c-ink); box-shadow: calc(4px * var(--sh)) calc(4px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-card);
}
.chip__icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 50%;
}
.chip__title { font-weight: 700; line-height: 1.2; }
.chip__sub { font-size: 14px; }
.intro__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px; padding-top: 4px; }
.intro__cta {
  display: inline-flex; align-items: center; gap: 12px; min-height: 58px; padding: 0 30px;
  background: var(--c-accent); color: var(--c-ink); border: var(--bw) solid var(--c-ink); box-shadow: calc(6px * var(--sh)) calc(6px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-btn);
  font-weight: 700; font-size: 15px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none;
}
.intro__link {
  display: inline-flex; align-items: center; min-height: 44px; color: var(--c-ink); font-weight: 700;
  font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: underline;
  text-underline-offset: 5px;
}
</style>
