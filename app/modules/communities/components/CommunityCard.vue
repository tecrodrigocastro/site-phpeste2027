<script setup lang="ts">
import type { Community } from '../types'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('communities')

defineProps<{ community: Community; rotation: number }>()
</script>

<template>
  <li
    class="community"
    :class="{ 'community--host': community.host }"
    :style="{ '--rotation': `${rotation}deg` }"
  >
    <span v-if="community.host" class="community__badge">{{ locale.hostBadge }}</span>
    <div v-if="community.host" class="community__host">
      <img :src="community.logo" :alt="locale.phpPbLogoAlt" loading="lazy" />
      <span class="community__host-name">PHP<br />PB</span>
    </div>
    <img v-else :src="community.logo" :alt="community.name" loading="lazy" class="community__logo" />
  </li>
</template>

<style scoped>
.community {
  position: relative; display: flex; align-items: center; justify-content: center;
  aspect-ratio: 280 / 164; padding: 6px; background: var(--c-white); border: var(--bw) solid var(--c-ink);
  box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink); transform: rotate(var(--rotation)); border-radius: var(--r-card);
  transition: transform 0.18s ease;
}
.community:hover { transform: rotate(var(--rotation)) translate(-3px, -3px); }
.community--host { box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-accent);  border-radius: var(--r-card); }
.community__logo { display: block; width: 100%; height: 100%; object-fit: contain; }
.community__badge {
  position: absolute; left: 10px; top: -14px; padding: 3px 10px; background: var(--c-accent); color: var(--c-ink);
  border: 2px solid var(--c-ink); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
}
.community__host { display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 100%; }
.community__host img { display: block; height: 78%; width: auto; max-width: 58%; object-fit: contain; }
.community__host-name {
  font-family: var(--font-body); font-weight: 800; font-size: clamp(22px, 2.3vw, 32px);
  line-height: 1; letter-spacing: 0.02em; color: var(--c-ink-3); text-align: left;
}
</style>
