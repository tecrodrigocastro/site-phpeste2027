import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SerTaoMarView from './SerTaoMarView.vue'

describe('SerTaoMarView', () => {
  it('renders the three syllables stacked, SER / TÃO / MAR', async () => {
    const wrapper = await mountSuspended(SerTaoMarView)
    const lines = wrapper.findAll('.stm__line').map((l) => l.text())
    expect(lines).toEqual(['SER', 'TÃO', 'MAR'])
  })

  it('exposes one readable label and hides the loose syllables from assistive tech', async () => {
    const wrapper = await mountSuspended(SerTaoMarView)
    expect(wrapper.get('section').attributes('aria-label')).toContain('Sertão e mar')
    expect(wrapper.get('.stm__inner').attributes('aria-hidden')).toBe('true')
  })
})
