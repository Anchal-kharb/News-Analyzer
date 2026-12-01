import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { Sun, Moon, Eye } from 'lucide-react'

const ThemeContext = createContext(null)

const STORAGE_KEY = 'newsanalyzer:theme'

export const THEMES = [
  { id: 'day', label: 'Day', short: 'Day', icon: Sun, color: '#000000' },
  { id: 'eye', label: 'Eye Protection', short: 'Eye', icon: Eye, color: '#4D4D4D' },
  { id: 'dark', label: 'Dark', short: 'Dark', icon: Moon, color: '#FFFFFF' },
]

const META_COLORS = { day: '#FFFFFF', dark: '#000000', eye: '#F5ECD8' }

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'day'
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return THEMES.some((t) => t.id === saved) ? saved : 'day'
    } catch {
      return 'day'
    }
  })

  const setTheme = useCallback((id) => {
    setThemeState(id)
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* ignore */
    }
    document.documentElement.dataset.theme = id
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', META_COLORS[id] || '#FFFFFF')
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', META_COLORS[theme] || '#FFFFFF')
  }, [theme])

  const value = { theme, setTheme, themes: THEMES }
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
