import { beforeEach, describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent } from 'vue'
import { THEME_STORAGE_KEY, useTheme } from './useTheme'

async function harness() {
  let api!: ReturnType<typeof useTheme>
  await mountSuspended(
    defineComponent({
      setup() {
        api = useTheme()
        return () => null
      },
    }),
  )
  return api
}

describe('useTheme', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
    localStorage.removeItem(THEME_STORAGE_KEY)
  })

  it('setTheme troca o atributo data-theme e persiste a escolha', async () => {
    const { theme, setTheme } = await harness()
    await setTheme('sertao')
    expect(theme.value).toBe('sertao')
    expect(document.documentElement.getAttribute('data-theme')).toBe('sertao')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('sertao')
  })

  it('sync lê o tema que o script do <head> já aplicou', async () => {
    const { theme, sync } = await harness()
    document.documentElement.setAttribute('data-theme', 'sertao')
    sync()
    expect(theme.value).toBe('sertao')
    document.documentElement.removeAttribute('data-theme')
    sync()
    expect(theme.value).toBe('litoral')
  })
})
