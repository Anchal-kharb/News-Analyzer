import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, X, Search, Newspaper, GraduationCap, Tag, Sparkles } from 'lucide-react'
import { NEWSPAPERS, EXAMS, CATEGORIES } from '../data/config'
import { useFilters } from '../context/FilterContext'
import { cx } from '../utils/format'

function Dropdown({ icon: Icon, value, placeholder, options, multi, selected, onToggle, onClear }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const display = value || placeholder

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="input-field flex items-center justify-between text-left"
      >
        <span className="flex items-center gap-2 truncate">
          {Icon && <Icon className="h-4 w-4 shrink-0 text-mist" />}
          <span className={cx('truncate', !value && 'text-mist')}>{display}</span>
        </span>
        <ChevronDown className={cx('h-4 w-4 shrink-0 text-mist transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute z-30 mt-2 w-full rounded-xl border border-line bg-surface p-1.5 shadow-lift animate-fade-in">
          <div className="max-h-64 overflow-auto rounded-lg">
            {options.map((opt) => {
              const sel = multi ? selected.includes(opt.id) : false
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onToggle(opt.id)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-offwhite"
                >
                  <span>
                    <span className="block font-medium text-ink">{opt.name}</span>
                    {opt.full && <span className="block text-xs text-mist">{opt.full}</span>}
                    {opt.count != null && <span className="block text-xs text-mist">{opt.count} articles</span>}
                  </span>
                  {sel && <Check className="h-4 w-4 text-ink" />}
                </button>
              )
            })}
          </div>
          {multi && selected.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="mt-1 w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-smoke hover:bg-offwhite"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function FilterPanel({ onSearch }) {
  const { filters, update, runSearch, searching, counts, reset } = useFilters()

  const toggleNewspaper = (id) =>
    update({
      newspapers: filters.newspapers.includes(id)
        ? filters.newspapers.filter((n) => n !== id)
        : [...filters.newspapers, id],
    })

  const toggleCategory = (id) =>
    update({
      categories: filters.categories.includes(id)
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    })

  const handleSearch = () => {
    runSearch()
    onSearch?.()
  }

  const npLabel = filters.newspapers.length
    ? `${filters.newspapers.length} selected`
    : 'All newspapers'
  const catLabel = filters.categories.length
    ? `${filters.categories.length} selected`
    : 'All categories'
  const exam = EXAMS.find((e) => e.id === filters.exam)

  const activeCount =
    filters.newspapers.length +
    filters.categories.length +
    (filters.startDate ? 1 : 0) +
    (filters.endDate ? 1 : 0) +
    (filters.query ? 1 : 0)

  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink">News Selection Panel</h2>
          <p className="mt-0.5 text-sm text-smoke">
            Choose sources, dates, exam and topics — the AI generates structured news cards.
          </p>
        </div>
        {activeCount > 0 && (
          <button onClick={reset} className="text-xs font-medium text-smoke hover:text-ink">
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="label-text">Newspapers</label>
          <Dropdown
            icon={Newspaper}
            value={npLabel}
            placeholder="All newspapers"
            options={counts.byNewspaper}
            multi
            selected={filters.newspapers}
            onToggle={toggleNewspaper}
            onClear={() => update({ newspapers: [] })}
          />
        </div>

        <div>
          <label className="label-text">Start Date</label>
          <input
            type="date"
            value={filters.startDate}
            max={filters.endDate || '2026-11-24'}
            onChange={(e) => update({ startDate: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-text">End Date</label>
          <input
            type="date"
            value={filters.endDate}
            min={filters.startDate || ''}
            max="2026-11-24"
            onChange={(e) => update({ endDate: e.target.value })}
            className="input-field"
          />
        </div>

        <div>
          <label className="label-text">Exam Target</label>
          <Dropdown
            icon={GraduationCap}
            value={exam?.name}
            placeholder="Select exam"
            options={EXAMS}
            onToggle={(id) => update({ exam: id })}
          />
        </div>

        <div>
          <label className="label-text">Categories</label>
          <Dropdown
            icon={Tag}
            value={catLabel}
            placeholder="All categories"
            options={counts.byCategory}
            multi
            selected={filters.categories}
            onToggle={toggleCategory}
            onClear={() => update({ categories: [] })}
          />
        </div>

        <div>
          <label className="label-text">Keyword</label>
          <input
            type="text"
            placeholder="e.g. climate, RBI, GST..."
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      {activeCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-mist">Active:</span>
          {filters.newspapers.map((id) => (
            <span key={id} className="chip-solid">
              {NEWSPAPERS.find((n) => n.id === id)?.name}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleNewspaper(id)} />
            </span>
          ))}
          {filters.categories.map((id) => (
            <span key={id} className="chip-solid">
              {CATEGORIES.find((c) => c.id === id)?.name}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleCategory(id)} />
            </span>
          ))}
          {filters.startDate && <span className="chip">From {filters.startDate}</span>}
          {filters.endDate && <span className="chip">To {filters.endDate}</span>}
        </div>
      )}

      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-mist">
          AI pipeline: source selection → fetch → summary → key points → relationship graph → exam insights.
        </p>
        <button onClick={handleSearch} disabled={searching} className="btn-primary">
          {searching ? (
            <>
              <Sparkles className="h-4 w-4 animate-pulse-soft" />
              Generating…
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              Generate News Cards
            </>
          )}
        </button>
      </div>
    </section>
  )
}
