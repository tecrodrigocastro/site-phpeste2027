<script setup lang="ts">
import type { SponsorSlot } from '../types'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('sponsors')

defineProps<{ slot: SponsorSlot }>()
</script>

<template>
  <li class="slot" :class="{ 'slot--placeholder': slot.kind === 'placeholder' }">
    <template v-if="slot.kind === 'sponsor'">
      <a v-if="slot.sponsor.url" :href="slot.sponsor.url" target="_blank" rel="noopener" class="slot__link">
        <img :src="slot.sponsor.logo" :alt="slot.sponsor.name" loading="lazy" />
      </a>
      <img v-else :src="slot.sponsor.logo" :alt="slot.sponsor.name" loading="lazy" />
    </template>
    <span v-else>{{ locale.placeholder }}</span>
  </li>
</template>

<style scoped>
.slot {
  display: flex; align-items: center; justify-content: center; min-height: 112px;
  background: var(--c-white); border: var(--bw) solid var(--c-ink); padding: 12px; border-radius: var(--r-card);
}
.slot--placeholder {
  border: 3px dashed var(--c-dash); color: var(--c-muted-2); font-size: 13px; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase;
}
.slot img { display: block; max-width: 100%; max-height: 88px; object-fit: contain; }
.slot__link { display: flex; align-items: center; justify-content: center; width: 100%; }
</style>
