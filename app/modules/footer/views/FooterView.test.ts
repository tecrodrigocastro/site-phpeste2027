import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import FooterView from './FooterView.vue'

describe('FooterView', () => {
  it('renders the footer with navigation, socials and copyright', async () => {
    const wrapper = await mountSuspended(FooterView)
    expect(wrapper.find('footer#contato').exists()).toBe(true)
    expect(wrapper.findAll('nav a')).toHaveLength(6)
    expect(wrapper.find('a[aria-label="GitHub da PHP-PB"]').attributes('href')).toBe('https://github.com/php-pb')
    expect(wrapper.text()).toContain('© 2027 PHPeste')
  })
})
