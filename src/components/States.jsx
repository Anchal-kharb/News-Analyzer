import { Inbox, Loader2, AlertTriangle } from 'lucide-react'

export function EmptyState({ title = 'No results', message, action }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-3 p-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-offwhite text-mist">
        <Inbox className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {message && <p className="max-w-md text-sm text-smoke">{message}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

export function LoadingState({ message = 'Generating AI insights…', count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-5">
          <div className="flex items-center justify-between">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-6 w-24 rounded-full" />
          </div>
          <div className="skeleton mt-4 h-5 w-3/4 rounded" />
          <div className="skeleton mt-2 h-5 w-1/2 rounded" />
          <div className="skeleton mt-4 h-3 w-full rounded" />
          <div className="skeleton mt-1.5 h-3 w-5/6 rounded" />
          <div className="skeleton mt-1.5 h-3 w-4/6 rounded" />
          <div className="mt-5 flex gap-2">
            <div className="skeleton h-9 w-24 rounded-xl" />
            <div className="skeleton h-9 w-20 rounded-xl" />
          </div>
        </div>
      ))}
      <div className="md:col-span-2 xl:col-span-3">
        <p className="flex items-center justify-center gap-2 text-xs text-mist">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          {message}
        </p>
      </div>
    </div>
  )
}

export function ErrorState({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-3 border-line bg-offwhite p-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-surface text-charcoal">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h3 className="text-base font-semibold text-ink">Unable to load</h3>
      <p className="max-w-md text-sm text-smoke">{message}</p>
    </div>
  )
}
