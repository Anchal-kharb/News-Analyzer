import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layers, ChevronRight, Network, ListChecks, ArrowRight, Calendar } from 'lucide-react'
import { WEEKLY_DIGESTS } from '../data/digests'
import { getNewsById } from '../data/news'
import { cx } from '../utils/format'
import MCQ from '../components/MCQ'
import { EmptyState } from '../components/States'

export default function Weekly() {
  const [activeWeek, setActiveWeek] = useState(WEEKLY_DIGESTS[0].week)
  const digest = WEEKLY_DIGESTS.find((d) => d.week === activeWeek) || WEEKLY_DIGESTS[0]
  const articles = digest.articleIds.map(getNewsById).filter(Boolean)
  const quiz = digest.quizIds.map(getNewsById).filter(Boolean).flatMap((a, ai) =>
    a.examInsights.mcqs.map((m, mi) => ({ mcq: m, key: `${a.id}-${ai}-${mi}` })),
  )

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <p className="label-text mb-1">Current Affairs</p>
        <h1 className="section-title">Weekly Digest</h1>
        <p className="mt-2 max-w-2xl text-sm text-smoke">
          Weekly summaries, the most important events, connected topics, a weekly knowledge roadmap and a practice quiz.
        </p>
      </div>

      {/* Week selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {WEEKLY_DIGESTS.map((w) => (
          <button
            key={w.week}
            onClick={() => setActiveWeek(w.week)}
            className={cx(
              'rounded-xl border px-4 py-2.5 text-left transition-all',
              activeWeek === w.week ? 'border-ink bg-ink text-paper' : 'border-line hover:bg-offwhite',
            )}
          >
            <div className="text-sm font-semibold">{w.week}</div>
            <div className={cx('text-xs', activeWeek === w.week ? 'text-paper/70' : 'text-mist')}>
              {w.range}
            </div>
          </button>
        ))}
      </div>

      {/* Summary */}
      <div className="card mb-5 p-5 sm:p-6 bg-offwhite">
        <p className="text-xs font-semibold uppercase tracking-wider text-mist">{digest.range}</p>
        <h2 className="mt-1 font-serif text-xl font-semibold text-ink sm:text-2xl">{digest.headline}</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ListChecks className="h-4 w-4" /> Most important events
            </h3>
            <ul className="mt-2 space-y-1.5">
              {digest.topEvents.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-smoke">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Layers className="h-4 w-4" /> Connected topics
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {digest.connectedTopics.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            <Link to="/knowledge-map" className="btn-ghost mt-4">
              <Network className="h-4 w-4" /> Open weekly roadmap
            </Link>
          </div>
        </div>
      </div>

      {/* Articles */}
      <h3 className="mb-3 text-base font-semibold text-ink">Articles this week</h3>
      {articles.length ? (
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.id}
              to={`/news/${a.id}`}
              className="card card-hover group p-4"
            >
              <p className="text-xs text-mist">{new Date(a.publishedDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
              <p className="mt-2 line-clamp-3 text-sm font-medium leading-snug text-ink">{a.headline}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-smoke group-hover:text-ink">
                Read <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState title="No articles for this week" />
      )}

      {/* Quiz */}
      <h3 className="mb-3 text-base font-semibold text-ink">Weekly practice quiz</h3>
      <div className="space-y-4">
        {quiz.map((q, i) => (
          <MCQ key={q.key} mcq={q.mcq} index={i} />
        ))}
      </div>
    </div>
  )
}
