import { Handle, Position } from 'reactflow'
import { FileText, Circle, Building2, ScrollText } from 'lucide-react'
import { cx } from '../utils/format'

const base =
  'nm-node group relative flex flex-col items-center justify-center gap-1.5 border bg-surface px-3 py-2.5 text-center shadow-soft transition-all duration-200 hover:shadow-card hover:-translate-y-0.5'

export function NewsNode({ data, selected }) {
  return (
    <div className={cx(base, 'rounded-lg border-ink/30', selected && 'border-ink shadow-card')}>
      <Handle type="target" position={Position.Top} />
      <div className="flex items-center gap-1.5">
        <div className="nm-node-news-icon grid h-6 w-6 place-items-center rounded-md bg-ink text-paper">
          <FileText className="h-3.5 w-3.5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-mist">News</span>
      </div>
      <div className="max-w-[160px] text-xs font-semibold leading-tight text-ink">{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export function ConceptNode({ data, selected }) {
  return (
    <div className={cx(base, 'rounded-full border-line', selected && 'border-ink shadow-card')}>
      <Handle type="target" position={Position.Top} />
      <div className="flex items-center gap-1.5">
        <div className="grid h-6 w-6 place-items-center rounded-full bg-offwhite text-charcoal">
          <Circle className="h-3 w-3 fill-charcoal" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-mist">Concept</span>
      </div>
      <div className="max-w-[150px] text-xs font-semibold leading-tight text-ink">{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export function OrgNode({ data, selected }) {
  return (
    <div className={cx(base, 'rounded-lg border-line', selected && 'border-ink shadow-card')} style={{ borderRadius: 4 }}>
      <Handle type="target" position={Position.Top} />
      <div className="flex items-center gap-1.5">
        <div className="grid h-6 w-6 place-items-center rounded-md bg-charcoal text-paper">
          <Building2 className="h-3.5 w-3.5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-mist">Organization</span>
      </div>
      <div className="max-w-[160px] text-xs font-semibold leading-tight text-ink">{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export function PolicyNode({ data, selected }) {
  return (
    <div className={cx(base, 'rounded-xl2 border-line', selected && 'border-ink shadow-card')}>
      <Handle type="target" position={Position.Top} />
      <div className="flex items-center gap-1.5">
        <div className="grid h-6 w-6 place-items-center rounded-md bg-surface border border-line text-charcoal">
          <ScrollText className="h-3.5 w-3.5" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-mist">Policy / Act</span>
      </div>
      <div className="max-w-[160px] text-xs font-semibold leading-tight text-ink">{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export const nodeTypes = {
  newsNode: NewsNode,
  conceptNode: ConceptNode,
  orgNode: OrgNode,
  policyNode: PolicyNode,
}

export const LEGEND = [
  { label: 'News', icon: FileText, shape: 'rounded-lg', bg: 'bg-ink text-paper' },
  { label: 'Concept', icon: Circle, shape: 'rounded-full', bg: 'bg-offwhite text-charcoal' },
  { label: 'Organization', icon: Building2, shape: 'rounded-md', bg: 'bg-charcoal text-paper' },
  { label: 'Policy / Act', icon: ScrollText, shape: 'rounded-xl2', bg: 'bg-surface border border-line text-charcoal' },
]
