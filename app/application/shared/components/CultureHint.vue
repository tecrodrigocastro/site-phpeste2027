<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue'
import { useLocale } from '@/application/shared/composables/useLocale'
import type { CultureItemKey } from '@/modules/culture/types'

// Área sensível sobre uma ilustração cultural (farol, sol, azulejo…). Mostra um
// balão com a explicação ao passar o mouse, focar com o teclado ou tocar.
// O pai posiciona e dimensiona esta área (via class); o balão é teleportado
// para o <body> porque as seções têm overflow: hidden.
const props = defineProps<{
  item: CultureItemKey
  /** Em áreas largas (faixa de azulejo), ancora o balão no ponteiro, não no centro. */
  followPointer?: boolean
}>()

const id = useId()
const root = ref<HTMLElement | null>(null)
const bubble = ref<HTMLElement | null>(null)
const open = ref(false)
const bubbleStyle = ref<Record<string, string>>({ top: '0px', left: '0px', visibility: 'hidden' })

const culture = useLocale('culture')
const entry = computed(() => culture.items[props.item])
const label = computed(() => `${culture.learnMore}: ${entry.value.title}`)

let timer: ReturnType<typeof setTimeout> | undefined
let pointerX: number | null = null
let lastPointerType = ''

async function place() {
  await nextTick()
  const host = root.value
  const box = bubble.value
  if (!host || !box) return
  const r = host.getBoundingClientRect()
  const w = box.offsetWidth
  const h = box.offsetHeight
  const vw = window.innerWidth
  const vh = window.innerHeight
  const gap = 8
  const edge = 12
  const cx = props.followPointer && pointerX !== null ? pointerX : r.left + r.width / 2
  const left = Math.min(Math.max(cx - w / 2, edge), Math.max(edge, vw - w - edge))
  const fitsBelow = r.bottom + gap + h <= vh - edge
  const fitsAbove = r.top - gap - h >= edge
  const top = fitsBelow
    ? r.bottom + gap
    : fitsAbove
      ? r.top - gap - h
      : Math.min(Math.max(r.top + (r.height - h) / 2, edge), Math.max(edge, vh - h - edge))
  bubbleStyle.value = { top: `${Math.round(top)}px`, left: `${Math.round(left)}px` }
}

function onOutsidePointer(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) hide()
}
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') hide()
}

function attach() {
  document.addEventListener('pointerdown', onOutsidePointer, true)
  document.addEventListener('keydown', onKey)
  window.addEventListener('scroll', hide, { passive: true, capture: true })
  window.addEventListener('resize', hide, { passive: true })
}
function detach() {
  document.removeEventListener('pointerdown', onOutsidePointer, true)
  document.removeEventListener('keydown', onKey)
  window.removeEventListener('scroll', hide, true)
  window.removeEventListener('resize', hide)
}

function show() {
  clearTimeout(timer)
  if (open.value) return
  bubbleStyle.value = { top: '0px', left: '0px', visibility: 'hidden' }
  open.value = true
  attach()
  void place()
}
function hide() {
  clearTimeout(timer)
  if (!open.value) return
  open.value = false
  detach()
}
function later(fn: () => void, ms: number) {
  clearTimeout(timer)
  timer = setTimeout(fn, ms)
}

// Mouse: abre com um pequeno atraso (evita piscar ao varrer a tela) e fecha com
// folga para dar tempo de o ponteiro chegar ao balão (WCAG 1.4.13, "hoverable").
function onEnter(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  pointerX = event.clientX
  later(show, 90)
}
function onMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  pointerX = event.clientX
  if (props.followPointer && open.value) void place()
}
function onLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  later(hide, 160)
}
function keepOpen() {
  clearTimeout(timer)
}
function scheduleHide() {
  later(hide, 160)
}
function onDown(event: PointerEvent) {
  lastPointerType = event.pointerType
}
// Toque e teclado alternam; clique de mouse só garante aberto (já está em hover).
function onClick() {
  if (lastPointerType === 'mouse') show()
  else if (open.value) hide()
  else show()
  lastPointerType = ''
}
function onFocus(event: FocusEvent) {
  if ((event.target as HTMLElement).matches(':focus-visible')) show()
}

