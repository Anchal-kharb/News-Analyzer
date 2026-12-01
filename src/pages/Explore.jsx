import { useFilters } from '../context/FilterContext'
import FilterPanel from '../components/FilterPanel'
import NewsCard from '../components/NewsCard'
import { LoadingState, EmptyState } from '../components/States'
import { NEWS } from '../data/news'
import { SlidersHorizontal, LayoutGrid } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES } from '../data/config'
import { cx } from '../utils/format'

export default function Explore() {
  const { results, searching } = useFilters()
  const [view, setView] = useState('grid')

  return (
    <div className="container-page py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-text mb-1">Explore</p>
          <h1 className="section-title">News cards</h1>
          <p className="mt-2 max-w-2xl text-sm text-smoke">
            Filter by source, date range, exam track and category. Each card is AI-structured with
            summary, importance, facts, key points, references and tags.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs text-mist">{results.length} of {NEWS.length} articles</span>
          <div className="flex rounded-xl border border-line p-0.5">
            <button
              onClick={() => setView('grid')}
              className={cx('grid h-8 w-8 place-items-center rounded-lg', view === 'grid' ? 'bg-ink text-paper' : 'text-mist hover:text-ink')}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cx('grid h-8 w-8 place-items-center rounded-lg', view === 'list' ? 'bg-ink text-paper' : 'text-mist hover:text-ink')}
              aria-label="List view"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <FilterPanel />

      {/* Quick category chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-mist self-center">Quick filter:</span>
        {CATEGORIES.map((c) => (
          <CategoryChip key={c.id} id={c.id} name={c.name} />
        ))}
      </div>

      <div className="mt-8">
        {searching ? (
          <LoadingState message="Generating AI news cards…" />
        ) : results.length === 0 ? (
          <EmptyState
            title="No articles match your filters"
            message="Try widening the date range, selecting more newspapers, or clearing categories."
          />
        ) : (
          <div className={cx(
            'grid gap-5',
            view === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1',
          )}>
            {results.map((n, i) => (
              <NewsCard key={n.id} article={n} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function CategoryChip({ id, name }) {
  const { filters, update, runSearch } = useFilters()
  const active = filters.categories.includes(id)
  return (
    <button
      onClick={() => {
        update({
          categories: active
            ? filters.categories.filter((c) => c !== id)
            : [...filters.categories, id],
        })
        runSearch()
      }}
      className={cx('chip', active && 'border-ink bg-ink text-paper')}
    >
      {name}
    </button>
  )
}
