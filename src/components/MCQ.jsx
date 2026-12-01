import { useState } from 'react'
import { Check, X, Lightbulb } from 'lucide-react'
import { cx } from '../utils/format'

export default function MCQ({ mcq, index }) {
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  const choose = (i) => {
    if (revealed) return
    setSelected(i)
    setRevealed(true)
  }

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-start gap-3">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-paper">
          {index + 1}
        </span>
        <p className="text-sm font-medium leading-relaxed text-ink">{mcq.q}</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {mcq.options.map((opt, i) => {
          const isCorrect = i === mcq.answer
          const isSelected = i === selected
          const showState = revealed && (isCorrect || isSelected)
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={revealed}
              className={cx(
                'flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all',
                !revealed && 'border-line bg-surface hover:border-ink hover:bg-offwhite',
                showState && isCorrect && 'border-ink bg-ink/5',
                showState && isSelected && !isCorrect && 'border-line bg-surface',
              )}
            >
              <span className={cx('font-medium', showState && isCorrect ? 'text-ink' : 'text-smoke')}>
                {String.fromCharCode(65 + i)}. {opt}
              </span>
              {revealed && isCorrect && <Check className="h-4 w-4 text-ink" />}
              {revealed && isSelected && !isCorrect && <X className="h-4 w-4 text-mist" />}
            </button>
          )
        })}
      </div>

      {revealed && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-offwhite p-3.5 animate-fade-in">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-mist">Explanation</p>
            <p className="mt-0.5 text-sm text-smoke">{mcq.explanation}</p>
          </div>
        </div>
      )}
    </div>
  )
}
