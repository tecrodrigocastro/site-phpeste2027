import { describe, expect, it } from 'vitest'
import { useHeroNav } from './useHeroNav'

describe('useHeroNav', () => {
  it('starts with the mobile menu closed', () => {
    const { menuOpen } = useHeroNav()
    expect(menuOpen.value).toBe(false)
  })

  it('toggles and closes the menu', () => {
    const { menuOpen, toggleMenu, closeMenu } = useHeroNav()
    toggleMenu()
    expect(menuOpen.value).toBe(true)
    closeMenu()
    expect(menuOpen.value).toBe(false)
  })

  it('exposes the six section links in order', () => {
    const { links } = useHeroNav()
    expect(links.map((l) => l.href)).toEqual([
      '#sobre', '#palestrantes', '#programacao', '#local', '#patrocinio', '#faq',
    ])
  })
})
