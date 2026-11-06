import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import NotifyView from './NotifyView.vue'

describe('NotifyView', () => {
  it('renders the call to action with the e-mail form', async () => {
    const wrapper = await mountSuspended(NotifyView)
    expect(wrapper.find('section#avise').exists()).toBe(true)
    expect(wrapper.get('h2').text()).toContain('maré')
    expect(wrapper.get('input[type="email"]').attributes('autocomplete')).toBe('email')
    expect(wrapper.get('button[type="submit"]').text()).toContain('Quero ser avisado')
  })

  it('shows a validation message when submitted empty', async () => {
    const wrapper = await mountSuspended(NotifyView)
    await wrapper.get('form').trigger('submit')
    expect(wrapper.get('[role="alert"]').text()).toBe('Informe seu e-mail.')
  })
})
