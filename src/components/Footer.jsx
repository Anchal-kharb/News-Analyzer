import { Link } from 'react-router-dom'
import Logo from './Logo'
import { NEWSPAPERS, EXAMS, CATEGORIES } from '../data/config'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-offwhite">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-sm text-smoke">
              An AI-powered current affairs intelligence platform turning everyday newspaper
              reading into connected, exam-ready knowledge.
            </p>
          </div>

          <div>
            <h4 className="label-text">Platform</h4>
            <ul className="space-y-2 text-sm text-smoke">
              <li><Link to="/" className="hover:text-ink">Dashboard</Link></li>
              <li><Link to="/explore" className="hover:text-ink">Explore News</Link></li>
              <li><Link to="/knowledge-map" className="hover:text-ink">Knowledge Map</Link></li>
              <li><Link to="/daily" className="hover:text-ink">Daily Current Affairs</Link></li>
              <li><Link to="/weekly" className="hover:text-ink">Weekly Digest</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="label-text">Sources</h4>
            <ul className="space-y-2 text-sm text-smoke">
              {NEWSPAPERS.slice(0, 5).map((n) => (
                <li key={n.id}>{n.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label-text">Exam Tracks</h4>
            <ul className="space-y-2 text-sm text-smoke">
              {EXAMS.slice(0, 5).map((e) => (
                <li key={e.id}>{e.name} — {e.full}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-mist sm:flex-row sm:items-center">
          <p>© 2026 News Analyzer Intelligence Labs. Built for aspirants. Sample data for demonstration.</p>
          <div className="flex gap-5">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Source Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