onBeforeUnmount(() => {
  clearTimeout(timer)
  detach()
})
</script>

<template>
  <span ref="root" class="culture-hint" @pointerenter="onEnter" @pointermove="onMove" @pointerleave="onLeave">
    <button
      type="button"
      class="culture-hint__btn"
      :aria-label="label"
      :aria-expanded="open"
      :aria-describedby="open ? id : undefined"
      @pointerdown="onDown"
      @click="onClick"
      @focus="onFocus"
      @blur="hide"
    />
    <!-- Pista visual: o botão é invisível, este "?" mostra que há uma explicação. -->
    <span class="culture-hint__badge" :class="{ 'culture-hint__badge--open': open }" aria-hidden="true">?</span>
    <Teleport to="body">
      <div
        v-if="open"
        :id="id"
        ref="bubble"
        role="tooltip"
        class="culture-hint__bubble"
        :style="bubbleStyle"
        @pointerenter="keepOpen"
        @pointerleave="scheduleHide"
      >
        <p class="culture-hint__eyebrow">{{ culture.eyebrow }}</p>
        <p class="culture-hint__title">{{ entry.title }}</p>
        <p class="culture-hint__text">{{ entry.text }}</p>
      </div>
    </Teleport>
  </span>
</template>

<style scoped>
/* O pai posiciona o "?" sobre a arte com --hint-x / --hint-y (% da área sensível). */
.culture-hint { display: block; }
.culture-hint__badge {
  position: absolute; left: var(--hint-x, 100%); top: var(--hint-y, 0%); z-index: 1;
  transform: translate(-50%, -50%); pointer-events: none;
  display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
  font: 800 14px/1 var(--font-body); color: var(--c-white); background: var(--c-ink);
  border: 2px solid var(--c-white); box-shadow: 0 1px 4px color-mix(in srgb, var(--c-ink) 40%, transparent);
  transition: transform 120ms ease-out, background-color 120ms, color 120ms;
}
.culture-hint:hover .culture-hint__badge,
.culture-hint__btn:focus-visible + .culture-hint__badge { transform: translate(-50%, -50%) scale(1.18); }
.culture-hint__badge--open { background: var(--c-accent); color: var(--c-ink); border-color: var(--c-ink); }
@media (prefers-reduced-motion: no-preference) {
  .culture-hint__badge:not(.culture-hint__badge--open)::after {
    content: ''; position: absolute; inset: -2px; border-radius: 50%;
    border: 2px solid var(--c-ink); opacity: 0; animation: culture-pulse 3.2s ease-out infinite;
  }
}
@keyframes culture-pulse {
  0%, 55% { transform: scale(1); opacity: 0; }
  60% { opacity: 0.45; }
  100% { transform: scale(1.9); opacity: 0; }
}
.culture-hint__btn {
  position: absolute; inset: 0; width: 100%; height: 100%; padding: 0; margin: 0;
  background: transparent; border: 0; border-radius: inherit; cursor: help;
  -webkit-tap-highlight-color: transparent;
}
.culture-hint__btn:focus-visible {
  outline: 3px dashed var(--c-ink); outline-offset: 3px; box-shadow: 0 0 0 3px var(--c-white);
}

.culture-hint__bubble {
  position: fixed; z-index: 1000; width: min(300px, calc(100vw - 24px));
  padding: 14px 16px 16px; color: var(--c-ink); background: var(--c-white);
  border: var(--bw) solid var(--c-ink); border-radius: var(--r-card);
  box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink);
}
.culture-hint__bubble p { margin: 0; }
.culture-hint__eyebrow {
  font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--c-primary-d);
}
/* Fonte do corpo (não a de display): a do Sertão é "suja" demais para um título pequeno. */
.culture-hint__title { margin: 4px 0 6px; font-size: 18px; font-weight: 800; line-height: 1.2; }
.culture-hint__text { font-size: 15px; line-height: 1.45; color: var(--c-muted); }

@media (prefers-reduced-motion: no-preference) {
  .culture-hint__bubble { animation: culture-in 140ms ease-out; }
}
@keyframes culture-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
</style>
