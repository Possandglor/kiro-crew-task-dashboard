import { usePlanT } from './strings'
import { AlertCircle, Ban, CheckCircle2, Clock, Loader2, Sparkles } from 'lucide-react'
import type { CSSProperties } from 'react'
import { BUSY_STATUSES, statusMeta, type Step } from './types'

export function StatusIcon({ status, size = 13 }: { status: string; size?: number }) {
  const color = statusMeta(status).color
  if (BUSY_STATUSES.includes(status)) {
    return <Loader2 size={size} className="fl-spin" style={{ color, flexShrink: 0 }} />
  }
  if (status === 'done') return <CheckCircle2 size={size} style={{ color, flexShrink: 0 }} />
  if (status === 'ready') return <Sparkles size={size} style={{ color, flexShrink: 0 }} />
  if (status === 'failed' || status === 'interrupted') {
    return <AlertCircle size={size} style={{ color, flexShrink: 0 }} />
  }
  if (status === 'skipped' || status === 'cancelled') {
    return <Ban size={size} style={{ color, flexShrink: 0 }} />
  }
  return <Clock size={size} style={{ color, flexShrink: 0 }} />
}

export function StatusPill({ status }: { status: string }) {
  const t = usePlanT()
  const meta = statusMeta(status)
  return (
    <span className="fl-pill" style={{ ['--st-c' as string]: meta.color } as CSSProperties}>
      <StatusIcon status={status} size={12} />
      <span>{t(meta.label)}</span>
    </span>
  )
}

export function SegmentedBar({
  steps,
  large = false,
  focusId,
  onSelectStep,
}: {
  steps: Step[]
  large?: boolean
  focusId?: string
  onSelectStep?: (id: string) => void
}) {
  const t = usePlanT()
  const count = steps.length || 1
  return (
    <div className={`fl-bar${large ? ' lg' : ''}`}>
      {steps.map(s => {
        const meta = statusMeta(s.status)
        const isPending = s.status === 'pending'
        const isSelected = focusId === s.id
        return (
          <span
            key={s.id}
            className={`fl-bar-seg${onSelectStep ? ' clickable' : ''}`}
            title={`№${s.id} · ${s.title} (${t(meta.label)})`}
            onClick={onSelectStep ? () => onSelectStep(s.id) : undefined}
            style={{
              width: `${100 / count}%`,
              background: meta.color,
              opacity: isPending ? 0.24 : isSelected ? 1 : 0.88,
              outline: isSelected ? '1.5px solid var(--fl-text-strong)' : undefined,
            }}
          />
        )
      })}
    </div>
  )
}
