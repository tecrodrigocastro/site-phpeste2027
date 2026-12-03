import { SLOGAN_EN } from '~/application/shared/seo/siteSeo'
import type ptBr from '../pt-br'

// Tradução em inglês. Tipada contra o pt-br: chave faltando ou sobrando quebra o typecheck.
const en: typeof ptBr = {
  logoAlt: 'PHPeste 2027',
  tagline: `${SLOGAN_EN}, in João Pessoa.`,
  socialLabel: 'PHP-PB social networks',
  githubLabel: 'PHP-PB on GitHub',
  xLabel: 'PHP-PB on X',
  whatsappLabel: 'PHP-PB WhatsApp group',
  navTitle: 'Navigation',
  navAbout: 'About',
  navSpeakers: 'Speakers',
  navSchedule: 'Schedule',
  navVenue: 'Venue',
  navSponsors: 'Sponsors',
  navFaq: 'FAQ',
  venueTitle: 'Venue',
  venueCity: 'João Pessoa - PB',
  venueCountry: 'Brazil',
  contactTitle: 'Contact',
  contactEmail: '[CONTACT E-MAIL]',
  communitySite: 'php-pb.net',
  copyright: '© 2027 PHPeste. Made by the community, for the community.',
}

export default en
