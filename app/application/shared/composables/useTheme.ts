export type Theme = 'litoral' | 'sertao'

export const THEME_STORAGE_KEY = 'phpeste-theme'

function isTheme(value: unknown): value is Theme {
  return value === 'litoral' || value === 'sertao'
}

/**
 * Tema visual do site (Litoral | Sertão). O valor vive no atributo
 * `data-theme` do <html>; um script inline no <head> (nuxt.config.ts) já o aplica
 * antes da primeira pintura, então aqui só sincronizamos o estado reativo
 * depois da hidratação (`sync`) e persistimos a escolha (`setTheme`).
 */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'litoral')

  function sync() {
    const current = document.documentElement.getAttribute('data-theme')
    theme.value = isTheme(current) ? current : 'litoral'
  }

  function setTheme(next: Theme) {
    theme.value = next
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Armazenamento bloqueado (modo privado): a troca vale só nesta visita.
    }
  }

  return { theme, setTheme, sync }
}
