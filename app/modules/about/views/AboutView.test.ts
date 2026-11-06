import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AboutView from './AboutView.vue'

describe('AboutView', () => {
  it('renders the section with the 2015 → 11 years story', async () => {
    const wrapper = await mountSuspended(AboutView)
    expect(wrapper.find('section#sobre').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('novos horizontes')
    expect(wrapper.text()).toContain('em João Pessoa, em 2015')
    expect(wrapper.text()).toContain('Depois de 11 anos')
  })

  it('opens php-pb.net and phpeste.dev in a new tab', async () => {
    const wrapper = await mountSuspended(AboutView)
    for (const url of ['https://php-pb.net', 'https://phpeste.dev']) {
      const a = wrapper.get(`a[href="${url}"]`)
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('rel')).toContain('noopener')
    }
  })
})
