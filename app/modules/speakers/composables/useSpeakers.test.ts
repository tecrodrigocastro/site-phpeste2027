import { describe, expect, it } from 'vitest'
import { useSpeakers } from './useSpeakers'

describe('useSpeakers', () => {
  it('returns four placeholder speakers with the design backgrounds', () => {
    const { speakers } = useSpeakers()
    expect(speakers).toHaveLength(4)
    expect(speakers.map((s) => s.background)).toEqual(['var(--c-sky)', 'var(--c-accent)', 'var(--c-tint)', 'var(--c-sky)'])
    expect(new Set(speakers.map((s) => s.id)).size).toBe(4)
  })
})
