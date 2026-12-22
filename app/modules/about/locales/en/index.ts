import { SLOGAN_EN } from '~/application/shared/seo/siteSeo'
import type ptBr from '../pt-br'

// Tradução em inglês. Tipada contra o pt-br: chave faltando ou sobrando quebra o typecheck.
const en: typeof ptBr = {
  eyebrow: 'About the event',
  titleBefore: 'More community,',
  titleAccent: 'new horizons',
  paragraphIntro:
    `${SLOGAN_EN}, built by the PHP community. In 2027 we meet in João Pessoa to share knowledge, strengthen our network and have an incredible experience in one of the most special places in Brazil.`,
  firstEditionBefore: 'The very first PHPeste happened right here in João Pessoa, in',
  firstEditionYear: '2015',
  firstEditionMiddle: '. After',
  firstEditionYears: '11 years',
  firstEditionAfter: ', we are bringing the event back home.',
  paragraphHost:
    'Every year a different community hosts the event. In 2027, PHP-PB opens its doors: it has been connecting PHP developers in Paraíba since 2012.',
  phpPbCta: 'Meet PHP-PB',
  phpPbUrl: 'https://php-pb.net',
  phpesteCta: 'Meet PHPeste',
  phpesteUrl: 'https://phpeste.dev',
  postcardCaption: 'Greetings from João Pessoa',
  stampText: 'PHPESTE · 2027 · PARAÍBA ·',
}

export default en
