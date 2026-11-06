import { describe, expect, it } from 'vitest'
import { useAboutLinks } from './useAboutLinks'

describe('useAboutLinks', () => {
  it('links to the PHP-PB and PHPeste websites', () => {
    const links = useAboutLinks()
    expect(links.map((l) => l.href)).toEqual(['https://php-pb.net', 'https://phpeste.dev'])
    expect(links.map((l) => l.variant)).toEqual(['primary', 'secondary'])
  })
})
