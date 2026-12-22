import { describe, expect, it } from 'vitest'
import { langFromPath } from './useLocale'

describe('langFromPath', () => {
  it('trata /en e /en/... como inglês', () => {
    expect(langFromPath('/en')).toBe('en')
    expect(langFromPath('/en/')).toBe('en')
    expect(langFromPath('/en/qualquer')).toBe('en')
  })

  it('o resto é pt-br, inclusive caminhos que só começam com "en"', () => {
    expect(langFromPath('/')).toBe('pt-br')
    expect(langFromPath('/login')).toBe('pt-br')
    expect(langFromPath('/entrar')).toBe('pt-br')
  })
})
