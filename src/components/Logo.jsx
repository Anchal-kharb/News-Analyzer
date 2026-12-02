import { Brain } from 'lucide-react'

export default function Logo({ size = 'md', withText = true }) {
  const sz = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9'
  const text = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg'
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${sz} logo-mark grid place-items-center rounded-xl bg-ink text-paper shadow-soft`}>
        <Brain className={size === 'lg' ? 'h-6 w-6' : 'h-4.5 w-4.5'} strokeWidth={2.2} />
      </div>
      {withText && (
        <div className="leading-none">
          <div className={`${text} font-bold tracking-tight text-ink`}>
            News{' '}<span className="text-charcoal">Analyzer</span>
          </div>
          {size !== 'sm' && (
            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-mist">
              Current Affairs Intelligence
            </div>
          )}
        </div>
      )}
    </div>
  )
}
