import { Link } from 'react-router-dom'
import { Compass, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-serif text-7xl font-bold text-mist/40">404</p>
      <h1 className="mt-4 font-serif text-2xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-smoke">
        The page you are looking for may have been moved or no longer exists.
      </p>
      <div className="mt-6 flex gap-3">
        <Link to="/" className="btn-primary">
          <Home className="h-4 w-4" /> Dashboard
        </Link>
        <Link to="/explore" className="btn-ghost">
          <Compass className="h-4 w-4" /> Explore News
        </Link>
      </div>
    </div>
  )
}
