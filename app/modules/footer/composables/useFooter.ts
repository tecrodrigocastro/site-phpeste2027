import type { FooterLink, FooterSocial } from '../types'
import locale from '../locales/pt-br'

export function useFooter() {
  const navLinks: FooterLink[] = [
    { label: locale.navAbout, href: '#sobre' },
    { label: locale.navSpeakers, href: '#palestrantes' },
    { label: locale.navSchedule, href: '#programacao' },
    { label: locale.navVenue, href: '#local' },
    { label: locale.navSponsors, href: '#patrocinio' },
    { label: locale.navFaq, href: '#faq' },
  ]

  const socials: FooterSocial[] = [
    { id: 'github', label: locale.githubLabel, href: 'https://github.com/php-pb' },
    { id: 'x', label: locale.xLabel, href: 'https://x.com/phppb' },
    { id: 'whatsapp', label: locale.whatsappLabel, href: '#contato' },
  ]

  return { navLinks, socials, communityUrl: 'https://php-pb.net' }
}
