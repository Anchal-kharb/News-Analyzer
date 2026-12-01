import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Calendar, Clock, ExternalLink, Bookmark, Network, FileText,
  Newspaper, Tag, Lightbulb, BookOpen, ListChecks, HelpCircle, ScrollText,
  CheckCircle2, Circle, Link2, ChevronRight,
} from 'lucide-react'
import { getNewsById, getRelatedNews } from '../data/news'
import { formatDate, newspaperById, categoryById, cx } from '../utils/format'
import { useSaved } from '../context/SavedContext'
import { useFilters } from '../context/FilterContext'
import MCQ from '../components/MCQ'
import { EmptyState } from '../components/States'
import { EXAMS } from '../data/config'

const TABS = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'insights', label: 'Exam Insights', icon: ListChecks },
  { id: 'mcqs', label: 'MCQs', icon: HelpCircle },
  { id: 'connections', label: 'Connections', icon: Network },
]

export default function NewsDetail() {
  const { id } = useParams()
  const [search, setSearch] = useSearchParams()
  const article = getNewsById(id)
  const { isSaved, toggleSave, setNote, notes } = useSaved()
  const { filters } = useFilters()
  const navigate = useNavigate()

  if (!article) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Article not found"
          message="This article may have been archived. Try exploring the full list."
          action={<Link to="/explore" className="btn-primary">Back to Explore</Link>}
        />
      </div>
    )
  }

  const tab = search.get('tab') || 'overview'
  const setTab = (t) => setSearch({ tab: t })
  const np = newspaperById(article.newspaper)
  const cat = categoryById(article.category)
  const related = getRelatedNews(article)
  const saved = isSaved(article.id)
  const exam = EXAMS.find((e) => e.id === filters.exam)
  const note = notes[id] || ''

  return (
    <div className="container-page py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-smoke hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <header className="card overflow-hidden">
        <div className="border-b border-line bg-offwhite p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-white"
              style={{ background: np.color }}
            >
              <Newspaper className="h-3 w-3" /> {np.name}
            </span>
            <span className="chip">{cat.name}</span>
            <span className="inline-flex items-center gap-1.5 text-mist">
              <Calendar className="h-3.5 w-3.5" /> {formatDate(article.publishedDate)}
            </span>
            <span className="inline-flex items-center gap-1.5 text-mist">
              <Clock className="h-3.5 w-3.5" /> {article.readTime} min read
            </span>
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
            {article.headline}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button onClick={() => toggleSave(article.id)} className={cx('btn-primary', saved && 'bg-charcoal')}>
              <Bookmark className={cx('h-4 w-4', saved && 'fill-paper')} />
              {saved ? 'Saved' : 'Save News'}
            </button>
            <Link to={`/knowledge-map/${article.id}`} className="btn-ghost">
              <Network className="h-4 w-4" /> Explore Connections
            </Link>
            <button onClick={() => setTab('mcqs')} className="btn-ghost">
              <FileText className="h-4 w-4" /> Generate MCQs
            </button>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <ExternalLink className="h-4 w-4" /> Source
            </a>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-line p-2">
          {TABS.map((t) => {
            const Icon = t.icon
            const active = tab === t.id
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cx(
                  'flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active ? 'bg-ink text-paper' : 'text-smoke hover:bg-offwhite',
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            )
          })}
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {tab === 'overview' && <Overview article={article} />}
          {tab === 'insights' && <Insights article={article} exam={exam} />}
          {tab === 'mcqs' && <Mcqs article={article} />}
          {tab === 'connections' && (
            <Connections article={article} related={related} />
          )}
        </div>

        <aside className="space-y-5">
          <div className="card p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <ScrollText className="h-4 w-4" /> References
            </h3>
            <ul className="mt-3 space-y-2">
              {article.references.map((r, i) => (
                <li key={i} className="rounded-lg border border-line p-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-mist">{r.type}</p>
                  <p className="mt-0.5 text-sm text-ink">{r.label}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Tag className="h-4 w-4" /> Tags & Keywords
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <FileText className="h-4 w-4" /> My Notes
            </h3>
            <textarea
              value={note}
              onChange={(e) => setNote(article.id, e.target.value)}
              placeholder="Write your own notes for this article…"
              className="input-field mt-3 min-h-[120px] resize-y"
            />
            <p className="mt-2 text-xs text-mist">Notes are saved locally to your browser.</p>
          </div>

          {related.length > 0 && (
            <div className="card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Link2 className="h-4 w-4" /> Previous related news
              </h3>
              <ul className="mt-3 space-y-2">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      to={`/news/${r.id}`}
                      className="group flex items-start justify-between gap-2 rounded-lg border border-line p-2.5 text-sm transition-colors hover:bg-offwhite"
                    >
                      <span className="font-medium leading-snug text-ink">{r.headline}</span>
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-mist transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

function Section({ title, icon: Icon, children, accent = false }) {
  return (
    <section className={cx('card p-5 sm:p-6', accent && 'bg-offwhite')}>
      <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
        {Icon && <Icon className="h-4 w-4" />}
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

function Overview({ article }) {
  return (
    <div className="space-y-5">
      <Section title="Summary" icon={BookOpen} accent>
        <p className="text-sm leading-relaxed text-smoke">{article.summary}</p>
      </Section>

      <Section title="Why is this news important?" icon={Lightbulb}>
        <p className="text-sm leading-relaxed text-smoke">{article.importance}</p>
      </Section>

      <Section title="Important facts & figures" icon={ListChecks}>
        <ul className="space-y-2">
          {article.facts.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-smoke">
              <Circle className="mt-1.5 h-1.5 w-1.5 shrink-0 fill-ink text-ink" />
              {f}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Key points for competitive exams" icon={CheckCircle2}>
        <ul className="space-y-2">
          {article.keyPoints.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-smoke">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" />
              {f}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

function Insights({ article, exam }) {
  const e = article.examInsights
  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6 bg-offwhite">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">Exam Insights Engine</h2>
          <span className="chip-solid">{exam?.name || 'UPSC'}</span>
        </div>
        <p className="mt-2 text-sm text-smoke">
          AI-generated exam-oriented content tuned to the <strong>{exam?.full || 'UPSC CSE'}</strong> syllabus
          ({exam?.focus || 'Prelims + Mains'}).
        </p>
      </div>

      <Section title="Prelims-focused points" icon={ListChecks}>
        <ul className="space-y-2">
          {e.prelims.map((p, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-smoke">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-[10px] font-bold text-paper">
                {i + 1}
              </span>
              {p}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Mains-focused analysis" icon={BookOpen} accent>
        <p className="text-sm leading-relaxed text-smoke">{e.mains}</p>
      </Section>

      <Section title="Static GK connections" icon={Link2}>
        <ul className="space-y-2">
          {e.staticGk.map((s, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-smoke">
              <Circle className="mt-1.5 h-1.5 w-1.5 shrink-0 fill-ink text-ink" />
              {s}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Important definitions" icon={ScrollText}>
        <dl className="space-y-3">
          {e.definitions.map((d, i) => (
            <div key={i} className="rounded-xl border border-line p-3.5">
              <dt className="text-sm font-semibold text-ink">{d.term}</dt>
              <dd className="mt-1 text-sm text-smoke">{d.meaning}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Descriptive questions (Mains)" icon={FileText} accent>
        <ol className="space-y-3">
          {e.descriptive.map((q, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-paper">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-smoke">{q}</p>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  )
}

function Mcqs({ article }) {
  const e = article.examInsights
  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6 bg-offwhite">
        <h2 className="text-base font-semibold text-ink">Practice MCQs</h2>
        <p className="mt-2 text-sm text-smoke">
          {e.mcqs.length} questions generated from this article. Choose an option to reveal the answer and explanation.
        </p>
      </div>
      {e.mcqs.map((m, i) => (
        <MCQ key={i} mcq={m} index={i} />
      ))}
    </div>
  )
}

function Connections({ article, related }) {
  return (
    <div className="space-y-5">
      <div className="card p-5 sm:p-6 bg-offwhite">
        <h2 className="text-base font-semibold text-ink">Connections</h2>
        <p className="mt-2 text-sm text-smoke">
          Open the interactive knowledge map to explore how this article links to concepts,
          organisations, policies and other news.
        </p>
        <Link to={`/knowledge-map/${article.id}`} className="btn-primary mt-4">
          <Network className="h-4 w-4" /> Open Knowledge Map
        </Link>
      </div>

      <Section title="Related articles from previous days" icon={Link2}>
        {related.length ? (
          <ul className="space-y-2.5">
            {related.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/news/${r.id}`}
                  className="group flex items-center justify-between rounded-xl border border-line p-3.5 transition-colors hover:bg-offwhite"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{r.headline}</p>
                    <p className="mt-0.5 text-xs text-mist">
                      {newspaperById(r.newspaper).name} · {formatDate(r.publishedDate)}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-mist transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-mist">No directly related articles in the dataset.</p>
        )}
      </Section>
    </div>
  )
}
