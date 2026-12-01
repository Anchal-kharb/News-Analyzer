import { Link } from 'react-router-dom'
import { Bookmark, Network, Notebook, CheckCircle2, ArrowRight, Trash2 } from 'lucide-react'
import { useSaved } from '../context/SavedContext'
import { getNewsById } from '../data/news'
import NewsCard from '../components/NewsCard'
import { EmptyState } from '../components/States'
import { useState } from 'react'

export default function Saved() {
  const { saved, isSaved, toggleSave, toggleMap, notes } = useSaved()
  const [view, setView] = useState('articles')

  const articles = saved.articles.map(getNewsById).filter(Boolean)
  const maps = saved.maps.map(getNewsById).filter(Boolean)
  const noteEntries = Object.entries(notes).filter(([, v]) => v && v.trim())

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <p className="label-text mb-1">Library</p>
        <h1 className="section-title">Saved News</h1>
        <p className="mt-2 max-w-2xl text-sm text-smoke">
          Bookmark articles, save knowledge roadmaps, jot personal notes and track your revision —
          all stored locally in your browser.
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 overflow-x-auto">
        {[
          { id: 'articles', label: 'Articles', count: articles.length, icon: Bookmark },
          { id: 'maps', label: 'Knowledge Maps', count: maps.length, icon: Network },
          { id: 'notes', label: 'Notes', count: noteEntries.length, icon: Notebook },
        ].map((t) => {
          const Icon = t.icon
          const active = view === t.id
          return (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                active ? 'border-ink bg-ink text-paper' : 'border-line text-smoke hover:bg-offwhite'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
              <span className={`rounded-full px-1.5 text-xs ${active ? 'bg-surface/20' : 'bg-offwhite'}`}>
                {t.count}
              </span>
            </button>
          )
        })}
      </div>

      {view === 'articles' && (
        articles.length ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((n, i) => (
              <NewsCard key={n.id} article={n} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No saved articles yet"
            message="Tap the Save button on any news card to add it to your library."
            action={<Link to="/explore" className="btn-primary">Browse news <ArrowRight className="h-4 w-4" /></Link>}
          />
        )
      )}

      {view === 'maps' && (
        maps.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {maps.map((n) => (
              <div key={n.id} className="card card-hover p-5">
                <div className="flex items-center justify-between">
                  <span className="chip">Saved map</span>
                  <button onClick={() => toggleMap(n.id)} className="text-mist hover:text-ink" aria-label="Remove">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="mt-3 font-serif text-base font-semibold leading-snug text-ink">{n.headline}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-smoke">{n.summary}</p>
                <Link to={`/knowledge-map/${n.id}`} className="btn-primary mt-4 w-full">
                  <Network className="h-4 w-4" /> Open map
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No saved maps yet"
            message="From any knowledge map view, save a focused roadmap to revisit it later."
            action={<Link to="/knowledge-map" className="btn-primary">Open Knowledge Map <ArrowRight className="h-4 w-4" /></Link>}
          />
        )
      )}

      {view === 'notes' && (
        noteEntries.length ? (
          <div className="space-y-4">
            {noteEntries.map(([id, text]) => {
              const a = getNewsById(id)
              return (
                <div key={id} className="card p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-mist">Note on</p>
                      <Link to={`/news/${id}`} className="mt-0.5 block font-medium text-ink hover:text-charcoal">
                        {a ? a.headline : id}
                      </Link>
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-charcoal" />
                  </div>
                  <p className="mt-3 whitespace-pre-wrap rounded-xl bg-offwhite p-3.5 text-sm text-smoke">{text}</p>
                </div>
              )
            })}
          </div>
        ) : (
          <EmptyState
            title="No notes yet"
            message="Open any article and use the My Notes panel in the sidebar to jot your thoughts."
            action={<Link to="/explore" className="btn-primary">Start reading <ArrowRight className="h-4 w-4" /></Link>}
          />
        )
      )}
    </div>
  )
}
