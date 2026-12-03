import { SLOGAN_EN } from '~/application/shared/seo/siteSeo'
import type ptBr from '../pt-br'

// Tradução em inglês. Tipada contra o pt-br: chave faltando ou sobrando quebra o typecheck.
const en: typeof ptBr = {
  logoAlt: 'PHPeste 2027 João Pessoa',
  homeLabel: 'PHPeste 2027 — home',
  mainNavLabel: 'Main',
  mobileNavLabel: 'Mobile menu',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  navAbout: 'About',
  navSpeakers: 'Speakers',
  navSchedule: 'Schedule',
  navVenue: 'Venue',
  navSponsors: 'Sponsors',
  navFaq: 'FAQ',
  themeLabel: 'Site theme',
  themeLitoral: 'Coast',
  themeSertao: 'Sertão',
  languageLabel: 'Language',
  notifyMe: 'Notify me',
  presents: 'PHP-PB presents',
  titleBefore: 'A',
  titleAccent: 'sea',
  titleAfter: 'of',
  titleEnd: 'technology',
  description:
    `${SLOGAN_EN}. PHPeste 2027 comes to João Pessoa with great content, connections and the unique energy of our coastline.`,
  dateTitle: 'October 8–9',
  dateSubtitle: '2027',
  placeTitle: 'João Pessoa - PB',
  placeSubtitle: 'Sun, code and good people',
  discoverEvent: 'Explore the event',
  monumentAlt: 'Illustration of an architectural landmark of João Pessoa',
}

export default en
