import { useLocale } from '@/application/shared/composables/useLocale'

export interface AboutLink {
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

// Links externos da seção "Sobre": site da comunidade PHP-PB e site do PHPeste.
export function useAboutLinks(): AboutLink[] {
  const locale = useLocale('about')
  return [
    { label: locale.phpPbCta, href: locale.phpPbUrl, variant: 'primary' },
    { label: locale.phpesteCta, href: locale.phpesteUrl, variant: 'secondary' },
  ]
}
