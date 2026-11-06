import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ScheduleView from './ScheduleView.vue'

describe('ScheduleView', () => {
  it('renders the heading and the four steps', async () => {
    const wrapper = await mountSuspended(ScheduleView)
    expect(wrapper.find('section#programacao').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('subindo')
    expect(wrapper.findAll('ol > li')).toHaveLength(4)
  })

  it('marks only the first step as open and gives it the animated boat', async () => {
    const wrapper = await mountSuspended(ScheduleView)
    const items = wrapper.findAll('ol > li')
    expect(items[0]!.text()).toContain('Aberta')
    expect(items[0]!.find('.bob').exists()).toBe(true)
    for (const item of items.slice(1)) {
      expect(item.text()).toContain('Data a definir')
      expect(item.find('.bob').exists()).toBe(false)
    }
  })
})
