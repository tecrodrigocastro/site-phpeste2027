import { describe, expect, it } from 'vitest'
import { useFaq } from './useFaq'

describe('useFaq', () => {
  it('lists the five questions with unique ids', () => {
    const { entries } = useFaq()
    expect(entries).toHaveLength(5)
    expect(new Set(entries.map((e) => e.id)).size).toBe(5)
  })

  it('answers the date question with 8 and 9 October 2027', () => {
    const { entries } = useFaq()
    expect(entries[0]!.answer).toContain('8 e 9 de outubro de 2027')
  })
})
