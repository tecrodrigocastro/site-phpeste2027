import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HeroView from './HeroView.vue'

describe('HeroView', () => {
  it('renders the headline, info chips, CTAs and the tile divider', async () => {
    const wrapper = await mountSuspended(HeroView)
    const h1 = wrapper.get('h1')
    expect(h1.text()).toContain('Tecnologia também tem')
    expect(h1.get('.acc').text()).toBe('mar')
    expect(wrapper.text()).toContain('PHP-PB apresenta')
    expect(wrapper.text()).toContain('08 e 09 de outubro')
    expect(wrapper.text()).toContain('João Pessoa - PB')
    expect(wrapper.text()).toContain('Conheça o evento')
    expect(wrapper.findAll('a[href="#avise"]').length).toBeGreaterThanOrEqual(2)
    expect(wrapper.find('rect[fill="url(#tile)"]').exists()).toBe(true)
  })

  it('animates sun rays, clouds, birds, boat and the three wave layers', async () => {
    const wrapper = await mountSuspended(HeroView)
    for (const cls of ['burst', 'drift', 'fly', 'bob', 'sway1', 'sway2', 'sway3']) {
      expect(wrapper.find(`.${cls}`).exists(), cls).toBe(true)
    }
  })

  it('opens and closes the mobile menu from the burger button', async () => {
    const wrapper = await mountSuspended(HeroView)
    const burger = wrapper.get('button.hero-burger')
    expect(wrapper.find('#hero-mobile-nav').exists()).toBe(false)
    await burger.trigger('click')
    expect(wrapper.find('#hero-mobile-nav').exists()).toBe(true)
    expect(burger.attributes('aria-expanded')).toBe('true')
    await burger.trigger('click')
    expect(wrapper.find('#hero-mobile-nav').exists()).toBe(false)
  })
})
