import { afterEach, describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { nextTick } from 'vue'
import type { VueWrapper } from '@vue/test-utils'
import CultureHint from './CultureHint.vue'

const tooltip = () => document.body.querySelector('[role="tooltip"]')

describe('CultureHint', () => {
  const mounted: VueWrapper[] = []
  const mount = async (item: 'farol' | 'mandacaru' | 'sol') => {
    const wrapper = await mountSuspended(CultureHint, { props: { item }, attachTo: document.body })
    mounted.push(wrapper as unknown as VueWrapper)
    return wrapper
  }

  // Desmonta de verdade: os ouvintes de document/window de um balão aberto
  // não podem vazar para o próximo teste.
  afterEach(() => {
    mounted.splice(0).forEach((w) => w.unmount())
    document.body.innerHTML = ''
  })

  it('renders a labelled button and keeps the tooltip closed by default', async () => {
    const wrapper = await mount('farol')
    const btn = wrapper.get('button')
    expect(btn.attributes('aria-label')).toBe('Saiba mais: Farol do Cabo Branco')
    expect(btn.attributes('aria-expanded')).toBe('false')
    expect(btn.attributes('aria-describedby')).toBeUndefined()
    expect(tooltip()).toBeNull()
  })

  it('opens on tap with the item text and links it through aria-describedby', async () => {
    const wrapper = await mount('farol')
    const btn = wrapper.get('button')
    await btn.trigger('pointerdown', { pointerType: 'touch' })
    await btn.trigger('click')
    await nextTick()
    const tip = tooltip()
    expect(tip).not.toBeNull()
    expect(tip!.textContent).toContain('Farol do Cabo Branco')
    expect(tip!.textContent).toContain('1972')
    expect(btn.attributes('aria-expanded')).toBe('true')
    expect(btn.attributes('aria-describedby')).toBe(tip!.id)
  })

  it('toggles closed on a second tap and closes on Escape', async () => {
    const wrapper = await mount('mandacaru')
    const btn = wrapper.get('button')
    await btn.trigger('pointerdown', { pointerType: 'touch' })
    await btn.trigger('click')
    await nextTick()
    expect(tooltip()).not.toBeNull()

    await btn.trigger('pointerdown', { pointerType: 'touch' })
    await btn.trigger('click')
    await nextTick()
    expect(tooltip()).toBeNull()

    await btn.trigger('click') // teclado (sem pointerdown): abre
    await nextTick()
    expect(tooltip()).not.toBeNull()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(tooltip()).toBeNull()
  })

  it('closes when tapping outside', async () => {
    const wrapper = await mount('sol')
    const btn = wrapper.get('button')
    await btn.trigger('pointerdown', { pointerType: 'touch' })
    await btn.trigger('click')
    await nextTick()
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }))
    await nextTick()
    expect(tooltip()).toBeNull()
  })
})
