import { describe, expect, it } from 'vitest'
import { useFooter } from './useFooter'

describe('useFooter', () => {
  it('links to every home section including FAQ', () => {
    const { navLinks } = useFooter()
    expect(navLinks.map((l) => l.href)).toEqual(['#sobre', '#palestrantes', '#programacao', '#local', '#patrocinio', '#faq'])
  })

  it('exposes the community socials and site', () => {
    const { socials, communityUrl } = useFooter()
    expect(socials.map((s) => s.id)).toEqual(['github', 'x', 'whatsapp'])
    expect(communityUrl).toBe('https://php-pb.net')
  })
})
