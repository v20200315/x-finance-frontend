import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useThemeStore, type ThemeMode } from '../stores/theme'

export function useTheme() {
  const store = useThemeStore()
  const { mode } = storeToRefs(store)
  const isDark = computed(() => mode.value === 'dark')

  function setMode(next: ThemeMode) {
    store.setMode(next)
  }

  function toggle() {
    store.toggle()
  }

  return { mode, isDark, setMode, toggle }
}
