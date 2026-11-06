<script setup lang="ts">
import { useTheme, type Theme } from '../composables/useTheme'

const props = defineProps<{ label: string; litoral: string; sertao: string }>()

const { theme, setTheme, sync } = useTheme()
onMounted(sync)

function onPick(id: Theme, event: MouseEvent) {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  void setTheme(id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
}

const options: { id: Theme; key: 'litoral' | 'sertao' }[] = [
  { id: 'litoral', key: 'litoral' },
  { id: 'sertao', key: 'sertao' },
]
</script>

<template>
  <div class="theme-toggle" role="group" :aria-label="label">
    <button
      v-for="option in options"
      :key="option.id"
      type="button"
      class="theme-toggle__btn"
      :data-theme-option="option.id"
      :aria-pressed="theme === option.id"
      @click="onPick(option.id, $event)"
    >
      {{ props[option.key] }}
    </button>
  </div>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex; padding: 3px; gap: 2px; background: var(--c-white);
  border: var(--bw) solid var(--c-ink); border-radius: var(--r-btn);
}
.theme-toggle__btn {
  min-height: 34px; padding: 0 12px; border: 0; background: transparent; color: var(--c-ink);
  border-radius: var(--r-btn); cursor: pointer; font-family: var(--font-body);
  font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
}
.theme-toggle__btn[aria-pressed='true'] { background: var(--c-ink); color: var(--c-white); }
.theme-toggle__btn:focus-visible { outline: 3px solid var(--c-primary); outline-offset: 2px; }
</style>
