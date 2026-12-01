import { Link } from 'react-router-dom'
import { User, Target, Bookmark, CheckCircle2, GraduationCap, Settings, Bell, BookOpen, Award, ArrowRight } from 'lucide-react'
import { useSaved } from '../context/SavedContext'
import { useFilters } from '../context/FilterContext'
import { NEWS } from '../data/news'
import { EXAMS } from '../data/config'

export default function Profile() {
  const { saved } = useSaved()
  const { filters } = useFilters()
  const exam = EXAMS.find((e) => e.id === filters.exam) || EXAMS[0]

  const stats = [
    { icon: Bookmark, label: 'Saved articles', value: saved.articles.length },
    { icon: CheckCircle2, label: 'Topics completed', value: saved.completed.length },
    { icon: Target, label: 'Exam track', value: exam.name },
    { icon: Award, label: 'MCQs available', value: NEWS.reduce((s, n) => s + n.examInsights.mcqs.length, 0) },
  ]

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <p className="label-text mb-1">Account</p>
        <h1 className="section-title">Profile</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Profile card */}
        <aside className="space-y-5">
          <div className="card p-6 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-ink text-2xl font-bold text-paper">
              AK
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink">Aspirant Kumar</h2>
            <p className="mt-0.5 text-sm text-smoke">UPSC CSE · 2026 batch</p>
            <span className="chip mx-auto mt-3">
              <GraduationCap className="h-3.5 w-3.5" /> {exam.full}
            </span>
            <div className="mt-5 flex gap-2">
              <button className="btn-ghost flex-1 text-xs">
                <Settings className="h-3.5 w-3.5" /> Settings
              </button>
              <button className="btn-ghost flex-1 text-xs">
                <Bell className="h-3.5 w-3.5" /> Alerts
              </button>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink">Quick links</h3>
            <ul className="mt-3 space-y-1.5">
              {[
                { to: '/saved', label: 'Saved news', icon: Bookmark },
                { to: '/preparation', label: 'My preparation', icon: Target },
                { to: '/daily', label: 'Daily current affairs', icon: BookOpen },
                { to: '/knowledge-map', label: 'Knowledge map', icon: Target },
              ].map((l) => {
                const Icon = l.icon
                return (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-smoke transition-colors hover:bg-offwhite hover:text-ink"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-4 w-4" /> {l.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        {/* Stats + activity */}
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="card p-5">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-offwhite text-charcoal">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-mist">{s.label}</p>
                  <p className="mt-1 font-serif text-xl font-semibold text-ink">{s.value}</p>
                </div>
              )
            })}
          </div>

          <div className="card p-6">
            <h3 className="text-base font-semibold text-ink">Recent activity</h3>
            <ul className="mt-4 space-y-3">
              {saved.articles.slice(-5).reverse().map((id) => {
                const a = NEWS.find((n) => n.id === id)
                if (!a) return null
                return (
                  <li key={id} className="flex items-center justify-between gap-3 rounded-xl border border-line p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{a.headline}</p>
                      <p className="mt-0.5 text-xs text-mist">Saved · {a.category}</p>
                    </div>
                    <Link to={`/news/${id}`} className="text-xs font-medium text-smoke hover:text-ink">
                      Open
                    </Link>
                  </li>
                )
              })}
              {saved.articles.length === 0 && (
                <li className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-mist">
                  No recent activity. Start by saving an article.
                </li>
              )}
            </ul>
          </div>

          <div className="card p-6">
            <h3 className="text-base font-semibold text-ink">Study preferences</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="label-text">Selected exam</p>
                <p className="text-sm font-medium text-ink">{exam.full}</p>
              </div>
              <div>
                <p className="label-text">Focus</p>
                <p className="text-sm font-medium text-ink">{exam.focus}</p>
              </div>
              <div>
                <p className="label-text">Notifications</p>
                <p className="text-sm font-medium text-ink">Daily 7:00 AM</p>
              </div>
              <div>
                <p className="label-text">Theme</p>
                <p className="text-sm font-medium text-ink">Editorial Light</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
