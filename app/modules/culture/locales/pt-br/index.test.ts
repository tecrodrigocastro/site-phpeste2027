import { describe, expect, it } from 'vitest'
import culture from './index'

describe('culture locale', () => {
  const entries = Object.entries(culture.items)

  it('has an entry for every culture item', () => {
    expect(entries.map(([key]) => key).sort()).toEqual(
      ['agave', 'azulejo', 'centroHistorico', 'farol', 'mandacaru', 'renda', 'sol'],
    )
  })

  it.each(entries)('%s has a title and a short text', (_key, item) => {
    expect(item.title.length).toBeGreaterThan(3)
    expect(item.text.length).toBeGreaterThan(40)
    // Balão pequeno: texto longo demais vira parede de texto.
    expect(item.text.length).toBeLessThanOrEqual(240)
  })
})
