import { describe, expect, it } from 'vitest'
import { useCommunities } from './useCommunities'

describe('useCommunities', () => {
  it('lists the 16 partner communities with unique ids', () => {
    const { communities } = useCommunities()
    expect(communities).toHaveLength(16)
    expect(new Set(communities.map((c) => c.id)).size).toBe(16)
  })

  it('marks PHP-PB as the only host', () => {
    const { communities } = useCommunities()
    expect(communities.filter((c) => c.host).map((c) => c.id)).toEqual(['php-pb'])
  })

  it('points every logo at public/images/communities', () => {
    const { communities } = useCommunities()
    for (const c of communities) expect(c.logo).toMatch(/^\/images\/communities\/.+\.png$/)
  })
})
