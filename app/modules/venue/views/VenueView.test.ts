import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import VenueView from './VenueView.vue'

describe('VenueView', () => {
  it('renders the heading, the date and the city', async () => {
    const wrapper = await mountSuspended(VenueView)
    expect(wrapper.find('section#local').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('sol nasce primeiro')
    expect(wrapper.text()).toContain('08 e 09 de outubro')
    expect(wrapper.text()).toContain('2027')
    expect(wrapper.text()).toContain('João Pessoa - PB')
    expect(wrapper.text()).toContain('UNIESP - Centro Universitário')
  })
})
