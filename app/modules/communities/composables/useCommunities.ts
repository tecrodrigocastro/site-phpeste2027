import type { Community } from '../types'

// Comunidades parceiras exibidas na seção. A ordem é a do design aprovado.
// Os logos ficam em public/images/communities/.
export function useCommunities() {
  const logo = (file: string) => `/images/communities/${file}.png`

  const communities: Community[] = [
    { id: 'php-com-rapadura', name: 'PHP com Rapadura', logo: logo('php-com-rapadura') },
    { id: 'php-pb', name: 'PHP-PB', logo: logo('php-pb-elefante'), host: true },
    { id: 'php-ba', name: 'PHPBA', logo: logo('php-ba') },
    { id: 'php-pe', name: 'PHPPE', logo: logo('php-pe') },
    { id: 'php-ma', name: 'PHP Maranhão', logo: logo('php-ma') },
    { id: 'php-com-rapadura-2', name: 'PHP com Rapadura', logo: logo('php-com-rapadura-2') },
    { id: 'php-women', name: 'PHP Women', logo: logo('php-women') },
    { id: 'php-rn', name: 'PHPRN', logo: logo('php-rn') },
    { id: 'php-rio', name: 'PHPRio', logo: logo('php-rio') },
    { id: 'php-sp', name: 'PHPSP', logo: logo('php-sp') },
    { id: 'vale-livre', name: 'Comunidade Vale Livre', logo: logo('vale-livre') },
    { id: 'php-rs', name: 'PHPRS', logo: logo('php-rs') },
    { id: 'php-mg', name: 'PHPMG', logo: logo('php-mg') },
    { id: 'php-pi', name: 'PHPPI', logo: logo('php-pi') },
    { id: 'php-manaus', name: 'Comunidade PHP Manaus', logo: logo('php-manaus') },
    { id: 'he4rt-devs', name: 'He4rt Devs', logo: logo('he4rt-devs') },
  ]

  return { communities }
}
