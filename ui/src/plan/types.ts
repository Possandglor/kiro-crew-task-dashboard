import type { T } from '../i18n'

export interface Step {
  id: string
  title: string
  description: string
  depends_on: string[]
  status: string
  check: string
  result: string
  error: string
  credits: number
  attempts: number
  trust: boolean
  note?: string
  slot_keys?: string[]
  stage?: number
}

export interface PlanCredits {
  planning: number
  steps: number
  total: number
}

export interface Plan {
  id: string
  title: string
  request: string
  project: string
  use_obsidian: boolean
  max_credits: number
  status: string
  error: string
  goal: string
  steps: Step[]
  version: number
  busy: boolean
  credits: PlanCredits
  results_dir: string
  planning_slot_keys?: string[]
  analysis_sessions?: string[]
  created_at?: number
  updated_at?: number
}

export interface PlanRow {
  id: string
  title: string
  status: string
  project?: string
  steps_total: number
  steps_done: number
  credits: number
  max_credits: number
  updated_at: number
}

export interface Settings {
  max_parallel: number
  retries: number
  step_timeout_s: number
  obsidian_path: string
  temporary_sessions: boolean
  planner_trust: boolean
}

export type PromptName = 'planner' | 'step' | 'analysis'

export interface PromptEntry {
  text: string
  default: boolean
}

export interface SettingsPayload {
  settings: Settings
  prompts: Record<PromptName, PromptEntry>
}

export type StatusTone = 'neutral' | 'info' | 'ready' | 'ok' | 'warn' | 'danger'

export interface StatusMeta {
  label: string
  color: string
  tone: StatusTone
}

export const STATUS: Record<string, StatusMeta> = {
  draft: { label: 'Draft', color: 'var(--fl-muted)', tone: 'neutral' },
  planning: { label: 'Planning', color: 'var(--fl-info)', tone: 'info' },
  ready: { label: 'Ready to run', color: 'var(--fl-ready)', tone: 'ready' },
  running: { label: 'Running', color: 'var(--fl-info)', tone: 'info' },
  waiting_approval: { label: 'Waiting for approval', color: 'var(--fl-warn)', tone: 'warn' },
  done: { label: 'Done', color: 'var(--fl-ok)', tone: 'ok' },
  failed: { label: 'Failed', color: 'var(--fl-danger)', tone: 'danger' },
  interrupted: { label: 'Interrupted', color: 'var(--fl-warn)', tone: 'warn' },
  cancelled: { label: 'Stopped', color: 'var(--fl-warn)', tone: 'warn' },
  review: { label: 'Waiting for check', color: 'var(--fl-warn)', tone: 'warn' },
  pending: { label: 'Pending', color: 'var(--fl-slate)', tone: 'neutral' },
  skipped: { label: 'Skipped', color: 'var(--fl-slate)', tone: 'neutral' },
}

export const BUSY_STATUSES = ['planning', 'running', 'waiting_approval']
export const RESUMABLE_STATUSES = ['interrupted', 'failed', 'cancelled']
export const PROBLEM_STATUSES = ['failed', 'interrupted', 'review']

export function statusMeta(status: string): StatusMeta {
  return STATUS[status] ?? STATUS.pending
}

export function fmtCredits(n: number): string {
  return (Math.round((n || 0) * 1000) / 1000).toLocaleString('ru-RU', {
    minimumFractionDigits: n > 0 && n < 0.01 ? 3 : 0,
    maximumFractionDigits: 3,
  })
}

export function toLimit(v: string): number {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? n : 0
}

export function shortProjectPath(path: string, home: string): string {
  if (!path) return home
  const normalized = path.replace(/\/+$/, '')
  const homeMatch = normalized.match(/^\/(?:home|Users)\/[^/]+(.*)$/)
  const rel = homeMatch ? `~${homeMatch[1] || ''}` : normalized
  const parts = rel.split('/').filter(Boolean)
  if (parts.length <= 3) return rel
  return `${parts[0]}/…/${parts.slice(-2).join('/')}`
}

export function fmtRelativeTime(epochSeconds: number | undefined, t: T, locale: string): string {
  if (!epochSeconds) return ''
  const diffSec = Math.max(0, Math.floor(Date.now() / 1000 - epochSeconds))
  if (diffSec < 45) return t('just now')
  if (diffSec < 3600) return t('{n} min ago', { n: Math.floor(diffSec / 60) })
  if (diffSec < 86400) return t('{n} h ago', { n: Math.floor(diffSec / 3600) })
  const d = new Date(epochSeconds * 1000)
  return d.toLocaleDateString(locale, { day: '2-digit', month: 'short' })
}

/** Collects a step and all transitive downstream steps that depend on it. */
export function collectCascadeIds(steps: Step[], rootId: string): Set<string> {
  const affected = new Set<string>([rootId])
  let changed = true
  while (changed) {
    changed = false
    for (const s of steps) {
      if (!affected.has(s.id) && s.depends_on.some(d => affected.has(d))) {
        affected.add(s.id)
        changed = true
      }
    }
  }
  return affected
}
