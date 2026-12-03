import { buildJsonLd, SITE, SITE_COPY } from '../seo/siteSeo'
import { useLang } from './useLocale'

// Meta tags, Open Graph, canonical, hreflang e JSON-LD (WebSite + Organization + Event)
// da home, no idioma da rota (`/` pt-BR, `/en` inglês).
export function useSiteSeo() {
  const lang = useLang()
  const copy = SITE_COPY[lang]
  const siteUrl = String(useRuntimeConfig().public.siteUrl).replace(/\/+$/, '')
  const image = `${siteUrl}${copy.imagePath}`
  const pageUrl = lang === 'en' ? `${siteUrl}/en` : `${siteUrl}/`

  useSeoMeta({
    title: copy.title,
    description: copy.description,
    robots: 'index, follow, max-image-preview:large',
    themeColor: SITE.themeColor,
    ogType: 'website',
    ogSiteName: SITE.name,
    ogLocale: copy.ogLocale,
    ogLocaleAlternate: lang === 'en' ? 'pt_BR' : 'en_US',
    ogTitle: copy.title,
    ogDescription: copy.description,
    ogUrl: pageUrl,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: copy.imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: copy.title,
    twitterDescription: copy.description,
    twitterImage: image,
    twitterImageAlt: copy.imageAlt,
  })

  useHead({
    htmlAttrs: { lang: copy.inLanguage },
    link: [
      { rel: 'canonical', href: pageUrl },
      { rel: 'alternate', hreflang: 'pt-BR', href: `${siteUrl}/` },
      { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/en` },
      { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}/` },
    ],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(buildJsonLd(siteUrl, lang)) }],
  })
}
