import { describe, expect, it } from 'vitest'
import { useSpeakers } from './useSpeakers'

describe('useSpeakers', () => {
  it('returns four placeholder speakers with the design backgrounds', () => {
    const { speakers } = useSpeakers()
    expect(speakers).toHaveLength(4)
    expect(speakers.map((s) => s.background)).toEqual(['#8DD0F3', '#F5B826', '#E8F4FC', '#8DD0F3'])
    expect(new Set(speakers.map((s) => s.id)).size).toBe(4)
  })
})
