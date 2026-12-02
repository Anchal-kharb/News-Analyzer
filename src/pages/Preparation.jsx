import { Link } from 'react-router-dom'
import { GraduationCap, CheckCircle2, Circle, TrendingUp, Target, Award, BookOpen, ArrowRight, ListChecks } from 'lucide-react'
import { EXAMS } from '../data/config'
import { NEWS } from '../data/news'
import { useSaved } from '../context/SavedContext'
import { useFilters } from '../context/FilterContext'
import { cx } from '../utils/format'
import MCQ from '../components/MCQ'
import { useState } from 'react'

export default function Preparation() {
  const { filters, update } = useFilters()
  const { saved, isCompleted, toggleComplete, isSaved } = useSaved()
  const [showQuiz, setShowQuiz] = useState(false)

  const exam = EXAMS.find((e) => e.id === filters.exam) || EXAMS[0]
  const allMcqs = NEWS.flatMap((n) =>
    n.examInsights.mcqs.map((m, i) => ({ mcq: m, article: n, key: `${n.id}-${i}` })),
  )
  // Show a rotating set of 5
  const quizSet = allMcqs.slice(0, 5)

  const totalArticles = NEWS.length
  const completedCount = saved.completed.length
  const savedCount = saved.articles.length
  const progress = Math.round((completedCount / totalArticles) * 100)

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <p className="label-text mb-1">Personal</p>
        <h1 className="section-title">My Preparation</h1>
        <p className="mt-2 max-w-2xl text-sm text-smoke">
          Choose your exam track, mark topics complete, attempt the practice quiz and track your revision progress.
        </p>
      </div>

      {/* Exam tracks */}
      <section className="mb-8">
        <h2 className="mb-4 text-base font-semibold text-ink">Exam tracks</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXAMS.map((e) => {
            const active = filters.exam === e.id
            return (
              <button
                key={e.id}
                onClick={() => update({ exam: e.id })}
                className={cx(
                  'card card-hover p-5 text-left transition-all',
                  active && 'border-ink ring-2 ring-ink/10',
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-paper">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  {active && <span className="chip-solid text-[10px]">Selected</span>}
                </div>
                <h3 className="mt-3 text-base font-semibold text-ink">{e.name}</h3>
                <p className="mt-1 text-sm text-smoke">{e.full}</p>
                <p className="mt-2 text-xs text-mist">Focus: {e.focus}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* Progress dashboard */}
      <section className="mb-8">
        <h2 className="mb-4 text-base font-semibold text-ink">Progress</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon={Target} label="Articles completed" value={`${completedCount}/${totalArticles}`} sub={`${progress}% done`} />
          <StatCard icon={BookOpen} label="Saved articles" value={savedCount} sub="in library" />
          <StatCard icon={Award} label="MCQs available" value={allMcqs.length} sub="across dataset" />
          <StatCard icon={TrendingUp} label="Current track" value={exam.name} sub={exam.focus} />
        </div>

        {/* Progress bar */}
        <div className="card mt-4 p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-ink">Overall revision progress</span>
            <span className="text-smoke">{progress}%</span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="progress-fill h-full rounded-full bg-ink transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Topic completion list */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">Topic completion tracker</h2>
          <button onClick={() => setShowQuiz((s) => !s)} className="btn-primary">
            <ListChecks className="h-4 w-4" /> {showQuiz ? 'Hide quiz' : 'Practice quiz'}
          </button>
        </div>

        {showQuiz ? (
          <div className="space-y-4">
            <div className="card p-5 bg-offwhite">
              <h3 className="text-base font-semibold text-ink">Practice Quiz — {exam.name}</h3>
              <p className="mt-1 text-sm text-smoke">5 questions sampled from the dataset. Pick an answer to reveal the explanation.</p>
            </div>
            {quizSet.map((q, i) => (
              <MCQ key={q.key} mcq={q.mcq} index={i} />
            ))}
          </div>
        ) : (
          <div className="card divide-y divide-line">
            {NEWS.map((n) => {
              const done = isCompleted(n.id)
              return (
                <div key={n.id} className="flex items-center justify-between gap-3 p-4">
                  <button
                    onClick={() => toggleComplete(n.id)}
                    className="flex items-center gap-3 text-left"
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-charcoal" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-mist" />
                    )}
                    <div>
                      <p className={cx('text-sm font-medium', done ? 'text-mist line-through' : 'text-ink')}>
                        {n.headline}
                      </p>
                      <p className="mt-0.5 text-xs text-mist">
                        {n.category} · {isSaved(n.id) ? 'Saved' : 'Not saved'}
                      </p>
                    </div>
                  </button>
                  <Link to={`/news/${n.id}`} className="text-sm font-medium text-smoke hover:text-ink">
                    Open <ArrowRight className="inline h-3.5 w-3.5" />
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="card p-5">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-offwhite text-charcoal">
        <Icon className="h-4.5 w-4.5" />
      </div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-mist">{label}</p>
      <p className="mt-1 font-serif text-xl font-semibold text-ink">{value}</p>
      <p className="text-xs text-mist">{sub}</p>
    </div>
  )
}
