import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SponsorsView from './SponsorsView.vue'

describe('SponsorsView', () => {
  it('renders the heading and the four placeholder slots', async () => {
    const wrapper = await mountSuspended(SponsorsView)
    expect(wrapper.find('section#patrocinio').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('comunidade')
    expect(wrapper.findAll('ul > li')).toHaveLength(4)
    expect(wrapper.text()).toContain('A logo da sua empresa aqui')
  })

  it('links the CTA to WhatsApp in a new tab', async () => {
    const wrapper = await mountSuspended(SponsorsView)
    const cta = wrapper.get('a.sponsors__cta')
    expect(cta.text()).toContain('Quero patrocinar')
    expect(cta.attributes('href')).toMatch(/^https:\/\/wa\.me\/5585991390717/)
    expect(cta.attributes('target')).toBe('_blank')
    expect(cta.attributes('rel')).toContain('noopener')
  })
})
