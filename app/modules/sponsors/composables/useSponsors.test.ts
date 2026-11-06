import { describe, expect, it } from 'vitest'
import { useSponsors } from './useSponsors'

describe('useSponsors', () => {
  it('shows four placeholder slots while there are no confirmed sponsors', () => {
    const { sponsors, slots } = useSponsors()
    expect(sponsors).toHaveLength(0)
    expect(slots).toHaveLength(4)
    expect(slots.every((s) => s.kind === 'placeholder')).toBe(true)
  })

  it('gives each placeholder a unique id', () => {
    const { slots } = useSponsors()
    const ids = slots.map((s) => (s.kind === 'placeholder' ? s.id : ''))
    expect(new Set(ids).size).toBe(4)
  })
})
