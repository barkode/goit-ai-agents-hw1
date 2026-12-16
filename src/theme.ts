import { useEffect, useLayoutEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// The starting theme is chosen once, by the inline script in index.html
// (saved theme, else the operating system theme). React reads the result
// from the "dark" class on <html>, so the logic lives in one place.
const STORAGE_KEY = 'theme'

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

function readAppliedTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // localStorage is blocked: the theme still switches, but is not remembered.
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readAppliedTheme)

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Follow a theme change made in another tab of the same site.
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY && isTheme(event.newValue)) {
        setTheme(event.newValue)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    saveTheme(next)
  }

  return { theme, toggleTheme }
}
