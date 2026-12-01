import { Calendar, Clock, ExternalLink, Bookmark, Network, FileText, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, newspaperById, categoryById, cx } from '../utils/format'
import { useSaved } from '../context/SavedContext'

export default function NewsCard({ article, index = 0, compact = false }) {
  const { isSaved, toggleSave } = useSaved()
  const saved = isSaved(article.id)
  const np = newspaperById(article.newspaper)
  const cat = categoryById(article.category)

  return (
    <article
      className="card card-hover flex flex-col p-5 animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 480)}ms` }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-white"
            style={{ background: np.color }}
          >
            {np.short}
          </span>
          <span className="text-smoke">{np.name}</span>
        </div>
        <span className="chip">{cat.name}</span>
      </div>

      <Link to={`/news/${article.id}`} className="group mt-4 block">
        <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-charcoal sm:text-xl">
          {article.headline}
        </h3>
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-mist">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(article.publishedDate)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {article.readTime} min read
        </span>
      </div>

      {!compact && (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-smoke">
          {article.summary}
        </p>
      )}

      <div className="mt-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-mist">Why it matters</p>
        <p className="mt-1 line-clamp-2 text-sm text-smoke">{article.importance}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {article.tags.slice(0, 4).map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <Link
          to={`/news/${article.id}`}
          className="btn-primary flex-1 sm:flex-none"
        >
          Read More
          <ChevronRight className="h-4 w-4" />
        </Link>
        <button
          onClick={() => toggleSave(article.id)}
          className={cx('btn-ghost', saved && 'border-ink bg-offwhite text-ink')}
          aria-pressed={saved}
          title={saved ? 'Saved' : 'Save news'}
        >
          <Bookmark className={cx('h-4 w-4', saved && 'fill-ink')} />
          {saved ? 'Saved' : 'Save'}
        </button>
        <Link to={`/knowledge-map/${article.id}`} className="btn-ghost" title="Explore connections">
          <Network className="h-4 w-4" />
          <span className="hidden sm:inline">Connections</span>
        </Link>
        <Link to={`/news/${article.id}?tab=mcqs`} className="btn-ghost" title="Generate MCQs">
          <FileText className="h-4 w-4" />
          <span className="hidden sm:inline">MCQs</span>
        </Link>
      </div>
    </article>
  )
}
