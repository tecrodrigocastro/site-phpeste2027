import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SponsorsView from './SponsorsView.vue'

describe('SponsorsView', () => {
  it('renders the heading and the four placeholder slots', async () => {
    const wrapper = await mountSuspended(SponsorsView)
    expect(wrapper.find('section#patrocinio').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('comunidade')
    expect(wrapper.findAll('ul > li')).toHaveLength(4)
    expect(wrapper.text()).toContain('[Logo patrocinador]')
  })

  it('links the CTA to the contact section', async () => {
    const wrapper = await mountSuspended(SponsorsView)
    const cta = wrapper.get('a[href="#contato"]')
    expect(cta.text()).toContain('Quero patrocinar')
  })
})
