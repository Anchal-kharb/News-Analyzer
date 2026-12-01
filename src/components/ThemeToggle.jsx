import { useState, useRef, useEffect } from 'react'
import { Sun, Moon, Eye, ChevronDown, Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { cx } from '../utils/format'

export default function ThemeToggle({ compact = false }) {
  const { theme, setTheme, themes } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const active = themes.find((t) => t.id === theme) || themes[0]
  const ActiveIcon = active.icon

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  if (compact) {
    // Segmented control — used on wider screens
    return (
      <div className="flex items-center rounded-xl border border-line bg-surface p-0.5">
        {themes.map((t) => {
          const Icon = t.icon
          const on = theme === t.id
          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              aria-label={t.label}
              aria-pressed={on}
              title={t.label}
              className={cx(
                'grid h-8 w-8 place-items-center rounded-lg transition-colors',
                on ? 'bg-ink text-paper' : 'text-mist hover:text-ink hover:bg-offwhite',
              )}
            >
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </div>
    )
  }

  // Dropdown — used on mobile / narrow screens
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-offwhite"
        aria-label="Theme mode"
      >
        <ActiveIcon className="h-4 w-4" />
        <span className="hidden sm:inline">{active.short}</span>
        <ChevronDown className={cx('h-3.5 w-3.5 text-mist transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-48 rounded-xl border border-line bg-surface p-1.5 shadow-lift animate-fade-in">
          {themes.map((t) => {
            const Icon = t.icon
            const on = theme === t.id
            return (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id)
                  setOpen(false)
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-offwhite"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-smoke" />
                  <span className={cx('font-medium', on ? 'text-ink' : 'text-smoke')}>{t.label}</span>
                </span>
                {on && <Check className="h-4 w-4 text-ink" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
