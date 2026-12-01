import { NavLink, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { LayoutDashboard, Compass, Network, Bookmark, GraduationCap, User, Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/explore', label: 'Explore News', icon: Compass },
  { to: '/knowledge-map', label: 'Knowledge Map', icon: Network },
  { to: '/saved', label: 'Saved News', icon: Bookmark },
  { to: '/preparation', label: 'My Preparation', icon: GraduationCap },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [loc.pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" aria-label="News Analyzer home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link flex items-center gap-2 ${isActive ? 'nav-link-active' : ''}`
                  }
                >
                  <Icon className="h-4 w-4" strokeWidth={2} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ThemeToggle compact />
            </div>
            <div className="block sm:hidden">
              <ThemeToggle />
            </div>
            <Link
              to="/profile"
              className="hidden items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-offwhite sm:flex"
            >
              <div className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-bold text-paper">
                AK
              </div>
              <span className="hidden lg:inline">Profile</span>
              <User className="h-4 w-4 lg:hidden" />
            </Link>
            <button
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-ink md:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-surface md:hidden" aria-label="Mobile">
          <nav className="container-page flex flex-col gap-1 py-3">
            {NAV.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-offwhite text-ink' : 'text-smoke hover:bg-offwhite'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
            <NavLink
              to="/profile"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-smoke hover:bg-offwhite"
            >
              <User className="h-4 w-4" /> Profile
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
