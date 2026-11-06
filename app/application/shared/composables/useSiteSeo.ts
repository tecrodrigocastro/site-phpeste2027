import { buildJsonLd, SITE } from '../seo/siteSeo'

// Meta tags, Open Graph, canonical e JSON-LD (WebSite + Organization + Event) da home.
export function useSiteSeo() {
  const siteUrl = String(useRuntimeConfig().public.siteUrl).replace(/\/+$/, '')
  const image = `${siteUrl}${SITE.imagePath}`

  useSeoMeta({
    title: SITE.title,
    description: SITE.description,
    robots: 'index, follow, max-image-preview:large',
    themeColor: SITE.themeColor,
    ogType: 'website',
    ogSiteName: SITE.name,
    ogLocale: SITE.locale,
    ogTitle: SITE.title,
    ogDescription: SITE.description,
    ogUrl: `${siteUrl}/`,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: SITE.imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: SITE.title,
    twitterDescription: SITE.description,
    twitterImage: image,
    twitterImageAlt: SITE.imageAlt,
  })

  useHead({
    link: [{ rel: 'canonical', href: `${siteUrl}/` }],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(buildJsonLd(siteUrl)) }],
  })
}
