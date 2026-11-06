export type Theme = 'litoral' | 'sertao'

export const THEME_STORAGE_KEY = 'phpeste-theme'

function isTheme(value: unknown): value is Theme {
  return value === 'litoral' || value === 'sertao'
}

let sertaoFonts: Promise<unknown> | null = null

/** As fontes do Sertão só são baixadas quando o tema é usado pela primeira vez. */
export function loadSertaoFonts() {
  sertaoFonts ??= Promise.all([
    import('@fontsource/rubik-dirt/400.css'),
    import('@fontsource/lexend/400.css'),
    import('@fontsource/lexend/500.css'),
    import('@fontsource/lexend/700.css'),
  ]).catch(() => undefined)
  return sertaoFonts
}

/**
 * Tema visual do site (Litoral | Sertão). O valor vive no atributo
 * `data-theme` do <html>; um script inline no <head> (nuxt.config.ts) já o aplica
 * antes da primeira pintura, então aqui só sincronizamos o estado reativo
 * depois da hidratação (`sync`) e persistimos a escolha (`setTheme`).
 *
 * `setTheme(next, origin)` troca com um "líquido" que se expande a partir de
 * `origin` (View Transitions API). Sem suporte, ou com `prefers-reduced-motion`,
 * a troca é instantânea.
 */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'litoral')

  function sync() {
    const current = document.documentElement.getAttribute('data-theme')
    theme.value = isTheme(current) ? current : 'litoral'
    if (theme.value === 'sertao') void loadSertaoFonts()
  }

  function commit(next: Theme) {
    theme.value = next
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Armazenamento bloqueado (modo privado): a troca vale só nesta visita.
    }
  }

  async function setTheme(next: Theme, origin?: { x: number; y: number }) {
    if (next === theme.value) return
    if (next === 'sertao') await loadSertaoFonts()

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> }
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduced) {
      commit(next)
      return
    }

    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? 0
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const transition = doc.startViewTransition(() => commit(next))
    try {
      await transition.ready
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    } catch {
      // Transição cancelada: o tema já foi aplicado pelo callback.
    }
  }

  return { theme, setTheme, sync }
}
