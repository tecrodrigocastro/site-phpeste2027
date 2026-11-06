import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SpeakersView from './SpeakersView.vue'

describe('SpeakersView', () => {
  it('renders the heading, the placeholder cards and the notify CTA', async () => {
    const wrapper = await mountSuspended(SpeakersView)
    expect(wrapper.find('section#palestrantes').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('grandes histórias')
    expect(wrapper.findAll('article')).toHaveLength(4)
    expect(wrapper.text()).toContain('Nome da pessoa palestrante')
    expect(wrapper.find('a[href="#avise"]').text()).toContain('Quero ser avisado')
  })

  it('keeps the carousel arrows inactive while every card fits', async () => {
    const wrapper = await mountSuspended(SpeakersView)
    expect(wrapper.get('button[aria-label="Anterior"]').attributes('disabled')).toBeDefined()
    expect(wrapper.get('button[aria-label="Próximo"]').attributes('disabled')).toBeDefined()
  })
})
