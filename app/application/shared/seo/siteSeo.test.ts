import { describe, expect, it } from 'vitest'
import { buildJsonLd, SITE, SITE_COPY } from './siteSeo'

describe('buildJsonLd', () => {
  const graph = buildJsonLd('https://phpeste.php-pb.net/')['@graph'] as any[]
  const event = graph.find((node) => node['@type'] === 'Event')

  it('describes the event with its dates and city', () => {
    expect(event.startDate).toBe('2027-10-08')
    expect(event.endDate).toBe('2027-10-09')
    expect(event.location.address.addressLocality).toBe('João Pessoa')
    expect(event.location.address.addressRegion).toBe('PB')
  })

  it('builds absolute urls without a double slash', () => {
    expect(event.url).toBe('https://phpeste.php-pb.net/')
    expect(event.image[0]).toBe('https://phpeste.php-pb.net/images/og-phpeste-2027.png')
  })

  it('links the event to the PHP-PB organizer', () => {
    const organizer = graph.find((node) => node['@type'] === 'Organization')
    expect(organizer.name).toBe(SITE.organizerName)
    expect(event.organizer['@id']).toBe(organizer['@id'])
  })

  it('keeps the meta description short enough for search snippets', () => {
    expect(SITE.description.length).toBeLessThanOrEqual(160)
  })

  it('keeps every language description short enough for search snippets', () => {
    expect(SITE_COPY.en.description.length).toBeLessThanOrEqual(160)
    expect(SITE_COPY['pt-br'].description.length).toBeLessThanOrEqual(160)
  })
})

describe('buildJsonLd in English', () => {
  const graph = buildJsonLd('https://phpeste.php-pb.net', 'en')['@graph'] as any[]
  const event = graph.find((node) => node['@type'] === 'Event')

  it('points to the /en page, the English image and language', () => {
    expect(event.url).toBe('https://phpeste.php-pb.net/en')
    expect(event.image[0]).toBe('https://phpeste.php-pb.net/images/og-phpeste-2027-en.png')
    expect(event.inLanguage).toBe('en')
    expect(graph.find((node) => node['@type'] === 'WebSite').inLanguage).toBe('en')
  })
})
