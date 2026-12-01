import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, ChevronRight, Newspaper, ListChecks, ArrowRight } from 'lucide-react'
import { DAILY_DIGESTS, getDailyArticles } from '../data/digests'
import { NEWS } from '../data/news'
import { NEWSPAPERS } from '../data/config'
import { formatDate, newspaperById, categoryById, cx } from '../utils/format'
import NewsCard from '../components/NewsCard'

export default function Daily() {
  const [selectedDate, setSelectedDate] = useState(DAILY_DIGESTS[0].date)
  const [npFilter, setNpFilter] = useState('all')

  const digest = DAILY_DIGESTS.find((d) => d.date === selectedDate)
  const articles = (digest?.articleIds || [])
    .map((id) => NEWS.find((n) => n.id === id))
    .filter(Boolean)
    .filter((n) => npFilter === 'all' || n.newspaper === npFilter)

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <p className="label-text mb-1">Current Affairs</p>
        <h1 className="section-title">Daily Current Affairs</h1>
        <p className="mt-2 max-w-2xl text-sm text-smoke">
          Date-wise news, newspaper-wise filtering, important news of the day and daily revision points.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Date list */}
        <aside className="space-y-4">
          <div className="card p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Calendar className="h-4 w-4" /> Dates
            </h3>
            <ul className="mt-3 space-y-1">
              {DAILY_DIGESTS.map((d) => (
                <li key={d.date}>
                  <button
                    onClick={() => setSelectedDate(d.date)}
                    className={cx(
                      'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors',
                      selectedDate === d.date ? 'bg-ink text-paper' : 'text-smoke hover:bg-offwhite',
                    )}
                  >
                    <span className="font-medium">{formatDate(d.date)}</span>
                    <span className={cx('text-xs', selectedDate === d.date ? 'text-paper/70' : 'text-mist')}>
                      {d.articleIds.length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Newspaper className="h-4 w-4" /> Filter by source
            </h3>
            <ul className="mt-3 space-y-1">
              <li>
                <button
                  onClick={() => setNpFilter('all')}
                  className={cx(
                    'w-full rounded-lg px-3 py-2 text-left text-sm transition-colors',
                    npFilter === 'all' ? 'bg-offwhite text-ink font-medium' : 'text-smoke hover:bg-offwhite',
                  )}
                >
                  All newspapers
                </button>
              </li>
              {NEWSPAPERS.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => setNpFilter(n.id)}
                    className={cx(
                      'w-full rounded-lg px-3 py-2 text-left text-sm transition-colors',
                      npFilter === n.id ? 'bg-offwhite text-ink font-medium' : 'text-smoke hover:bg-offwhite',
                    )}
                  >
                    {n.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main */}
        <div>
          {digest && (
            <>
              <div className="card mb-5 p-5 bg-offwhite">
                <p className="text-xs font-semibold uppercase tracking-wider text-mist">{formatDate(digest.date)}</p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-ink">{digest.headline}</h2>
                <div className="mt-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <ListChecks className="h-4 w-4" /> Daily revision points
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {digest.revisionPoints.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-smoke">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {articles.length ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {articles.map((n, i) => (
                    <NewsCard key={n.id} article={n} index={i} />
                  ))}
                </div>
              ) : (
                <p className="card p-8 text-center text-sm text-mist">
                  No articles from this newspaper on {formatDate(digest.date)}.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
