import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CommunitiesView from './CommunitiesView.vue'

describe('CommunitiesView', () => {
  it('renders the heading and one card per community', async () => {
    const wrapper = await mountSuspended(CommunitiesView)
    expect(wrapper.find('section#comunidades').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('comunidades')
    expect(wrapper.findAll('ul > li')).toHaveLength(16)
  })

  it('gives every logo a text alternative', async () => {
    const wrapper = await mountSuspended(CommunitiesView)
    for (const img of wrapper.findAll('li img')) {
      expect(img.attributes('alt')?.length).toBeGreaterThan(0)
    }
  })

  it('highlights PHP-PB as the 2027 host with its name written out', async () => {
    const wrapper = await mountSuspended(CommunitiesView)
    expect(wrapper.text()).toContain('Anfitriã 2027')
    expect(wrapper.find('img[alt="Elefante da comunidade PHP-PB"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('PHPPB')
  })
})
