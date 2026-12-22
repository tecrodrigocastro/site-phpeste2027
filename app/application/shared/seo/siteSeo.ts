// SEO / GEO / AEO do site. `SITE` é o pt-BR (padrão); `SITE_COPY` traz os textos
// por idioma e `/en` usa o inglês. Datas, cidade e organização são comuns.
// Slogan do evento: fonte única. Trocar aqui atualiza hero, sobre, rodapé, SEO e JSON-LD.
export const SLOGAN = 'A maior conferência de devs do Nordeste'
export const SLOGAN_EN = 'The biggest developer conference in Northeast Brazil'

export const SITE = {
  name: 'PHPeste 2027',
  slogan: SLOGAN,
  title: `PHPeste 2027 | ${SLOGAN}, em João Pessoa`,
  description:
    `${SLOGAN}: PHPeste 2027, em João Pessoa (PB), 8 e 9 de outubro de 2027. Entre na lista e saiba quando abrem os ingressos.`,
  imageAlt: `PHPeste 2027, ${SLOGAN.toLowerCase()}, em João Pessoa`,
  imagePath: '/images/og-phpeste-2027.png',
  locale: 'pt_BR',
  themeColor: 'var(--c-primary)',
  startDate: '2027-10-08',
  endDate: '2027-10-09',
  venue: 'UNIESP - Centro Universitário',
  city: 'João Pessoa',
  region: 'PB',
  country: 'BR',
  organizerName: 'PHP-PB',
  organizerUrl: 'https://php-pb.net',
  firstEdition: '2015',
}

export type SeoLang = 'pt-br' | 'en'

// Só o que muda de idioma para idioma.
export const SITE_COPY = {
  'pt-br': {
    title: SITE.title,
    description: SITE.description,
    imageAlt: SITE.imageAlt,
    imagePath: SITE.imagePath,
    ogLocale: 'pt_BR',
    inLanguage: 'pt-BR',
    path: '/',
    organizerDescription: 'Comunidade de pessoas desenvolvedoras PHP da Paraíba, organizadora do PHPeste 2027.',
  },
  en: {
    title: `PHPeste 2027 | ${SLOGAN_EN}, in João Pessoa`,
    description:
      'PHPeste 2027: the biggest developer conference in Northeast Brazil, in João Pessoa, October 8-9, 2027. Join the list to hear when tickets open.',
    imageAlt: 'PHPeste 2027, the biggest developer conference in Northeast Brazil, in João Pessoa',
    imagePath: '/images/og-phpeste-2027-en.png',
    ogLocale: 'en_US',
    inLanguage: 'en',
    path: '/en',
    organizerDescription: 'Community of PHP developers in Paraíba, Brazil, and organizer of PHPeste 2027.',
  },
} as const

const trimSlash = (url: string) => url.replace(/\/+$/, '')

export function buildJsonLd(siteUrl: string, lang: SeoLang = 'pt-br') {
  const base = trimSlash(siteUrl)
  const copy = SITE_COPY[lang]
  const image = `${base}${copy.imagePath}`
  const pageUrl = lang === 'en' ? `${base}/en` : `${base}/`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: pageUrl,
        name: SITE.name,
        inLanguage: copy.inLanguage,
        description: copy.description,
        publisher: { '@id': `${base}/#organizer` },
      },
      {
        '@type': 'Organization',
        '@id': `${base}/#organizer`,
        name: SITE.organizerName,
        url: SITE.organizerUrl,
        description: copy.organizerDescription,
        sameAs: ['https://github.com/php-pb', 'https://x.com/phppb'],
      },
      {
        '@type': 'Event',
        '@id': `${base}/#event`,
        name: SITE.name,
        description: copy.description,
        url: pageUrl,
        image: [image],
        startDate: SITE.startDate,
        endDate: SITE.endDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        inLanguage: copy.inLanguage,
        location: {
          '@type': 'Place',
          name: `${SITE.venue}, ${SITE.city} - ${SITE.region}`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: SITE.city,
            addressRegion: SITE.region,
            addressCountry: SITE.country,
          },
        },
        organizer: { '@id': `${base}/#organizer` },
      },
    ],
  }
}
