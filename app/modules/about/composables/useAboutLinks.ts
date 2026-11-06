import locale from '../locales/pt-br'

export interface AboutLink {
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

// Links externos da seção "Sobre": site da comunidade PHP-PB e site do PHPeste.
export function useAboutLinks(): AboutLink[] {
  return [
    { label: locale.phpPbCta, href: locale.phpPbUrl, variant: 'primary' },
    { label: locale.phpesteCta, href: locale.phpesteUrl, variant: 'secondary' },
  ]
}
