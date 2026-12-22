import { describe, expect, it } from 'vitest'
import { useVenueInfo } from './useVenueInfo'

describe('useVenueInfo', () => {
  it('exposes the event dates (8 and 9 October 2027) and the city', () => {
    const { date, place } = useVenueInfo()
    expect(date).toEqual({ title: '08 e 09 de outubro', subtitle: '2027' })
    expect(place.title).toBe('João Pessoa - PB')
  })

  it('names the venue: UNIESP - Centro Universitário', () => {
    expect(useVenueInfo().place.subtitle).toBe('UNIESP - Centro Universitário')
  })
})
