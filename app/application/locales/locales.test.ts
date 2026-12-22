import { describe, expect, it } from 'vitest'
import ptBr from './pt-br'
import en from './en'

// Formato comparável: mesmas chaves, mesmos tamanhos de lista, nenhum texto vazio.
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k))
  }
  return [`${path}:${typeof value}`]
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(strings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

const { login: _login, ...site } = ptBr

describe('locales: en espelha pt-br', () => {
  it('tem os mesmos módulos, chaves e tamanhos de lista', () => {
    expect(shape(en).sort()).toEqual(shape(site).sort())
  })

  it('não deixa nenhum texto vazio', () => {
    expect(strings(en).filter((text) => text.trim() === '')).toEqual([])
  })

  it('não deixa o inglês igual ao português por esquecimento (fora de nomes próprios)', () => {
    // Nomes próprios, marcas e textos de arte que valem nos dois idiomas.
    const allowed = new Set([
      'PHP PB', 'php-pb.net', 'SER', 'TÃO', 'MAR', 'https://php-pb.net', 'https://phpeste.dev',
      'PHPeste 2027 João Pessoa', 'Sertão', 'UNIESP - Centro Universitário', 'João Pessoa - PB', 'PHPeste 2027', 'PHPESTE · 2027 · PARAÍBA ·',
    ])
    const ptTexts = new Set(strings(site))
    const same = strings(en).filter((text) => ptTexts.has(text) && !allowed.has(text) && /[a-zà-ú]{4,}/i.test(text))
    expect(same).toEqual([])
  })
})
