<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { useAboutLinks } from '../composables/useAboutLinks'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('about')

const links = useAboutLinks()
</script>

<template>
  <div class="about-text">
    <p class="eyebrow about-text__eyebrow">{{ locale.eyebrow }}</p>
    <h2 class="disp about-text__title">
      {{ locale.titleBefore }} <span class="acc about-text__accent">{{ locale.titleAccent }}</span>
    </h2>
    <p>{{ locale.paragraphIntro }}</p>
    <p>
      {{ locale.firstEditionBefore }} <strong>{{ locale.firstEditionYear }}</strong>{{ locale.firstEditionMiddle }}
      <strong>{{ locale.firstEditionYears }}</strong>{{ locale.firstEditionAfter }}
    </p>
    <p>{{ locale.paragraphHost }}</p>
    <div class="about-text__actions">
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        target="_blank"
        rel="noopener"
        class="hero-btn about-btn"
        :class="`about-btn--${link.variant}`"
      >
        {{ link.label }}
        <ArrowUpRight :size="18" :stroke-width="2.6" aria-hidden="true" />
      </a>
    </div>
  </div>
</template>

<style scoped>
.about-text { flex: 1 1 min(420px, 100%); display: flex; flex-direction: column; gap: 22px; order: 1; }
.about-text p { margin: 0; }
.about-text__eyebrow { color: var(--c-primary); }
.about-text__title {
  margin: 0; font-size: clamp(38px, 5vw, 68px); line-height: 1; letter-spacing: -0.005em;
}
.about-text__accent { color: var(--c-primary); }
.about-text__actions { display: flex; flex-wrap: wrap; gap: 16px; padding-top: 8px; }
.about-btn {
  display: inline-flex; align-items: center; gap: 12px; min-height: 54px; padding: 0 24px;
  border: var(--bw) solid var(--c-ink); box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink); font-weight: 700; font-size: 14px; border-radius: var(--r-btn);
  letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none;
}
.about-btn--primary { background: var(--c-primary); color: var(--c-white); }
.about-btn--secondary { background: var(--c-white); color: var(--c-ink); }
</style>
