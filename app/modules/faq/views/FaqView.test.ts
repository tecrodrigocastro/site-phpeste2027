import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import FaqView from './FaqView.vue'

describe('FaqView', () => {
  it('renders the heading and five collapsible questions', async () => {
    const wrapper = await mountSuspended(FaqView)
    expect(wrapper.find('section#faq').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('frequentes')
    expect(wrapper.findAll('details')).toHaveLength(5)
    expect(wrapper.findAll('details').every((d) => d.attributes('open') === undefined)).toBe(true)
  })
})
