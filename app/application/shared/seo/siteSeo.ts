// SEO / GEO / AEO do site. Texto em pt-BR; quando o site ganhar idiomas, estas
// strings passam a vir dos locales.
export const SITE = {
  name: 'PHPeste 2027',
  title: 'PHPeste 2027 | Encontro da comunidade PHP do Nordeste em João Pessoa',
  description:
    'O PHPeste 2027 reúne a comunidade PHP do Nordeste em João Pessoa (PB) nos dias 8 e 9 de outubro de 2027. Entre na lista e saiba da abertura de ingressos.',
  imageAlt: 'PHPeste 2027, encontro da comunidade PHP do Nordeste em João Pessoa',
  imagePath: '/images/og-phpeste-2027.png',
  locale: 'pt_BR',
  themeColor: 'var(--c-primary)',
  startDate: '2027-10-08',
  endDate: '2027-10-09',
  city: 'João Pessoa',
  region: 'PB',
  country: 'BR',
  organizerName: 'PHP-PB',
  organizerUrl: 'https://php-pb.net',
  firstEdition: '2015',
}

const trimSlash = (url: string) => url.replace(/\/+$/, '')

export function buildJsonLd(siteUrl: string) {
  const base = trimSlash(siteUrl)
  const image = `${base}${SITE.imagePath}`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: `${base}/`,
        name: SITE.name,
        inLanguage: 'pt-BR',
        description: SITE.description,
        publisher: { '@id': `${base}/#organizer` },
      },
      {
        '@type': 'Organization',
        '@id': `${base}/#organizer`,
        name: SITE.organizerName,
        url: SITE.organizerUrl,
        description: 'Comunidade de pessoas desenvolvedoras PHP da Paraíba, organizadora do PHPeste 2027.',
        sameAs: ['https://github.com/php-pb', 'https://x.com/phppb'],
      },
      {
        '@type': 'Event',
        '@id': `${base}/#event`,
        name: SITE.name,
        description: SITE.description,
        url: `${base}/`,
        image: [image],
        startDate: SITE.startDate,
        endDate: SITE.endDate,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        inLanguage: 'pt-BR',
        location: {
          '@type': 'Place',
          name: `${SITE.city} - ${SITE.region}`,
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
