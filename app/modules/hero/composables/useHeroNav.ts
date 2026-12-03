import { ref } from 'vue'
import { useLocale } from '@/application/shared/composables/useLocale'

export interface HeroNavLink {
  href: string
  label: string
}

// Estado local do menu móvel (burger) — não é estado global, então fica aqui
// e não em um store Pinia. Ver docs/ARCHITECTURE.md, "Global state".
export function useHeroNav() {
  const locale = useLocale('hero')
  const menuOpen = ref(false)

  const links: HeroNavLink[] = [
    { href: '#sobre', label: locale.navAbout },
    { href: '#palestrantes', label: locale.navSpeakers },
    { href: '#programacao', label: locale.navSchedule },
    { href: '#local', label: locale.navVenue },
    { href: '#patrocinio', label: locale.navSponsors },
    { href: '#faq', label: locale.navFaq },
  ]

  function toggleMenu() {
    menuOpen.value = !menuOpen.value
  }

  function closeMenu() {
    menuOpen.value = false
  }

  return { menuOpen, links, toggleMenu, closeMenu }
}
