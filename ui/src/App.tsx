import { ChatEmbed, useAppApi, useAppInfo, useNavBadge, useNavigate, useNotify } from '@kirocrew/app-sdk'
import { Btn, EmptyState, MarkdownRenderer } from '@kirocrew/app-sdk/ui'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { LANGS, LangContext, translate, useT, type Lang, type T } from './i18n'
import { PlanView } from './plan/PlanView'

const API = '/api/apps/task-dashboard'
const STANDALONE = '' // tasks without a project folder ("Точечные задачи")

type Status = 'open' | 'running' | 'verifying' | 'done' | 'blocked' | 'cancelled'
const STATUSES: Status[] = ['open', 'running', 'verifying', 'done', 'blocked', 'cancelled']
const STATUS_LABEL: Record<Status, string> = {
  open: 'Open', running: 'In progress', verifying: 'On review', done: 'Done', blocked: 'Blocked', cancelled: 'Cancelled',
}
const STATUS_COLOR: Record<Status, string> = {
  open: 'var(--warn, #e0b84f)', running: 'var(--info, #6c9fff)', verifying: 'var(--aim, #b58cff)', done: 'var(--accent, #6fcf97)', blocked: 'var(--danger, #ec6f6f)', cancelled: 'var(--muted, #8b919c)',
}

interface Note { text: string; at: number }
interface SessionTurn { actor: string; prompt: string; reply: string; time: number }
interface ProjectUsage { credits: number; turns: number; sessions: number }
type Live = 'working' | 'approval' | 'question' | 'idle' | 'gone' | 'stalled'
const LIVE_LABEL: Record<Live, string> = {
  working: 'Thinking', approval: 'Blocked: needs approval', question: 'Agent asked a question', idle: 'Waiting for you',
  gone: 'Session missing', stalled: 'Stalled: no new output',
}
const LIVE_COLOR: Record<Live, string> = { working: 'var(--info, #6c9fff)', approval: 'var(--danger, #ec6f6f)', question: 'var(--warn, #e0b84f)', idle: 'var(--accent, #4fd1c5)', gone: 'var(--muted, #8b919c)', stalled: 'var(--warn, #f0a04b)' }
interface Usage { available: boolean; credits?: number; turns?: number; steps?: number; duration_ms?: number; context_tokens?: number }
interface Todo {
  id: string; title: string; description: string; draft_description: string; project: string
  jira_key: string; status: Status; blocked_reason: string; summary: string; created_by: string
  launched_session_id: string; scheduled_at: number | null; version: number; notes?: Note[]; live?: Live
  sessions?: { key: string; at: number }[]
  updated_at?: number; seen_at?: number | null
  worktree?: boolean; trust?: boolean | null; after?: string; worktree_path?: string; worktree_branch?: string
  delivery?: Delivery | null
  acceptance?: string[]; draft_acceptance?: string[]; verdict?: Verdict | null
}
interface VerdictItem { id: number; text: string; verdict: 'pass' | 'fail' | 'unknown'; evidence: string }
interface Verdict { at: number; result: string; status: string; reason: string; error: string; items: VerdictItem[]; mode: string }

interface WorktreeInfo { path: string; branch?: string; exists?: boolean; dirty?: boolean; ahead?: number }
interface Playbook { standards: string[]; output_template: string; default_trust: boolean | null; mcp_allowed: string[] }
interface Project { path: string; name: string; color: string; icon: string; playbook?: Playbook | null }
interface Warning { code: string; path?: string }
interface PathCheck { vault: string; vault_ok: boolean; paths: { path: string; exists: boolean }[] }
type TrustMode = 'task' | 'on' | 'off'
const PLAYBOOK_MAX = 4000
const linesOf = (text: string) => text.split('\n').map((x) => x.trim()).filter(Boolean)
const PROJECT_COLORS = ['#6c9fff', '#6fcf97', '#e0b84f', '#ec6f6f', '#b58cff', '#4fd1c5', '#f08c5a', '#8b919c']
const PROJECT_ICONS = ['📁', '🚀', '🛠', '📊', '🧪', '📦', '🎯', '🌐', '🔒', '📚', '⚙️', '💡']
type Stage = 'no_branch' | 'dirty' | 'unpushed' | 'pushed_no_mr' | 'mr_open' | 'in_develop' | 'in_main'
interface Delivery { stage: Stage; warnings: string[]; key: string; jira_status: string | null; collected_at: number }
interface DeliveryState { updated_at: number | null; running: boolean; projects: Record<string, { not_repo: boolean }> }
interface BranchFacts {
  branch: string; dirty: boolean; unpushed: number | null; pushed: boolean; in_develop: boolean; in_main: boolean
  mr: { state: string; url: string; target: string; error: string }
}
interface FactsView {
  key: string; repos: { name: string; path: string; branches: BranchFacts[] }[]; not_repo: boolean
  jira: { status: string | null; error: string } | null; delivery: { stage: Stage; warnings: string[] }
  stale: boolean; refreshing: boolean; errors: string[]
}
interface ListResponse { todos: Todo[]; projects: Project[]; home: string; language?: Lang; delivery: DeliveryState; gateway?: string }
interface DirListing { path: string; home: string; parent: string | null; dirs: string[] }
type Run = (fn: () => Promise<unknown>, ok?: string) => Promise<void>
type Api = ReturnType<typeof useAppApi>

const LAST_KEY = 'tdb.lastProject'
const FILTER_NOT_DELIVERED = 'not_delivered'
const PANEL_KEY = 'tdb.summaryPanel'
// A Markdown file named by a chat's file link opens in the side panel through this.
const OpenFileContext = createContext<(path: string) => void>(() => {})

// Publishes the element's height as a CSS variable on the app root, so sticky bars below it can stack under it.
function useStickyHeight(ref: { current: HTMLElement | null }, prop: string) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const host = el.closest('.tdb') as HTMLElement | null
    const apply = () => host?.style.setProperty(prop, `${el.offsetHeight}px`)
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, prop])
}
const CSS = `
@keyframes tdb-spin { to { transform: rotate(360deg) } }
.tdb-credit { text-align: center; font-size: 11px; opacity: .4; padding-top: 8px; user-select: none; }
.tdb { color: var(--text, #e8e8ea); font-size: 14px; max-width: 100%; overflow-wrap: anywhere; }
.tdb .fold > *, .tdb .section, .tdb .panel { min-width: 0; max-width: 100%; }
.tdb [style*="display: grid"] { grid-template-columns: minmax(0, 1fr); min-width: 0; }
.tdb input, .tdb textarea { max-width: 100%; box-sizing: border-box; }
.tdb textarea.resizable { resize: vertical; min-height: 60px; max-height: 60vh; font-family: inherit; }
.tdb input, .tdb textarea {
  background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 8px;
  padding: 8px 10px; font: inherit; min-width: 0; width: 100%; box-sizing: border-box;
}
.tdb input::placeholder, .tdb textarea::placeholder { color: var(--muted, #6f7581); }
.tdb input:focus, .tdb textarea:focus { outline: none; border-color: var(--accent, #6fcf97); }
.tdb select { background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 8px; padding: 6px 8px; font: inherit; max-width: 100%; }
.tdb select:focus { outline: none; border-color: var(--accent, #6fcf97); }
.tdb select option, .tdb select optgroup { background: var(--bg-elevated, #181b22); color: var(--text, #e8e8ea); }
.tdb .chip {
  background: transparent; color: var(--muted-strong, #aab0bb); border: 1px solid var(--border-strong, #3a3f4b); border-radius: 999px;
  padding: 3px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.tdb .chip:hover:not(:disabled) { border-color: var(--muted, #6f7581); color: var(--text-strong, #fff); }
.tdb .chip.on { color: var(--accent-fg, #101217); background: var(--accent, #6fcf97); border-color: transparent; font-weight: 600; }
.tdb .chip:disabled { opacity: 0.4; cursor: default; }
.tdb .muted { color: var(--muted, #7d8390); font-size: 12.5px; }
.tdb .label { color: var(--muted, #7d8390); font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }
.tdb .panel { background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 12px; padding: 16px; }
.tdb .card { background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 12px; padding: 16px; cursor: pointer; display: grid; gap: 10px; }
.tdb .card:hover { border-color: var(--border-strong, #3d4350); background: var(--bg-hover, #1a1d25); }
.tdb .card.dashed { border-style: dashed; }
.tdb .card.dragging { opacity: 0.4; }
.tdb .card.drop { border-color: var(--accent, #6fcf97); box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent, #6fcf97) 35%, transparent); }
.tdb .bar { height: 6px; background: var(--border, #262a33); border-radius: 3px; overflow: hidden; }
.tdb .bar > span { display: block; height: 100%; background: var(--accent, #6fcf97); }
.tdb .link { background: none; border: none; color: var(--muted, #8a909c); cursor: pointer; font: inherit; font-size: 12.5px; padding: 0; }
.tdb .link:hover { color: var(--text, #e8e8ea); }
.tdb .back-btn { background: var(--bg-elevated, #232834); color: var(--text-strong, #f2f4f8); border: 1px solid var(--border-strong, #4a5263); border-radius: 8px; padding: 6px 12px; font: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .back-btn:hover { background: var(--bg-hover, #2c3342); border-color: var(--info, #6c9fff); }
.tdb .pp-head { position: sticky; top: var(--tdb-top-h, 0px); z-index: 5; background: var(--bg, #16181e); padding: 10px 0; }
.tdb .detail-head { position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px)); z-index: 4; background: var(--card, #161920); }
.tdb .tdb-top { position: sticky; top: 0; z-index: 6; background: var(--bg, #16181e); margin: 0 -24px; padding: 10px 24px; }
.tdb .danger { color: var(--danger, #ec6f6f); }
.tdb .row { display: grid; gap: 0; background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 10px; }
.tdb .row:hover { border-color: var(--border-strong, #3d4350); }
.tdb .rowline { display: flex; align-items: center; gap: 12px; padding: 9px 14px; min-height: 42px; min-width: 0; }
.tdb .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; font-weight: 500; }
.tdb .pill { font-size: 11.5px; padding: 2px 9px; border-radius: 999px; white-space: nowrap; border: 1px solid; }
.tdb .section { display: grid; gap: 8px; }
.tdb .sessbtn { background: var(--accent, #6fcf97); color: var(--accent-fg, #101217); border: none; border-radius: 8px; padding: 5px 12px; font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .sessbtn:hover { filter: brightness(1.08); }
.tdb .fold { border-top: 1px solid var(--border, #262a33); padding: 14px; display: grid; gap: 18px; }
.tdb .search { width: 100%; box-sizing: border-box; }
.tdb .waiting { display: grid; gap: 8px; }
.tdb .taskline { display: flex; gap: 12px; align-items: center; text-align: left; background: none; border: none; color: inherit; font: inherit; padding: 6px 4px; border-radius: 8px; cursor: pointer; min-width: 0; }
.tdb .taskline:hover { background: var(--bg-hover, #1a1d25); }
.tdb .tl-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tdb .pp-layout { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 20px; align-items: start; }
@media (max-width: 900px) { .tdb .pp-layout { grid-template-columns: minmax(0, 1fr); } }
.tdb .pp-side { display: grid; gap: 14px; min-width: 0; position: sticky; top: calc(var(--tdb-top-h, 0px) + var(--pp-head-h, 0px) + 12px); }
.tdb .pp-main { min-width: 0; }
.tdb .tlist { display: grid; gap: 8px; max-height: 60vh; overflow-y: auto; padding-right: 2px; }
.tdb .tcard { text-align: left; display: grid; gap: 6px; padding: 10px 12px; background: var(--card, #161920); border: 1px solid var(--border, #262a33); border-radius: 10px; color: inherit; cursor: pointer; font: inherit; min-width: 0; }
.tdb .tcard:hover { border-color: var(--border-strong, #3d4350); }
.tdb .tcard.sel { border-color: var(--proj, var(--info, #6c9fff)); background: var(--bg-hover, #1a1d25); box-shadow: inset 3px 0 0 var(--proj, var(--info, #6c9fff)); }
.tdb .tc-top { display: flex; gap: 8px; align-items: center; min-width: 0; }
.tdb .tc-title { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; font-weight: 500; }
.tdb .detail-head { padding: 16px 16px 0; font-size: 18px; font-weight: 600; display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; overflow-wrap: anywhere; }
.tdb .turn { display: grid; gap: 4px; padding: 8px 10px; background: var(--bg, #11141a); border: 1px solid var(--border, #242833); border-radius: 8px; min-width: 0; }
.tdb .tq { color: var(--text, #c9ced8); white-space: pre-wrap; overflow-wrap: anywhere; }
.tdb .ta { white-space: pre-wrap; overflow-wrap: anywhere; max-height: 9em; overflow: hidden; color: var(--muted-strong, #aab0bb); }
.tdb .card.glow { background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, var(--card, #14171f)) 0%, var(--card, #14171f) 75%); border-color: color-mix(in srgb, var(--c) 45%, var(--border, #262a33)); box-shadow: 0 0 28px -10px color-mix(in srgb, var(--c) 60%, transparent); }
.tdb .card.glow:hover { border-color: var(--c); }
.tdb .card.glow .bar > span { background: linear-gradient(90deg, var(--c), color-mix(in srgb, var(--c) 55%, #ffffff)); }
`

// A cancelled task that has not changed for 14 days is hidden in a project's task list until "Show cancelled" is on.
const CANCELLED_HIDE_S = 14 * 24 * 3600
function hiddenCancelled(t: Todo, nowSec: number): boolean {
  return t.status === 'cancelled' && (t.updated_at ?? 0) < nowSec - CANCELLED_HIDE_S
}

function isUnseen(t: Todo): boolean {
  return (t.status === 'done' || t.status === 'blocked') && (!t.seen_at || (t.updated_at ?? 0) > t.seen_at)
}

function needsAttention(t: Todo): boolean {
  // Blocked tasks and sessions wait for the person until they act; an approved task with a pending draft waits too.
  return t.status === 'blocked' || (!!t.live && t.live !== 'working') || isUnseen(t) || (!!t.description && !!t.draft_description)
}

function liveColor(t: Todo): string {
  return t.live ? LIVE_COLOR[t.live] : STATUS_COLOR[t.status]
}

function errText(e: unknown): string {
  return e instanceof Error ? e.message : String(e)
}

function shortPath(p: string, home: string): string {
  if (!p) return ''
  if (home && p === home) return '~'
  if (home && p.startsWith(home + '/')) return '~' + p.slice(home.length)
  return p
}

function Chip(props: { label: string; on?: boolean; color?: string; disabled?: boolean; count?: number; onClick: () => void }) {
  const style = props.on ? { background: props.color ?? 'var(--text, #e8e8ea)' } : undefined
  return (
    <button type="button" className={`chip${props.on ? ' on' : ''}`} style={style} disabled={props.disabled} onClick={props.onClick}>
      {props.label}{props.count !== undefined ? ` ${props.count}` : ''}
    </button>
  )
}

function Pill({ status }: { status: Status }) {
  const tr = useT()
  return <span className="pill" style={{ color: STATUS_COLOR[status], borderColor: STATUS_COLOR[status] }}>{tr(STATUS_LABEL[status])}</span>
}

// Two separate facts: the task's own status, and (for a running task) what its session is doing right now.
function StatusPills({ todo }: { todo: Todo }) {
  const tr = useT()
  const color = LIVE_COLOR[todo.live ?? 'idle']
  return (
    <span style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <span className="pill" style={{ color: STATUS_COLOR[todo.status], borderColor: STATUS_COLOR[todo.status] }}>{tr(STATUS_LABEL[todo.status])}</span>
      {todo.live && <span className="pill" title={tr('Session state:')} style={{ color, borderColor: color }}>● {tr(LIVE_LABEL[todo.live])}</span>}
    </span>
  )
}

// Last time anything happened to the task: a status/edit, a note, a session launch, or a session working right now.
function lastActivity(t: Todo): number {
  if (t.live === 'working') return Date.now() / 1000
  const sessionAt = Math.max(0, ...(t.sessions ?? []).map((s) => s.at))
  return Math.max(t.updated_at ?? 0, sessionAt)
}

function Progress({ todos }: { todos: Todo[] }) {
  const tr = useT()
  const total = todos.length
  const done = todos.filter((t) => t.status === 'done').length
  const pct = total ? Math.round((done / total) * 100) : 0
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div className="bar"><span style={{ width: `${pct}%` }} /></div>
      <div className="muted">{tr('{done} of {total} done', { done, total })}</div>
    </div>
  )
}

function Dots({ todos }: { todos: Todo[] }) {
  const tr = useT()
  const parts = STATUSES.map((s) => ({ s, n: todos.filter((t) => t.status === s).length })).filter((x) => x.n > 0)
  if (parts.length === 0) return <span className="muted">{tr('no tasks')}</span>
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13 }}>
      {parts.map(({ s, n }) => (
        <span key={s} style={{ color: STATUS_COLOR[s] }}>● {n} {tr(STATUS_LABEL[s]).toLowerCase()}</span>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------- acceptance criteria and the reviewer's verdict
const VERDICT_COLOR: Record<VerdictItem['verdict'], string> = { pass: 'var(--accent, #6fcf97)', fail: 'var(--danger, #ec6f6f)', unknown: 'var(--warn, #e0b84f)' }
const VERDICT_MARK: Record<VerdictItem['verdict'], string> = { pass: '✓', fail: '✗', unknown: '?' }

function VerdictView(props: { verdict: Verdict }) {
  const tr = useT()
  const v = props.verdict
  if (v.mode === 'forced') {
    return <span className="muted">{tr('Closed without the check: {reason}', { reason: v.reason })}</span>
  }
  if (v.mode === 'manual') return <span className="muted">{tr('Closed by hand')}</span>
  return (
    <div style={{ display: 'grid', gap: 4, fontSize: 13 }}>
      <span className="muted">{tr(v.mode === 'human' ? 'Confirmed by you' : 'Last check')}: {new Date(v.at * 1000).toLocaleString()} · {tr(v.status === 'done' ? 'Passed' : 'Not passed')}</span>
      {v.error && <span className="danger">{v.error}</span>}
      {v.items.map((i) => (
        <div key={i.id} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 8 }}>
          <span style={{ color: VERDICT_COLOR[i.verdict], fontWeight: 600 }}>{VERDICT_MARK[i.verdict]}</span>
          <span style={{ overflowWrap: 'anywhere' }}>{i.text}<br /><span className="muted">{i.evidence}</span></span>
        </div>
      ))}
    </div>
  )
}

// ---------------------------------------------------------------- delivery (is the task's code in develop / main?)
const STAGE_COLOR: Record<Stage, string> = {
  no_branch: 'var(--muted, #8b919c)', dirty: 'var(--danger, #ec6f6f)', unpushed: 'var(--warn, #e0b84f)', pushed_no_mr: 'var(--warn, #e0b84f)', mr_open: 'var(--info, #6c9fff)', in_develop: 'var(--accent, #6fcf97)', in_main: 'var(--accent, #4fd1c5)',
}
const STAGE_LABEL: Record<Stage, string> = {
  no_branch: 'No branch', dirty: 'Not committed', unpushed: 'Not pushed', pushed_no_mr: 'Pushed, no MR',
  mr_open: 'MR open', in_develop: 'Delivered', in_main: 'In release',
}
const STAGE_HINT: Record<Stage, string> = {
  no_branch: 'No branch with this Jira key was found in the project folder.',
  dirty: 'The branch has uncommitted changes.',
  unpushed: 'Some commits are not on origin yet.',
  pushed_no_mr: 'Pushed to origin, no merge request yet.',
  mr_open: 'The merge request is open and not merged yet.',
  in_develop: 'Merged into develop: ready for the release.',
  in_main: 'Merged into main: in the current release.',
}
const WARN_LABEL: Record<string, string> = {
  dirty: 'Uncommitted changes',
  unpushed: 'Commits not on origin',
  jira_done_not_delivered: 'Jira says Done, but the code is not in develop',
  not_a_repo: 'The project folder is not a git repository',
}
const JIRA_DONE = ['готово', 'done', 'closed', 'resolved', 'выполнено', 'закрито', 'закрыто']

function jiraDone(d: Delivery): boolean {
  return !!d.jira_status && JIRA_DONE.includes(d.jira_status.trim().toLowerCase())
}

// Done (in the task or in Jira) but its code is not in develop yet. Cancelled tasks, folders that are not repos, and
// tasks with no branch and no Jira key have nothing to check, so they are left out.
function notDelivered(t: Todo): boolean {
  const d = t.delivery
  if (!d || t.status === 'cancelled' || d.warnings.includes('not_a_repo')) return false
  if (d.stage === 'in_develop' || d.stage === 'in_main') return false
  if (d.stage === 'no_branch' && !d.key) return false
  return t.status === 'done' || jiraDone(d)
}

function DeliveryBadge(props: { todo: Todo; api: Api; interactive?: boolean }) {
  const tr = useT()
  const [open, setOpen] = useState(false)
  const { todo, api, interactive } = props
  const d = todo.delivery
  if (!d || (d.stage === 'no_branch' && !d.key && todo.status !== 'done')) return null
  const color = STAGE_COLOR[d.stage]
  const hint = [tr(STAGE_HINT[d.stage]), ...d.warnings.map((w) => tr(WARN_LABEL[w] ?? w))].join('\n')
  const label = `⎇ ${tr(STAGE_LABEL[d.stage])}${d.warnings.length ? ' ⚠' : ''}`
  if (!interactive) return <span className="pill" title={hint} style={{ color, borderColor: color }}>{label}</span>
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
      <button type="button" className="pill" title={hint} aria-expanded={open} onClick={() => setOpen((v) => !v)}
        style={{ color, borderColor: color, background: 'transparent', cursor: 'pointer' }}>{label}</button>
      {open && <DeliveryDetails todoId={todo.id} api={api} />}
    </span>
  )
}

// Branches, merge requests and Jira status of one task, read on demand (the cached facts, refreshed in the background).
function DeliveryDetails(props: { todoId: string; api: Api }) {
  const tr = useT()
  const { todoId, api } = props
  const [view, setView] = useState<FactsView | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let alive = true
    let timer: ReturnType<typeof setTimeout> | undefined
    const load = () => {
      api.get<FactsView>(`${API}/todos/${todoId}/delivery`)
        .then((v) => {
          if (!alive) return
          setView(v); setError('')
          if (v.refreshing) timer = setTimeout(load, 3000)
        })
        .catch((e) => { if (alive) setError(errText(e)) })
    }
    load()
    return () => { alive = false; if (timer) clearTimeout(timer) }
  }, [api, todoId])
  if (error) return <span className="danger">{error}</span>
  if (!view) return <span className="muted">{tr('Checking…')}</span>
  const rows = view.repos.flatMap((r) => r.branches.map((b) => ({ repo: r.name, b })))
  return (
    <div className="panel" style={{ display: 'grid', gap: 8, fontSize: 13, minWidth: 280 }}>
      {rows.length === 0 && (
        <span className="muted">{view.not_repo ? tr('The project folder is not a git repository.') : tr('No branch with this Jira key was found.')}</span>
      )}
      {rows.map(({ repo, b }) => {
        const notes = [
          b.dirty ? tr('uncommitted changes') : '',
          b.unpushed ? tr('{n} commits not on origin', { n: b.unpushed }) : '',
          b.in_main ? tr('in main') : b.in_develop ? tr('in develop') : '',
        ].filter(Boolean).join(' · ')
        return (
          <div key={`${repo}:${b.branch}`} style={{ display: 'grid', gap: 2 }}>
            <span>⎇ <b>{b.branch}</b> <span className="muted">{repo}</span></span>
            {notes && <span className="muted">{notes}</span>}
            {['open', 'merged', 'closed'].includes(b.mr.state) && (
              <span>
                {tr('Merge request')}: {tr(b.mr.state)}
                {b.mr.target ? ` → ${b.mr.target}` : ''}{' '}
                {b.mr.url && <a href={b.mr.url} target="_blank" rel="noreferrer">{tr('Open link')}</a>}
              </span>
            )}
          </div>
        )
      })}
      {view.jira?.status && <span className="muted">Jira: {view.jira.status}</span>}
      {view.stale && <span className="muted">{tr('Data is older than its check interval; it is being refreshed.')}</span>}
    </div>
  )
}

export default function TaskDashboardApp() {
  const [lang, setLang] = useState<Lang>('en')
  const tr: T = (key, vars) => translate(lang, key, vars)
  const api = useAppApi()
  const notify = useNotify()
  const navigate = useNavigate()
  const [todos, setTodos] = useState<Todo[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [home, setHome] = useState('')
  const [delivery, setDelivery] = useState<DeliveryState>({ updated_at: null, running: false, projects: {} })
  const [openFilter, setOpenFilter] = useState<string | null>(null)
  const [openKey, setOpenKeyState] = useState<string | null>(() => {
    try { return localStorage.getItem(LAST_KEY) } catch { return null }
  })
  const [loaded, setLoaded] = useState(false)
  const [tab, setTab] = useState<'tasks' | 'plan'>('tasks')
  const [gateway, setGateway] = useState<string>('ok')
  const [pending, setPending] = useState<{ key: string; id: string } | null>(null)
  const setOpenKey = useCallback((k: string | null) => {
    setOpenKeyState(k)
    try { if (k === null) localStorage.removeItem(LAST_KEY); else localStorage.setItem(LAST_KEY, k) } catch { /* no storage */ }
  }, [])
  // A remembered project that no longer exists falls back to the root.
  useEffect(() => {
    if (loaded && openKey && openKey !== STANDALONE && !projects.some((p) => p.path === openKey)) setOpenKey(null)
  }, [loaded, openKey, projects, setOpenKey])
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [appSettingsOpen, setAppSettingsOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState<boolean>(() => {
    try { return localStorage.getItem(PANEL_KEY) === '1' } catch { return false }
  })
  const [filePath, setFilePath] = useState<string | null>(null)
  const topRef = useRef<HTMLDivElement>(null)
  useStickyHeight(topRef, '--tdb-top-h')
  const openFile = useCallback((path: string) => {
    setFilePath(path)
    setPanelOpen(true)
    try { localStorage.setItem(PANEL_KEY, '1') } catch { /* no storage */ }
  }, [])
  const togglePanel = () => {
    const next = !panelOpen
    setPanelOpen(next)
    try { localStorage.setItem(PANEL_KEY, next ? '1' : '0') } catch { /* no storage */ }
  }

  const refresh = useCallback(async () => {
    try {
      const data = await api.get<ListResponse>(`${API}/todos`)
      setTodos(data.todos); setProjects(data.projects); setHome(data.home); setDelivery(data.delivery); setError(null); setLoaded(true)
      setGateway(data.gateway ?? 'ok')
      if (data.language) setLang(data.language)
    } catch (e) {
      setError(errText(e))
    }
  }, [api])

  // Poll only while the page is shown: a dashboard in the background does not reload every 5 s.
  const visible = useAppInfo().active !== false
  useEffect(() => {
    if (!visible) return
    void refresh()
    const t = setInterval(() => void refresh(), 5000)
    return () => clearInterval(t)
  }, [refresh, visible])
  // The sidebar badge shows how many tasks wait for the person.
  const setNavBadge = useNavBadge()
  const attentionCount = todos.filter(needsAttention).length
  useEffect(() => { setNavBadge(attentionCount) }, [attentionCount, setNavBadge])

  const run: Run = async (fn, ok) => {
    setBusy(true)
    try {
      await fn()
      if (ok) notify(ok, { type: 'success' })
      await refresh()
    } catch (e) {
      notify(errText(e), { type: 'error' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <LangContext.Provider value={{ lang, t: tr }}>
    <OpenFileContext.Provider value={openFile}>
    <div className="tdb" style={{ padding: '4px 24px 24px', display: 'grid', gap: 16, width: '100%', boxSizing: 'border-box' }}>
      <style>{CSS}</style>
      <div ref={topRef} className="tdb-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 22, fontWeight: 650, letterSpacing: '-0.01em' }}>Task Dashboard</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ display: 'flex', gap: 6 }}>
          <button type="button" className={`chip${tab === 'tasks' ? ' on' : ''}`} aria-pressed={tab === 'tasks'}
            onClick={() => setTab('tasks')}>{tr('Tasks')}</button>
          <button type="button" className={`chip${tab === 'plan' ? ' on' : ''}`} aria-pressed={tab === 'plan'}
            onClick={() => setTab('plan')}>{tr('Plan')}</button>
        </span>
        <span className="muted">{tr('Language')}</span>
        <select value={lang} onChange={(e) => {
          const next = e.target.value as Lang
          setLang(next)
          void run(() => api.put(`${API}/settings`, { language: next }))
        }}>
          {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
        </select>
        <button type="button" className="link" onClick={togglePanel} aria-pressed={panelOpen}
          title={tr(panelOpen ? 'Hide summary files' : 'Show summary files')}
          aria-label={tr(panelOpen ? 'Hide summary files' : 'Show summary files')} style={{ fontSize: 16, lineHeight: 1 }}>📄</button>
        <button type="button" className="link" title={tr('Application settings')} aria-label={tr('Application settings')}
          onClick={() => setAppSettingsOpen(true)} style={{ fontSize: 18, lineHeight: 1 }}>⚙</button>
        </span>
      </div>
      {appSettingsOpen && (
        <AppSettings api={api} run={run} home={home} lang={lang}
          onClose={() => setAppSettingsOpen(false)}
          onSaved={(next) => { setLang(next); setAppSettingsOpen(false) }} />
      )}
      {tab === 'plan' ? <PlanView /> : (
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', minWidth: 0 }}>
      <div style={{ flex: 1, minWidth: 0, display: 'grid', gap: 16 }}>
      {error && <div className="danger">{tr('Could not load data: {error}', { error })}</div>}
      {gateway === 'unresponsive' && <div className="danger">{tr('KiroCrew gateway does not respond: session states are not updated.')}</div>}
      {openKey === null ? (
        <Home todos={todos} projects={projects} home={home} busy={busy} run={run} api={api} delivery={delivery}
          onOpen={(key, filter) => { setOpenFilter(filter ?? null); setOpenKey(key) }}
          onOpenTask={(key, id) => { setPending({ key, id }); setOpenFilter(null); setOpenKey(key) }} />
      ) : (
        <ProjectPage
          key={openKey}
          projectKey={openKey}
          todos={todos.filter((t) => t.project === openKey)}
          projects={projects}
          home={home}
          busy={busy}
          run={run}
          onPathChange={setOpenKey}
          api={api}
          navigate={navigate}
          onBack={() => { setPending(null); setOpenFilter(null); setOpenKey(null) }}
          initialTaskId={pending && pending.key === openKey ? pending.id : null}
          initialFilter={openFilter}
          notRepo={!!delivery.projects[openKey]?.not_repo}
        />
      )}
      </div>
      {panelOpen && <SummaryPanel api={api} onClose={togglePanel} filePath={filePath} onFilePath={setFilePath} />}
      </div>
      )}
    </div>
    </OpenFileContext.Provider>
    </LangContext.Provider>
  )
}

// ---------------------------------------------------------------- right side panel: Markdown files

interface SummaryFile { name: string; size: number; modified: number }
interface SummaryList { dir: string; files: SummaryFile[] }
interface MarkdownFile { name: string; path: string; size: number; truncated: boolean; content: string }

// Shows one Markdown file (picked from the summary list or named by a chat's file link) or the summary list.
// It only reads; the summary folder is set in settings.
function SummaryPanel(props: { api: Api; onClose: () => void; filePath: string | null; onFilePath: (path: string | null) => void }) {
  const { api, onClose, filePath, onFilePath } = props
  const tr = useT()
  const [list, setList] = useState<SummaryList | null>(null)
  const [doc, setDoc] = useState<MarkdownFile | null>(null)
  const [listError, setListError] = useState('')
  const [fileError, setFileError] = useState('')

  const loadList = useCallback(async () => {
    try {
      setList(await api.get<SummaryList>(`${API}/summaries`))
      setListError('')
    } catch (e) {
      setListError(errText(e))
    }
  }, [api])

  useEffect(() => {
    void loadList()
    const t = setInterval(() => void loadList(), 10000)
    return () => clearInterval(t)
  }, [loadList])

  useEffect(() => {
    setDoc(null)
    setFileError('')
    if (filePath === null) return
    let alive = true
    api.get<MarkdownFile>(`${API}/file?path=${encodeURIComponent(filePath)}`)
      .then((d) => { if (alive) setDoc(d) })
      .catch((e) => { if (alive) setFileError(errText(e)) })
    return () => { alive = false }
  }, [api, filePath])

  const when = (sec: number) => new Date(sec * 1000).toLocaleString()

  return (
    <aside aria-label={tr('Summary files')} style={{
      width: 380, maxWidth: '45%', flex: '0 0 auto', position: 'sticky', top: 'calc(var(--tdb-top-h, 56px) + 8px)', maxHeight: 'calc(100vh - var(--tdb-top-h, 56px) - 16px)',
      display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0, boxSizing: 'border-box',
      border: '1px solid var(--border, #2a2e37)', borderRadius: 10, padding: 12, background: 'var(--card, #1b1e25)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <span style={{ fontWeight: 600 }}>{tr('Summary files')}</span>
        <button type="button" className="link" onClick={onClose} title={tr('Hide summary files')}
          aria-label={tr('Hide summary files')} style={{ fontSize: 18, lineHeight: 1 }}>×</button>
      </div>
      {listError && <div className="danger">{listError}</div>}
      {filePath !== null ? (
        <>
          <div>
            <button type="button" className="link" onClick={() => onFilePath(null)}>← {tr('Back to the list')}</button>
          </div>
          {fileError && <div className="danger">{tr('Could not open the file: {error}', { error: fileError })}</div>}
          {doc && <div className="muted" style={{ fontSize: 11, overflowWrap: 'anywhere' }}>{doc.path}</div>}
          {doc && doc.truncated && <div className="muted">{tr('Only the first part is shown: the file is larger than 512 KB.')}</div>}
          {doc && (
            <div style={{ overflowY: 'auto', minHeight: 0, lineHeight: 1.55, overflowWrap: 'anywhere' }}>
              <MarkdownRenderer content={doc.content} />
            </div>
          )}
        </>
      ) : list && list.files.length === 0 ? (
        <div className="muted">{tr('No summary files yet. They appear here when a session finishes.')}</div>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, overflowY: 'auto', minHeight: 0, display: 'grid', gap: 4 }}>
          {(list?.files ?? []).map((f) => (
            <li key={f.name}>
              <button type="button" className="link" onClick={() => onFilePath(`${list?.dir ?? ''}/${f.name}`)} style={{
                display: 'block', width: '100%', textAlign: 'left', padding: '6px 8px', borderRadius: 6,
                color: 'var(--text, #e8e8ea)', overflowWrap: 'anywhere',
              }}>
                <div>{f.name}</div>
                <div className="muted">{when(f.modified)}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
      {list && filePath === null && <div className="muted" style={{ fontSize: 11, overflowWrap: 'anywhere' }}>{tr('Folder: {dir}', { dir: list.dir })}</div>}
    </aside>
  )
}

// ---------------------------------------------------------------- folder picker (no typing paths)

function DirPicker(props: { api: Api; onPick: (path: string) => void; initial: string }) {
  const tr = useT()
  const { api, onPick, initial } = props
  const [listing, setListing] = useState<DirListing | null>(null)
  const [err, setErr] = useState('')

  const go = useCallback(async (path?: string) => {
    try {
      const d = await api.get<DirListing>(`${API}/dirs${path ? `?path=${encodeURIComponent(path)}` : ''}`)
      setListing(d); setErr('')
    } catch (e) {
      setErr(errText(e))
    }
  }, [api])

  useEffect(() => { void go(initial || undefined) }, [go, initial])

  if (!listing) return <div className="muted">{err || tr('Opening folders…')}</div>
  const crumbs = listing.path.replace(listing.home, '').split('/').filter(Boolean)
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="link" onClick={() => void go(listing.home)}>{tr('home')}</button>
        {crumbs.map((c, i) => {
          const to = listing.home + '/' + crumbs.slice(0, i + 1).join('/')
          return (
            <span key={to} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span className="muted">/</span>
              <button type="button" className="link" onClick={() => void go(to)}>{c}</button>
            </span>
          )
        })}
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', maxHeight: 220, overflow: 'auto' }}>
        {listing.parent && <Chip label={tr('↑ up')} onClick={() => void go(listing.parent!)} />}
        {listing.dirs.length === 0 && <span className="muted">{tr('no folders inside')}</span>}
        {listing.dirs.map((d) => (
          <Chip key={d} label={`📁 ${d}`} onClick={() => void go(listing.path + '/' + d)} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <Btn primary onClick={() => onPick(listing.path)}>{tr('Choose this folder')}</Btn>
        <span className="muted">{shortPath(listing.path, listing.home)}</span>
      </div>
      {err && <div className="danger">{err}</div>}
    </div>
  )
}

// ---------------------------------------------------------------- home

function Home(props: {
  todos: Todo[]; projects: Project[]; home: string; busy: boolean; run: Run; api: Api; delivery: DeliveryState
  onOpen: (key: string, filter?: string) => void; onOpenTask: (key: string, id: string) => void
}) {
  const tr = useT()
  const { todos, projects, home, busy, run, api, delivery, onOpen, onOpenTask } = props
  const [dragKey, setDragKey] = useState<string | null>(null)
  const [overKey, setOverKey] = useState<string | null>(null)
  const [recentOpen, setRecentOpen] = useState(false)
  const [query, setQuery] = useState('')
  const reorder = (from: string, to: string) => {
    const keys = projects.map((p) => p.path)
    const i = keys.indexOf(from), j = keys.indexOf(to)
    if (i < 0 || j < 0 || i === j) return
    keys.splice(i, 1); keys.splice(j, 0, from)
    void run(() => api.put(`${API}/projects/order`, { paths: keys }))
  }
  const [form, setForm] = useState<'none' | 'project' | 'task'>('none')
  const [pName, setPName] = useState('')
  const [pPath, setPPath] = useState('')
  const [pPicking, setPPicking] = useState(false)
  const [pColor, setPColor] = useState(PROJECT_COLORS[0])
  const [pIcon, setPIcon] = useState(PROJECT_ICONS[0])
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [jira, setJira] = useState('')
  const [project, setProject] = useState<string>(STANDALONE)

  const cards = useMemo(() => [
    { key: STANDALONE, name: tr('Standalone tasks'), path: '', color: '', icon: '', todos: todos.filter((t) => t.project === STANDALONE) },
    ...projects.map((p) => ({ key: p.path, name: p.name, path: p.path, color: p.color, icon: p.icon, todos: todos.filter((t) => t.project === p.path) })),
  ], [todos, projects, tr])

  const submitProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pPath || busy) return
    void run(async () => {
      await api.post(`${API}/projects`, { name: pName, path: pPath, color: pColor, icon: pIcon })
      setPName(''); setPPath(''); setForm('none')
    }, tr('Project created'))
  }

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos`, { title, description: text, project, jira_key: jira })
      setTitle(''); setText(''); setJira(''); setForm('none')
    }, tr('Task created'))
  }

  const visibleCards = cards.filter((c) => {
    const q = query.trim().toLowerCase()
    return !q || c.name.toLowerCase().includes(q) || c.path.toLowerCase().includes(q)
  })
  return (
    <>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <Btn primary onClick={() => { setPPicking(false); setForm(form === 'project' ? 'none' : 'project') }}>{tr('New project')}</Btn>
        <Btn onClick={() => setForm(form === 'task' ? 'none' : 'task')}>{tr('New task')}</Btn>
        <input className="search" style={{ marginLeft: 'auto', maxWidth: 320 }} value={query}
          onChange={(e) => setQuery(e.target.value)} placeholder={tr('Search projects…')} />
      </div>

      {(() => {
        const nameOf = (path: string) => (path === STANDALONE ? tr('Standalone tasks') : (projects.find((p) => p.path === path)?.name ?? path))
        const unseen = isUnseen
        const attention = todos.filter(needsAttention)
        const weekAgo = Date.now() / 1000 - 7 * 24 * 3600
        const recent = todos
          .filter((t) => (t.status === 'done' || t.status === 'cancelled') && (t.updated_at ?? 0) >= weekAgo)
          .sort((a, b) => (b.updated_at ?? 0) - (a.updated_at ?? 0))
          .slice(0, 15)
        const unseenCount = todos.filter(unseen).length
        const q = query.trim().toLowerCase()
        const matches = q ? todos.filter((t) => `${t.title} ${t.jira_key} ${t.description}`.toLowerCase().includes(q)) : []
        const row = (t: Todo) => (
          <button key={t.id} type="button" className="taskline"
            onClick={() => { void run(() => api.post(`${API}/todos/${t.id}/seen`, {})); onOpenTask(t.project, t.id) }}>
            <StatusPills todo={t} />
            <span className="tl-title">{t.title}</span>
            <span className="muted">{nameOf(t.project)}</span>
          </button>
        )
        return (
          <>
            {attention.length > 0 && !q && (
              <div className="panel waiting">
                <div className="label" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>{tr('Needs attention')} · {attention.length}</span>
                  {unseenCount > 0 && (
                    <button type="button" className="link" style={{ marginLeft: 'auto' }}
                      onClick={() => void run(() => api.post(`${API}/todos/seen-all`, {}))}>{tr('Mark all seen')}</button>
                  )}
                </div>
                {attention.map(row)}
              </div>
            )}
            {recent.length > 0 && !q && (
              <div className="panel waiting">
                <button type="button" className="link" aria-expanded={recentOpen}
                  style={{ textAlign: 'left', padding: 0 }} onClick={() => setRecentOpen((v) => !v)}>
                  <span className="label">{recentOpen ? '▾' : '▸'} {tr('Recently finished')} · {recent.length}</span>
                </button>
                {recentOpen && recent.map(row)}
              </div>
            )}
            {q && (
              <div className="panel waiting">
                <div className="label">{tr('Tasks')} · {matches.length}</div>
                {matches.length === 0 ? <span className="muted">{tr('No tasks match the search')}</span> : matches.map(row)}
              </div>
            )}
          </>
        )
      })()}

      {form === 'project' && (
        <form onSubmit={submitProject} className="panel" style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="label">{tr('Name')}</div>
            <input autoFocus value={pName} onChange={(e) => setPName(e.target.value)} placeholder={tr('For example, Payments')} />
          </div>
          <div>
            <div className="label">{tr('Colour and icon')}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              {PROJECT_COLORS.map((c) => (
                <button key={c} type="button" onClick={() => setPColor(c)} aria-label={c}
                  style={{ width: 22, height: 22, borderRadius: 11, background: c, border: pColor === c ? '2px solid var(--text-strong, #fff)' : '2px solid transparent', cursor: 'pointer' }} />
              ))}
              <span style={{ width: 12 }} />
              {PROJECT_ICONS.map((i) => (
                <button key={i} type="button" onClick={() => setPIcon(i)}
                  style={{ fontSize: 18, background: pIcon === i ? 'var(--border, #262a33)' : 'transparent', border: '1px solid ' + (pIcon === i ? 'var(--border-strong, #3d4350)' : 'transparent'), borderRadius: 8, cursor: 'pointer', padding: '2px 5px' }}>{i}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="label">{tr('Project folder')}</div>
            {pPath && !pPicking ? (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span>{shortPath(pPath, home)}</span>
                <button type="button" className="link" onClick={() => setPPicking(true)}>{tr('change')}</button>
              </div>
            ) : (
              <DirPicker api={api} initial={home} onPick={(p) => { setPPath(p); setPPicking(false) }} />
            )}
          </div>
          <div><Btn primary type="submit" disabled={!pPath || busy}>{tr('Create project')}</Btn></div>
        </form>
      )}

      {form === 'task' && (
        <form onSubmit={submitTask} className="panel" style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="label">{tr('Title *')}</div>
            <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder={tr('What needs to be done')} />
          </div>
          <div>
            <div className="label">{tr('Project')}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Chip label={tr('Standalone tasks')} on={project === STANDALONE} onClick={() => setProject(STANDALONE)} />
              {projects.map((p) => <Chip key={p.path} label={p.name} on={project === p.path} onClick={() => setProject(p.path)} />)}
            </div>
          </div>
          <div>
            <div className="label">{tr('Short text (the description can be generated from it)')}</div>
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div>
            <div className="label">Jira</div>
            <input value={jira} onChange={(e) => setJira(e.target.value)} placeholder={tr('TASK-1234 (optional)')} />
          </div>
          <div><Btn primary type="submit" disabled={!title.trim() || busy}>{tr('Create task')}</Btn></div>
        </form>
      )}

      {cards.length === 0 && <EmptyState title={tr('No projects yet')} />}
      <div className="muted" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <span>{tr('Delivery check')}: {delivery.updated_at
          ? tr('updated {time}', { time: new Date(delivery.updated_at * 1000).toLocaleString() })
          : tr('not checked yet')}</span>
        <button type="button" className="link" disabled={busy || delivery.running}
          onClick={() => void run(() => api.post(`${API}/delivery/refresh`, {}))}>
          {delivery.running ? tr('Refreshing…') : tr('Refresh')}
        </button>
      </div>
      {projects.length > 1 && <div className="muted">{tr('Drag a project card onto another to change the order.')}</div>}
      <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {visibleCards.map((c) => {
          const movable = c.key !== STANDALONE
          return (
          <div key={c.key || 'standalone'} role="button" tabIndex={0}
            draggable={movable}
            className={`card glow${c.key === STANDALONE ? ' dashed' : ''}${dragKey === c.key ? ' dragging' : ''}${overKey === c.key && dragKey && dragKey !== c.key ? ' drop' : ''}`}
            style={{ '--c': c.color || 'var(--muted, #6f7581)' } as React.CSSProperties}
            onDragStart={movable ? (e) => { setDragKey(c.key); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.key) } : undefined}
            onDragOver={movable && dragKey ? (e) => { e.preventDefault(); setOverKey(c.key) } : undefined}
            onDragLeave={() => setOverKey((k) => (k === c.key ? null : k))}
            onDrop={movable && dragKey ? (e) => { e.preventDefault(); const from = dragKey; setDragKey(null); setOverKey(null); reorder(from, c.key) } : undefined}
            onDragEnd={() => { setDragKey(null); setOverKey(null) }}
            onClick={() => onOpen(c.key)} onKeyDown={(e) => { if (e.key === 'Enter') onOpen(c.key) }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: c.color || undefined }}>{c.icon ? `${c.icon} ` : ''}{c.name}</div>
              <div className="muted" style={{ wordBreak: 'break-all' }}>{c.path ? shortPath(c.path, home) : tr('no folder, launched in the home folder')}</div>
            </div>
            <Progress todos={c.todos} />
            <Dots todos={c.todos} />
            {c.key !== STANDALONE && delivery.projects[c.key]?.not_repo && (
              <span className="muted">⚠ {tr('Not a git repository: delivery is not checked.')}</span>
            )}
            {(() => {
              const n = c.todos.filter(notDelivered).length
              return n > 0 ? (
                <button type="button" className="chip" style={{ justifySelf: 'start', color: STAGE_COLOR.unpushed }}
                  onClick={(e) => { e.stopPropagation(); onOpen(c.key, FILTER_NOT_DELIVERED) }}
                  onKeyDown={(e) => e.stopPropagation()}>
                  {tr('Done, not delivered: {n}', { n })}
                </button>
              ) : null
            })()}
          </div>
          )
        })}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- project page

type AppConfig = {
  language: string; summary_dir: string; summary_dir_default: string; summary_dir_is_default: boolean; data_dir: string
}

// App-wide settings (language, summary folder). Stored by the backend in <data dir>/settings.json.
function AppSettings(props: {
  api: Api; run: Run; home: string; lang: Lang
  onClose: () => void; onSaved: (lang: Lang) => void
}) {
  const tr = useT()
  const { api, run, home, lang, onClose, onSaved } = props
  const [config, setConfig] = useState<AppConfig | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [pickLang, setPickLang] = useState<Lang>(lang)
  const [summary, setSummary] = useState('')
  const [editing, setEditing] = useState<PromptKind | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !editing) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, editing])

  useEffect(() => {
    api.get<AppConfig>(`${API}/settings`)
      .then((c) => { setConfig(c); setSummary(c.summary_dir_is_default ? '' : c.summary_dir) })
      .catch((e) => setLoadError(errText(e)))
  }, [])

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    void run(async () => {
      const saved = await api.put<AppConfig>(`${API}/settings`, { language: pickLang, summary_dir: summary.trim() })
      setConfig(saved)
      setSummary(saved.summary_dir_is_default ? '' : saved.summary_dir)
      onSaved(pickLang)
    }, tr('Settings saved'))
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="panel"
        style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 560, maxHeight: '85vh', overflowY: 'auto', background: 'var(--card, #161920)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>{tr('Application settings')}</span>
          <button type="button" className="link" onClick={onClose}>{tr('Close (Esc)')}</button>
        </div>

        {loadError && <div className="danger">{tr('Could not load data: {error}', { error: loadError })}</div>}

        <div>
          <div className="label">{tr('Language')}</div>
          <select value={pickLang} onChange={(e) => setPickLang(e.target.value as Lang)}>
            {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <div className="muted" style={{ marginTop: 4 }}>{tr('Also used for the prompts sent to agent sessions.')}</div>
        </div>

        <div>
          <div className="label">{tr('Summary folder')}</div>
          <input value={summary} onChange={(e) => setSummary(e.target.value)} disabled={!config}
            placeholder={config?.summary_dir_default ?? ''} style={{ width: '100%', boxSizing: 'border-box' }} />
          <div className="muted" style={{ marginTop: 4, wordBreak: 'break-all' }}>
            {tr('Where the end-of-session summary file is written. Empty means the default folder:')} {config && shortPath(config.summary_dir_default, home)}
          </div>
          <div style={{ marginTop: 6 }}>
            <Btn type="button" onClick={() => setSummary('')} disabled={!config}>{tr('Reset to default')}</Btn>
          </div>
        </div>

        <div>
          <div className="label">{tr('Prompts')}</div>
          <div className="muted" style={{ marginBottom: 4 }}>{tr('Text sent to agent sessions. Each prompt opens in its own editor.')}</div>
          {PROMPT_KINDS.map((kind) => (
            <div key={kind} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '6px 0', borderTop: '1px solid var(--border, #262a33)' }}>
              <span>{tr(PROMPT_LABEL[kind])}</span>
              <Btn type="button" onClick={() => setEditing(kind)}>{tr('Edit')}</Btn>
            </div>
          ))}
        </div>

        <div>
          <div className="label">{tr('Data folder')}</div>
          <div className="muted" style={{ wordBreak: 'break-all' }}>{config ? shortPath(config.data_dir, home) : '…'}</div>
          <div className="muted" style={{ marginTop: 4 }}>{tr('Read-only. Tasks and this file are stored here; do not share it.')}</div>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Btn type="button" onClick={onClose}>{tr('Cancel')}</Btn>
          <Btn type="submit" primary disabled={!config}>{tr('Save')}</Btn>
        </div>
      </form>
      {editing && <PromptEditor api={api} run={run} kind={editing} lang={lang} onClose={() => setEditing(null)} />}
    </div>
  )
}

type PromptKind = 'launch' | 'draft'
const PROMPT_KINDS: PromptKind[] = ['launch', 'draft']
const PROMPT_LABEL: Record<PromptKind, string> = {
  launch: 'Session start message',
  draft: 'Description generation prompt',
}
type PromptView = {
  kind: string; lang: string; text: string; default: string; custom: boolean; placeholders: string[]; required: string[]
}

// One prompt in one language. Opens on top of the settings window; Escape or a click outside closes only this one.
function PromptEditor(props: { api: Api; run: Run; kind: PromptKind; lang: Lang; onClose: () => void }) {
  const tr = useT()
  const { api, run, kind, onClose } = props
  const [pick, setPick] = useState<Lang>(props.lang)
  const [view, setView] = useState<PromptView | null>(null)
  const [text, setText] = useState('')
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    setView(null)
    setLoadError(null)
    api.get<PromptView>(`${API}/prompts/${kind}/${pick}`)
      .then((v) => { setView(v); setText(v.text) })
      .catch((e) => setLoadError(errText(e)))
  }, [kind, pick])

  const store = (body: { text: string }, ok: string) => {
    void run(async () => {
      const v = await api.put<PromptView>(`${API}/prompts/${kind}/${pick}`, body)
      setView(v)
      setText(v.text)
    }, ok)
  }

  const reset = () => {
    if (!window.confirm(tr('Reset this prompt to the built-in text?'))) return
    store({ text: '' }, tr('Prompt reset'))
  }

  const changed = view !== null && text !== view.text

  return (
    <div onClick={(e) => { e.stopPropagation(); onClose() }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1100, padding: 16 }}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); if (changed) store({ text }, tr('Prompt saved')) }}
        className="panel" style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 760, maxHeight: '90vh', overflowY: 'auto', background: 'var(--card, #161920)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>{tr(PROMPT_LABEL[kind])}</span>
          <button type="button" className="link" onClick={onClose}>{tr('Close (Esc)')}</button>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="muted">{tr('Language')}</span>
          <select value={pick} onChange={(e) => setPick(e.target.value as Lang)}>
            {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          {view && <span className="muted">{view.custom ? tr('Customised') : tr('Built-in default')}</span>}
        </div>

        {loadError && <div className="danger">{tr('Could not load data: {error}', { error: loadError })}</div>}

        <div className="muted">
          {tr('Placeholders in {braces} are filled in when the prompt is sent.')}{' '}
          {view && <>{tr('Placeholders:')} {view.placeholders.map((p) => `{${p}}`).join(' ')}. </>}
          {view && view.required.length > 0 && <>{tr('Must stay in the text:')} {view.required.map((p) => `{${p}}`).join(' ')}.</>}
        </div>

        <textarea value={text} onChange={(e) => setText(e.target.value)} disabled={!view} rows={20} spellCheck={false}
          style={{ width: '100%', boxSizing: 'border-box', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: 13, lineHeight: 1.5, resize: 'vertical' }} />

        <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Btn type="button" onClick={reset} disabled={!view || !view.custom}>{tr('Reset to built-in')}</Btn>
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn type="button" onClick={onClose}>{tr('Cancel')}</Btn>
            <Btn type="submit" primary disabled={!changed}>{tr('Save')}</Btn>
          </div>
        </div>
      </form>
    </div>
  )
}

function ProjectSettings(props: {
  api: Api; run: Run; project: Project; home: string; taskCount: number
  onClose: () => void; onMoved: (newPath: string) => void; onDeleted: () => void
}) {
  const tr = useT()
  const { api, run, project, home, taskCount, onClose, onMoved, onDeleted } = props
  const [name, setName] = useState(project.name)
  const [color, setColor] = useState(project.color)
  const [icon, setIcon] = useState(project.icon)
  const [path, setPath] = useState(project.path)
  const [picking, setPicking] = useState(false)
  const pb = project.playbook
  const [standards, setStandards] = useState((pb?.standards ?? []).join('\n'))
  const [fmt, setFmt] = useState(pb?.output_template ?? '')
  const [trustMode, setTrustMode] = useState<TrustMode>(pb?.default_trust == null ? 'task' : pb.default_trust ? 'on' : 'off')
  const [mcp, setMcp] = useState((pb?.mcp_allowed ?? []).join('\n'))
  const [check, setCheck] = useState<PathCheck | null>(null)
  const [warnings, setWarnings] = useState<Warning[]>([])
  const standardList = linesOf(standards)
  const mcpList = linesOf(mcp)
  const tooLong = fmt.length + standardList.reduce((n, p) => n + p.length + 3, 0) > PLAYBOOK_MAX
  const playbookBody = () => {
    const fmtTrim = fmt.trim()
    if (!standardList.length && !fmtTrim && trustMode === 'task' && !mcpList.length) return null
    return { standards: standardList, output_template: fmt, default_trust: trustMode === 'task' ? null : trustMode === 'on', mcp_allowed: mcpList }
  }
  const warningText = (w: Warning) => w.code === 'missing_path' ? tr('Not found in the vault: {path}', { path: w.path ?? '' })
    : w.code === 'no_vault' ? tr('The vault folder does not exist: {path}', { path: w.path ?? '' })
    : tr('The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const body: Record<string, unknown> = { name: name.trim(), color, icon, playbook: playbookBody() }
    const moved = path !== project.path
    if (moved) body.path = path
    void run(async () => {
      const res = await api.patch<{ warnings?: Warning[] }>(`${API}/projects?path=${encodeURIComponent(project.path)}`, body)
      const left = res?.warnings ?? []
      if (moved) onMoved(path)
      if (left.length) setWarnings(left)  // saved; the warnings stay on screen until the dialog is closed
      else onClose()
    }, tr('Settings saved'))
  }

  const checkPaths = () => {
    void run(async () => { setCheck(await api.post<PathCheck>(`${API}/projects/playbook/check`, { standards: standardList })) })
  }

  const remove = () => {
    if (taskCount > 0 || !window.confirm(tr('Delete project “{name}”?', { name: project.name }))) return
    void run(async () => {
      await api.del(`${API}/projects?path=${encodeURIComponent(project.path)}`)
      onClose()
      onDeleted()
    }, tr('Project deleted'))
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="panel"
        style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 560, maxHeight: '85vh', overflowY: 'auto', background: 'var(--card, #161920)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>{tr('Project settings')}</span>
          <button type="button" className="link" onClick={onClose}>{tr('Close (Esc)')}</button>
        </div>

        <div>
          <div className="label">{tr('Name')}</div>
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <div className="label">{tr('Colour and icon')}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            {PROJECT_COLORS.map((c) => (
              <button key={c} type="button" onClick={() => setColor(c)} aria-label={c}
                style={{ width: 22, height: 22, borderRadius: 11, background: c, border: color === c ? '2px solid var(--text-strong, #fff)' : '2px solid transparent', cursor: 'pointer' }} />
            ))}
            <span style={{ width: 12 }} />
            {PROJECT_ICONS.map((i) => (
              <button key={i} type="button" onClick={() => setIcon(i)}
                style={{ fontSize: 18, background: icon === i ? 'var(--border, #262a33)' : 'transparent', border: '1px solid ' + (icon === i ? 'var(--border-strong, #3d4350)' : 'transparent'), borderRadius: 8, cursor: 'pointer', padding: '2px 5px' }}>{i}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="label">{tr('Project folder')}</div>
          <div className="muted" style={{ wordBreak: 'break-all', color: path !== project.path ? 'var(--warn, #e0b84f)' : undefined }}>
            {shortPath(path, home)}{path !== project.path && '  ' + tr('(will be changed)')}
          </div>
          {!picking ? (
            <div style={{ marginTop: 6 }}><Btn onClick={() => setPicking(true)}>{tr('Change folder')}</Btn></div>
          ) : (
            <div style={{ marginTop: 8 }}>
              <DirPicker api={api} initial={path || home} onPick={(p) => { setPath(p); setPicking(false) }} />
              <div style={{ marginTop: 6 }}><Btn onClick={() => setPicking(false)}>{tr('Cancel choice')}</Btn></div>
            </div>
          )}
          {path !== project.path && (
            <div className="muted" style={{ marginTop: 6 }}>{tr('Project tasks will move to the new folder. Sessions already running stay in the old one.')}</div>
          )}
        </div>

        <div style={{ display: 'grid', gap: 10, borderTop: '1px solid var(--border, #262a33)', paddingTop: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{tr('Playbook')}</div>
          <div className="muted">{tr('Standards and the response format go into the first message of each new session. Running sessions are not changed.')}</div>
          <div>
            <div className="label">{tr('Standards: note paths in the Obsidian vault, one per line')}</div>
            <textarea rows={4} value={standards} onChange={(e) => { setStandards(e.target.value); setCheck(null) }} />
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginTop: 6 }}>
              <Btn onClick={checkPaths}>{tr('Check paths')}</Btn>
              {check && <span className="muted">{check.vault_ok ? tr('Vault: {path}', { path: check.vault }) : tr('The vault folder does not exist: {path}', { path: check.vault })}</span>}
            </div>
            {check?.paths.map((row) => (
              <div key={row.path} className="muted" style={{ color: row.exists ? undefined : 'var(--warn, #e0b84f)' }}>
                {row.path} - {row.exists ? tr('Found') : tr('Not found')}
              </div>
            ))}
          </div>
          <div>
            <div className="label">{tr('Response format')}</div>
            <textarea rows={6} maxLength={PLAYBOOK_MAX} value={fmt} onChange={(e) => setFmt(e.target.value)} />
            <div className="muted">{tr('{count} of {max} characters', { count: fmt.length, max: PLAYBOOK_MAX })}</div>
            {tooLong && <div style={{ color: 'var(--warn, #e0b84f)' }}>{tr('The format and the standards are longer than the first message allows: the format goes to a file, and the message refers to it.')}</div>}
          </div>
          <div>
            <div className="label">{tr('Default trust for the tasks')}</div>
            <select value={trustMode} onChange={(e) => setTrustMode(e.target.value as TrustMode)}>
              <option value="task">{tr('Each task decides')}</option>
              <option value="on">{tr('On')}</option>
              <option value="off">{tr('Off')}</option>
            </select>
            <div className="muted">{tr('Used when a task has no trust setting of its own.')}</div>
          </div>
          <div>
            <div className="label">{tr('MCP servers the project needs, one per line')}</div>
            <textarea rows={2} value={mcp} onChange={(e) => setMcp(e.target.value)} />
            <div className="muted">{tr('Allow them in KiroCrew at the first launch.')}</div>
          </div>
          {warnings.length > 0 && (
            <div style={{ display: 'grid', gap: 4, color: 'var(--warn, #e0b84f)' }}>
              <div>{tr('Saved. Check the warnings below.')}</div>
              {warnings.map((w, i) => <div key={i}>{warningText(w)}</div>)}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Btn primary type="submit" disabled={!name.trim()}>{tr('Save')}</Btn>
          <Btn onClick={onClose}>{tr('Cancel')}</Btn>
          <span style={{ marginLeft: 'auto' }} />
          {taskCount === 0
            ? <button type="button" className="link danger" onClick={remove}>{tr('Delete project')}</button>
            : <span className="muted">{tr('You can delete it once the project has no tasks ({count})', { count: taskCount })}</span>}
        </div>
      </form>
    </div>
  )
}

function ProjectPage(props: {
  projectKey: string; todos: Todo[]; projects: Project[]; home: string; busy: boolean
  run: Run; api: Api; navigate: (to: string) => void; onBack: () => void; onPathChange: (key: string) => void
  initialTaskId?: string | null; initialFilter?: string | null; notRepo?: boolean
}) {
  const tr = useT()
  const { projectKey, todos, projects, home, busy, run, api, navigate, onBack, onPathChange, initialTaskId, initialFilter, notRepo } = props
  const meta = projects.find((p) => p.path === projectKey)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const name = projectKey === STANDALONE ? tr('Standalone tasks') : (meta?.name ?? projectKey)
  const accent = meta?.color || undefined
  const [filter, setFilter] = useState<Status | 'all' | typeof FILTER_NOT_DELIVERED>(
    initialFilter === FILTER_NOT_DELIVERED ? FILTER_NOT_DELIVERED : 'all')
  const [liveFilter, setLiveFilter] = useState<'all' | 'working' | 'attention'>('all')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [jira, setJira] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(initialTaskId ?? null)
  const headRef = useRef<HTMLDivElement>(null)
  useStickyHeight(headRef, '--pp-head-h')
  useEffect(() => {
    if (projectKey === STANDALONE) return
    let alive = true
    const load = () => api.get<ProjectUsage>(`${API}/projects/usage?path=${encodeURIComponent(projectKey)}`)
      .then((u) => { if (alive) setSpend(u) }).catch(() => undefined)
    void load()
    const timer = setInterval(() => void load(), 30000)
    return () => { alive = false; clearInterval(timer) }
  }, [api, projectKey])
  const [spend, setSpend] = useState<ProjectUsage | null>(null)
  const [query, setQuery] = useState('')
  const [showCancelled, setShowCancelled] = useState(false)
  const nowSec = Date.now() / 1000
  const staleCancelled = todos.filter((t) => hiddenCancelled(t, nowSec)).length
  const pool = showCancelled ? todos : todos.filter((t) => !hiddenCancelled(t, nowSec))

  const byStatus = filter === 'all' ? pool
    : filter === FILTER_NOT_DELIVERED ? pool.filter(notDelivered)
    : pool.filter((t) => t.status === filter)
  const shown = filter !== 'running' || liveFilter === 'all' ? byStatus
    : liveFilter === 'working' ? byStatus.filter((t) => t.live === 'working')
    : byStatus.filter((t) => !!t.live && t.live !== 'working')
  const listed = shown
    .filter((t) => !query.trim() || t.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => lastActivity(b) - lastActivity(a))
  const selected = listed.find((t) => t.id === selectedId) ?? listed[0] ?? null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos`, { title, description: text, jira_key: jira, project: projectKey })
      setTitle(''); setText(''); setJira(''); setShowForm(false)
    }, tr('Task created'))
  }

  return (
    <>
      {settingsOpen && meta && (
        <ProjectSettings api={api} run={run} project={meta} home={home} taskCount={todos.length}
          onClose={() => setSettingsOpen(false)} onMoved={onPathChange} onDeleted={onBack} />
      )}
      <div ref={headRef} className="pp-head" style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <button type="button" className="back-btn" onClick={onBack}>{tr('← All projects')}</button>
        <span style={{ fontSize: 20, fontWeight: 600, color: accent }}>{meta?.icon ? `${meta.icon} ` : ''}{name}</span>
        {projectKey !== STANDALONE && <span className="muted">{shortPath(projectKey, home)}</span>}
        {notRepo && <span className="muted">⚠ {tr('Not a git repository: delivery is not checked.')}</span>}
        {projectKey !== STANDALONE && spend && spend.sessions > 0 && (
          <span className="muted">{tr('Spent: {credits} credits in {sessions} sessions', { credits: spend.credits.toFixed(2), sessions: spend.sessions })}</span>
        )}
        {projectKey !== STANDALONE && meta && (
          <button type="button" className="link" style={{ marginLeft: 'auto' }} onClick={() => setSettingsOpen(true)}>{tr('Project settings')}</button>
        )}
      </div>
      <div className="pp-layout">
        <aside className="pp-side">
          <Progress todos={todos} />
          <input className="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tr('Search tasks…')} />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip label={tr('All')} count={pool.length} on={filter === 'all'} color="var(--text, #e8e8ea)" onClick={() => { setFilter('all'); setLiveFilter('all') }} />
            {STATUSES.map((s) => (
              <Chip key={s} label={tr(STATUS_LABEL[s])} count={pool.filter((t) => t.status === s).length}
                on={filter === s} color={STATUS_COLOR[s]} onClick={() => { setFilter(s); setLiveFilter('all') }} />
            ))}
            <Chip label={tr('Not delivered')} count={pool.filter(notDelivered).length} color={STAGE_COLOR.unpushed}
              on={filter === FILTER_NOT_DELIVERED} onClick={() => { setFilter(FILTER_NOT_DELIVERED); setLiveFilter('all') }} />
            {(staleCancelled > 0 || showCancelled) && (
              <Chip label={tr('Show cancelled')} count={staleCancelled} color={STATUS_COLOR.cancelled} on={showCancelled}
                onClick={() => setShowCancelled(!showCancelled)} />
            )}
          </div>
          {filter === 'running' && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <span className="muted">{tr('Session state:')}</span>
              <Chip label={tr('All')} count={byStatus.length} on={liveFilter === 'all'} color="var(--text, #e8e8ea)" onClick={() => setLiveFilter('all')} />
              <Chip label={tr('Thinking')} count={byStatus.filter((t) => t.live === 'working').length}
                on={liveFilter === 'working'} color={LIVE_COLOR.working} onClick={() => setLiveFilter('working')} />
              <Chip label={tr('Waiting for you')} count={byStatus.filter((t) => !!t.live && t.live !== 'working').length}
                on={liveFilter === 'attention'} color={LIVE_COLOR.idle} onClick={() => setLiveFilter('attention')} />
            </div>
          )}
          <Btn primary onClick={() => setShowForm(!showForm)}>{showForm ? tr('Close') : tr('New task')}</Btn>
          {showForm && (
        <form onSubmit={submit} className="panel" style={{ display: 'grid', gap: 12 }}>
          <div>
            <div className="label">{tr('Title *')}</div>
            <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder={tr('What needs to be done')} />
          </div>
          <div>
            <div className="label">{tr('Short text (the description can be generated from it)')}</div>
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div>
            <div className="label">Jira</div>
            <input value={jira} onChange={(e) => setJira(e.target.value)} placeholder={tr('TASK-1234 (optional)')} />
          </div>
          <div><Btn primary type="submit" disabled={!title.trim() || busy}>{tr('Create task')}</Btn></div>
        </form>
          )}

          <span className="muted">{tr('Latest activity first')}</span>
          <div className="tlist">
            {listed.length === 0 && <span className="muted">{todos.length === 0 ? tr('No tasks yet') : tr('No tasks with this status')}</span>}
            {listed.map((t) => (
              <button key={t.id} type="button" className={`tcard${selected?.id === t.id ? ' sel' : ''}`}
                style={{ '--proj': accent || 'var(--info, #6c9fff)' } as React.CSSProperties} onClick={() => setSelectedId(t.id)}>
                <span className="tc-top">
                  <StatusPills todo={t} />
                  {t.jira_key && <span className="muted">{t.jira_key}</span>}
                </span>
                <span className="tc-title">{t.title}</span>
              </button>
            ))}
          </div>
        </aside>
        <section className="pp-main">
          {selected
            ? <TaskRow key={selected.id} todo={selected} open detail onToggle={() => {}} projects={projects} busy={busy} run={run} api={api} navigate={navigate} siblings={todos} />
            : <EmptyState title={todos.length === 0 ? tr('No tasks yet') : tr('No tasks with this status')} />}
        </section>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- task row

function TaskRow(props: {
  todo: Todo; open: boolean; onToggle: () => void; projects: Project[]; busy: boolean
  run: Run; api: Api; navigate: (to: string) => void; detail?: boolean; siblings?: Todo[]
}) {
  const tr = useT()
  const { todo: t, open, onToggle, projects, busy, run, api, navigate, detail, siblings } = props
  const [reply, setReply] = useState('')
  const [wt, setWt] = useState<WorktreeInfo | null>(null)
  const wtPath = t.worktree_path ?? ''
  useEffect(() => {
    if (!detail || !wtPath) { setWt(null); return }
    let alive = true
    api.get<WorktreeInfo>(`${API}/todos/${t.id}/worktree`).then((d) => { if (alive) setWt(d) }).catch(() => undefined)
    return () => { alive = false }
  }, [detail, t.id, wtPath, t.status, t.version, api])
  const notify = useNotify()
  const [reasonOpen, setReasonOpen] = useState(false)
  const [reason, setReason] = useState(t.blocked_reason)
  const [editing, setEditing] = useState(false)
  const [eTitle, setETitle] = useState(t.title)
  const [eDesc, setEDesc] = useState(t.description)
  const [eJira, setEJira] = useState(t.jira_key)
  const [draft, setDraft] = useState(t.draft_description || t.description)
  const [redraft, setRedraft] = useState(false)
  const [dCriteria, setDCriteria] = useState((t.draft_acceptance ?? []).join('\n'))
  const [editingCriteria, setEditingCriteria] = useState(false)
  const [eCriteria, setECriteria] = useState('')
  const [forceOpen, setForceOpen] = useState(false)
  const [forceReason, setForceReason] = useState('')
  const [note, setNote] = useState('')
  const [when, setWhen] = useState('')
  const [moving, setMoving] = useState(false)
  const openFile = useContext(OpenFileContext)

  useEffect(() => { setDraft(t.draft_description || t.description) }, [t.draft_description, t.description])
  useEffect(() => { setDCriteria((t.draft_acceptance ?? []).join('\n')) }, [t.draft_acceptance])
  useEffect(() => {
    // Opening a finished or blocked task in detail view counts as seeing it.
    const unseen = (t.status === 'done' || t.status === 'blocked') && (!t.seen_at || (t.updated_at ?? 0) > t.seen_at)
    if (detail && unseen) void api.post(`${API}/todos/${t.id}/seen`, {}).catch(() => undefined)
  }, [detail, t.id, t.status, t.updated_at, t.seen_at, api])

  const setStatus = (status: Status, extra: { reason?: string; by_hand?: boolean } = {}) =>
    run(() => api.post(`${API}/todos/${t.id}/status`, { version: t.version, status, ...extra }), tr('Status updated'))

  const pickStatus = (s: Status) => {
    if (s === 'blocked') { setReasonOpen(true); return }
    setReasonOpen(false)
    // Done picked in the app is the person's own close: no reviewer run (the check stays for agents and the CLI).
    void setStatus(s, s === 'done' ? { by_hand: true } : {})
  }

  const submitReason = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reason.trim()) return
    setReasonOpen(false)
    void setStatus('blocked', { reason })
  }

  const moveTo = (project: string) => {
    setMoving(false)
    if (project === t.project) return
    void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, project }), tr('Task moved'))
  }

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!eTitle.trim() || busy) return
    void run(async () => {
      await api.patch(`${API}/todos/${t.id}`, { version: t.version, title: eTitle, description: eDesc, jira_key: eJira })
      setEditing(false)
    }, tr('Saved'))
  }

  const submitNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (!note.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos/${t.id}/notes`, { text: note })
      setNote('')
    }, tr('Note added'))
  }

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reply.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos/${t.id}/reply`, { version: t.version, text: reply })
      setReply('')
    }, tr('Reply sent'))
  }

  const approve = () => {
    const text = draft.trim()
    if (!text || busy) return
    const acceptance = dCriteria.split('\n').map((c) => c.trim()).filter(Boolean)
    void run(() => api.post(`${API}/todos/${t.id}/approve`, { description: text, acceptance }), tr('Description approved'))
    setRedraft(false)
  }

  const saveCriteria = (e: React.FormEvent) => {
    e.preventDefault()
    const acceptance = eCriteria.split('\n').map((c) => c.trim()).filter(Boolean)
    void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, acceptance }), tr('Saved'))
    setEditingCriteria(false)
  }

  const forceDone = (e: React.FormEvent) => {
    e.preventDefault()
    if (!forceReason.trim()) return
    setForceOpen(false)
    void run(() => api.post(`${API}/todos/${t.id}/force-done`, { version: t.version, reason: forceReason }), tr('Closed without the check'))
    setForceReason('')
  }

  const canLaunch = !!t.description && t.status !== 'running'
  const [usage, setUsage] = useState<Usage | null>(null)
  useEffect(() => {
    if (!open || !t.launched_session_id) return
    let alive = true
    api.get<Usage>(`${API}/todos/${t.id}/usage`).then((u) => { if (alive) setUsage(u) }).catch(() => { if (alive) setUsage({ available: false }) })
    return () => { alive = false }
  }, [open, t.id, t.launched_session_id])
  const [turns, setTurns] = useState<SessionTurn[] | null>(null)
  useEffect(() => {
    // The detail view shows the session with ChatEmbed, which follows it itself: no second poll there.
    if (detail || !open || !t.launched_session_id) return
    let alive = true
    const load = () => api.get<{ turns: SessionTurn[] }>(`${API}/todos/${t.id}/session`)
      .then((d) => { if (alive) setTurns(d.turns ?? []) }).catch(() => { if (alive) setTurns([]) })
    void load()
    const timer = setInterval(() => void load(), 10000)
    return () => { alive = false; clearInterval(timer) }
  }, [open, detail, t.id, t.launched_session_id, t.live, api])
  const projectMeta = projects.find((p) => p.path === t.project)
  const projectName = projectMeta?.name ?? (t.project ? t.project : tr('Standalone'))

  return (
    <div className="row">
      {!detail && <div className="rowline">
        <button type="button" onClick={onToggle} style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}>
          <StatusPills todo={t} />
        </button>
        <DeliveryBadge todo={t} api={api} />
        <span className="title" onClick={onToggle} style={{ flexShrink: 0, maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</span>
        <span onClick={onToggle} className="muted"
          style={{ flex: '1 1 0%', width: 0, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', cursor: 'pointer' }}>
          {t.summary ? tr('Summary: {summary}', { summary: t.summary }) : t.description ? t.description.split('\n')[0] : tr('Description not approved')}
        </span>
        {t.jira_key && <span className="muted">{t.jira_key}</span>}
        <span className="pill" style={{ color: projectMeta?.color || 'var(--muted-strong, #aab0bb)', borderColor: projectMeta?.color || 'var(--border-strong, #3a3f4b)', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {projectMeta?.icon ? `${projectMeta.icon} ` : ''}{projectName}
        </span>
        {t.launched_session_id && (
          <button type="button" className="sessbtn"
            title={tr('Open the session this task runs in')}
            onClick={() => navigate(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`)}>{tr('Open session →')}</button>
        )}
        <button type="button" className="link" onClick={onToggle}>{open ? tr('collapse') : tr('details')}</button>
      </div>}

      {detail && (
        <div className="detail-head">
          <span>{t.title}</span>
          {t.jira_key && <span className="muted">{t.jira_key}</span>}
          <DeliveryBadge todo={t} api={api} interactive />
          {t.launched_session_id && (
            <button type="button" className="sessbtn" style={{ marginLeft: 'auto' }}
              onClick={() => navigate(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`)}>{tr('Open session →')}</button>
          )}
        </div>
      )}
      {(open || detail) && (
        <div className="fold">
          <div className="section">
            <div className="label">{tr('Status')}</div>
            {t.live && (
              <div style={{ color: LIVE_COLOR[t.live], fontSize: 13 }}>
                {tr('Session:')} {tr(LIVE_LABEL[t.live])}
              </div>
            )}
            {t.live === 'stalled' && (
              <button type="button" className="sessbtn"
                title={tr('Stops the turn that runs in the session. The task keeps its status.')}
                onClick={() => void run(() => api.post(`${API}/todos/${t.id}/stop`, {}), tr('Turn stopped'))}>{tr('Stop turn')}</button>
            )}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {STATUSES.filter((s) => s !== 'verifying' || t.status === 'verifying').map((s) => (
                <Chip key={s} label={tr(STATUS_LABEL[s])} on={t.status === s} color={STATUS_COLOR[s]} disabled={busy}
                  onClick={() => pickStatus(s)} />
              ))}
            </div>
            {t.status === 'verifying' && (
              <div className="muted">
                <span style={{ display: 'inline-block', animation: 'tdb-spin 1s linear infinite' }}>◌</span>{' '}
                {tr('Checking the acceptance criteria…')}
              </div>
            )}
            {t.status !== 'done' && t.status !== 'cancelled' && (
              forceOpen ? (
                <form onSubmit={forceDone} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input autoFocus style={{ flex: 1, minWidth: 200 }} value={forceReason} onChange={(e) => setForceReason(e.target.value)}
                    placeholder={tr('Why it is closed without the check')} />
                  <Btn primary type="submit" disabled={!forceReason.trim() || busy}>{tr('Close without the check')}</Btn>
                  <Btn onClick={() => setForceOpen(false)}>{tr('Cancel')}</Btn>
                </form>
              ) : (
                <div><button type="button" className="link" onClick={() => setForceOpen(true)}>{tr('Close by force')}</button></div>
              )
            )}
            {reasonOpen && (
              <form onSubmit={submitReason} style={{ display: 'flex', gap: 8 }}>
                <input autoFocus style={{ flex: 1 }} placeholder={tr('Reason for blocking (Enter to save)')} value={reason}
                  onChange={(e) => setReason(e.target.value)} />
                <Btn primary type="submit" disabled={!reason.trim() || busy}>{tr('Block')}</Btn>
                <Btn onClick={() => setReasonOpen(false)}>{tr('Cancel')}</Btn>
              </form>
            )}
            {t.blocked_reason && t.status === 'blocked' && <div className="danger">{tr('Reason: {reason}', { reason: t.blocked_reason })}</div>}
          </div>

          <div className="section">
            <div className="label">{tr('Project')}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip label={tr('Standalone tasks')} on={t.project === STANDALONE} disabled={busy} onClick={() => moveTo(STANDALONE)} />
              {projects.map((p) => (
                <Chip key={p.path} label={p.name} on={t.project === p.path} disabled={busy} onClick={() => moveTo(p.path)} />
              ))}
              {!moving && <button type="button" className="link" onClick={() => setMoving(true)}>{tr('move…')}</button>}
            </div>
          </div>

          {t.summary && (
            <div className="section">
              <div className="label">{tr('Session summary')}</div>
              <textarea readOnly value={t.summary} rows={3} className="resizable"
                onFocus={(e) => e.currentTarget.select()} />
              <div>
                <Btn onClick={() => { void navigator.clipboard?.writeText(t.summary); notify(tr('Summary copied'), { type: 'success' }) }}>{tr('Copy summary')}</Btn>
              </div>
            </div>
          )}

          <div className="section">
            <div className="label">{tr('Description')}</div>
            {editing ? (
              <form onSubmit={submitEdit} style={{ display: 'grid', gap: 8 }}>
                <input autoFocus value={eTitle} onChange={(e) => setETitle(e.target.value)} placeholder={tr('Name')} />
                <textarea rows={5} value={eDesc} onChange={(e) => setEDesc(e.target.value)} />
                <input value={eJira} onChange={(e) => setEJira(e.target.value)} placeholder="Jira" />
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn primary type="submit" disabled={!eTitle.trim() || busy}>{tr('Save')}</Btn>
                  <Btn onClick={() => setEditing(false)}>{tr('Cancel')}</Btn>
                </div>
              </form>
            ) : (
              <>
                <div style={{ lineHeight: 1.55, overflowWrap: 'anywhere' }}>{t.description ? <MarkdownRenderer content={t.description} /> : <span className="muted">{tr('Not approved yet')}</span>}</div>
                <div><button type="button" className="link" onClick={() => { setETitle(t.title); setEDesc(t.description); setEJira(t.jira_key); setEditing(true) }}>{tr('edit')}</button></div>
              </>
            )}
          </div>

          <div className="section">
            <div className="label">{tr('Acceptance criteria')}</div>
            {editingCriteria ? (
              <form onSubmit={saveCriteria} style={{ display: 'grid', gap: 8 }}>
                <textarea rows={4} value={eCriteria} onChange={(e) => setECriteria(e.target.value)} placeholder={tr('One criterion per line')} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn primary type="submit" disabled={busy}>{tr('Save')}</Btn>
                  <Btn onClick={() => setEditingCriteria(false)}>{tr('Cancel')}</Btn>
                </div>
              </form>
            ) : (
              <>
                {(t.acceptance ?? []).length === 0
                  ? <span className="muted">{tr('No criteria yet: done needs them, or close the task by force.')}</span>
                  : <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 3 }}>{(t.acceptance ?? []).map((c, i) => <li key={i} style={{ overflowWrap: 'anywhere' }}>{c}</li>)}</ol>}
                <div><button type="button" className="link" onClick={() => { setECriteria((t.acceptance ?? []).join('\n')); setEditingCriteria(true) }}>{tr('edit')}</button></div>
              </>
            )}
            {t.verdict && <VerdictView verdict={t.verdict} />}
            {t.status === 'blocked' && t.verdict?.mode === 'verifier' && (
              // The reviewer checks what it can; what it could not check waits here for the person, one click.
              <div style={{ display: 'grid', gap: 8, padding: 10, border: '1px solid var(--warn, #e0b84f)', borderRadius: 8 }}>
                <div className="label">{tr('Your check')}</div>
                {t.verdict.items.some((i) => i.verdict === 'fail') ? (
                  <>
                    <span className="danger">{tr('A criterion is not done: fix it, then check again.')}</span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <Btn primary onClick={() => void run(() => api.post(`${API}/todos/${t.id}/recheck`, { version: t.version }), tr('Check started'))} disabled={busy}>{tr('Check again')}</Btn>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="muted">{tr('The reviewer could not check these. Check them yourself, then confirm or check again.')}</span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <Btn primary onClick={() => void run(() => api.post(`${API}/todos/${t.id}/confirm`, { version: t.version }), tr('Closed after your confirmation'))} disabled={busy}>{tr('Confirm: the criteria are done')}</Btn>
                      <Btn onClick={() => void run(() => api.post(`${API}/todos/${t.id}/recheck`, { version: t.version }), tr('Check started'))} disabled={busy}>{tr('Check again')}</Btn>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {(!t.description || redraft || !!t.draft_description) ? (
            <div className="section">
              <div className="label">{tr('Draft')}</div>
              <textarea className="resizable" rows={5} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={tr('Write a description or generate a draft')} />
              <div className="label">{tr('Acceptance criteria (one per line)')}</div>
              <textarea rows={3} value={dCriteria} onChange={(e) => setDCriteria(e.target.value)} placeholder={tr('One criterion per line')} />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Btn onClick={() => void run(() => api.post(`${API}/todos/${t.id}/generate`, {}), tr('Draft ready'))} disabled={busy}>{tr('Generate')}</Btn>
                <Btn primary onClick={approve} disabled={busy || !draft.trim()}>{tr('Approve description')}</Btn>
                {redraft && <Btn onClick={() => setRedraft(false)}>{tr('Cancel')}</Btn>}
              </div>
            </div>
          ) : (
            <div><button type="button" className="link" onClick={() => { setDraft(t.description); setRedraft(true) }}>{tr('New draft (overwrite description)')}</button></div>
          )}

          <div className="section">
            <div className="label">{tr('Progress notes')}</div>
            {(t.notes ?? []).length === 0 && <span className="muted">{tr('no notes yet: the session writes them as it goes')}</span>}
            {(t.notes ?? []).map((n) => (
              <div key={n.at} style={{ fontSize: 13 }}>
                <span className="muted">{new Date(n.at * 1000).toLocaleString()} · </span><span style={{ overflowWrap: 'anywhere' }}>{n.text}</span>
              </div>
            ))}
            <form onSubmit={submitNote} style={{ display: 'flex', gap: 8 }}>
              <input style={{ flex: 1 }} placeholder={tr('Add a note (Enter)')} value={note} onChange={(e) => setNote(e.target.value)} />
              <Btn type="submit" disabled={!note.trim() || busy}>{tr('Add')}</Btn>
            </form>
          </div>

          {t.launched_session_id && (
            <div className="section">
              <div className="label">{tr('Session')}</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                {t.live
                  ? <span style={{ color: LIVE_COLOR[t.live] }}>● {tr(LIVE_LABEL[t.live])}</span>
                  : <span className="muted">{tr(STATUS_LABEL[t.status])}</span>}
                <button type="button" className="sessbtn" onClick={() => navigate(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`)}>{tr('Open session →')}</button>
              </div>
              {t.status === 'blocked' && (
                <form onSubmit={submitReply} style={{ display: 'flex', gap: 8 }}>
                  <input style={{ flex: 1 }} placeholder={tr('Answer the agent (Enter)')} value={reply} onChange={(e) => setReply(e.target.value)} />
                  <Btn type="submit" primary disabled={!reply.trim() || busy}>{tr('Reply to the agent →')}</Btn>
                </form>
              )}
              {detail && (
                <div style={{ height: 420, display: 'flex', flexDirection: 'column', border: '1px solid var(--border, #262a33)', borderRadius: 8, overflow: 'hidden' }}>
                  <ChatEmbed slotKey={t.launched_session_id} frameless startAtBottom onFileOpen={(path) => openFile(path)} />
                </div>
              )}
              {(t.sessions ?? []).length > 1 && (
                <div className="muted" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span>{tr('Earlier launches:')}</span>
                  {(t.sessions ?? []).slice(0, -1).reverse().map((s) => (
                    <button key={s.key} type="button" className="link"
                      onClick={() => navigate(`/chat?sid=${encodeURIComponent(s.key)}`)}>{new Date(s.at * 1000).toLocaleString()}</button>
                  ))}
                </div>
              )}
              {!detail && turns && turns.length === 0 && <span className="muted">{tr('no transcript yet')}</span>}
              {!detail && (turns ?? []).slice(-3).map((turn, i) => (
                <div key={i} className="turn">
                  <div className="muted">{turn.time ? new Date(turn.time * 1000).toLocaleString() : ''}</div>
                  <div className="tq">{turn.prompt}</div>
                  {turn.reply && <div className="ta">{turn.reply}</div>}
                </div>
              ))}
            </div>
          )}

          {t.launched_session_id && (
            <div className="section">
              <div className="label">{tr('Usage')}</div>
              {usage?.available ? (
                <div className="muted" style={{ lineHeight: 1.6 }}>
                  {tr('{credits} credits · {turns} turns · {steps} steps · {minutes} min', {
                    credits: (usage.credits ?? 0).toFixed(2), turns: usage.turns ?? 0, steps: usage.steps ?? 0,
                    minutes: Math.round((usage.duration_ms ?? 0) / 60000),
                  })}
                  <div>{tr('context ≈ {tokens} tokens (estimate)', { tokens: (usage.context_tokens ?? 0).toLocaleString() })}</div>
                  <div>{tr('Credits are KiroCrew units, not tokens.')}</div>
                </div>
              ) : (
                <span className="muted">{usage ? tr('no usage data for this session') : tr('loading…')}</span>
              )}
            </div>
          )}

          <div className="section">
            <div className="label">{tr('Launch')}</div>
            {!t.project && <span className="muted">{tr('Without a project it launches in the home folder.')}</span>}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <Btn primary disabled={busy || !canLaunch}
                onClick={() => void run(() => api.post(`${API}/todos/${t.id}/launch`, {}), tr('Session launched'))}>
                {tr('Launch in a new session')}
              </Btn>
              {!t.description && <span className="muted">{tr('approve the description first')}</span>}
            </div>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <input type="checkbox" checked={(t.trust ?? projectMeta?.playbook?.default_trust ?? true) !== false} disabled={busy} style={{ width: 'auto', margin: 0, flex: '0 0 auto' }}
                onChange={(e) => void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, trust: e.target.checked }), tr('Saved'))} />
              <span>{tr('Trust mode: no approval prompts for tools')}</span>
              <span className="muted">{tr('On by default. Scheduled runs go unattended, so turn it off if you want to approve each tool call.')}</span>
            </label>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <input type="checkbox" checked={!!t.worktree} disabled={busy || !t.project} style={{ width: 'auto', margin: 0, flex: '0 0 auto' }}
                onChange={(e) => void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, worktree: e.target.checked }), tr('Saved'))} />
              <span>{tr('Isolate in a git worktree')}</span>
              <span className="muted">{tr('Its own folder and branch, so tasks of one project run in parallel.')}</span>
            </label>
            {t.worktree_path && (
              <div style={{ display: 'grid', gap: 6 }}>
                <div className="label">{tr('Worktree')}</div>
                <div>
                  🌿 <b>{t.worktree_branch}</b>
                  {wt && (wt.exists
                    ? <span className="muted"> · {tr('{n} commits past the base', { n: wt.ahead ?? 0 })} · {wt.dirty ? tr('uncommitted changes') : tr('clean')}</span>
                    : <span className="muted"> · {tr('folder removed')}</span>)}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Btn primary disabled={busy || t.status !== 'done' || !wt?.exists || !!wt?.dirty}
                    onClick={() => void run(() => api.post(`${API}/todos/${t.id}/worktree/merge-request`, {}), tr('Merge request opened'))}>
                    {tr('Open merge request')}
                  </Btn>
                  <Btn disabled={busy || t.status === 'running' || !wt?.exists}
                    onClick={() => void run(() => api.post(`${API}/todos/${t.id}/worktree/remove`, {}), tr('Worktree removed'))}>
                    {tr('Remove worktree')}
                  </Btn>
                </div>
              </div>
            )}
            <label style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="muted">{tr('Start after:')}</span>
              <select value={t.after ?? ''} disabled={busy}
                onChange={(e) => void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, after: e.target.value }), tr('Saved'))}>
                <option value="">{tr('nothing: start by hand or by schedule')}</option>
                {(siblings ?? []).filter((s) => s.project === t.project && s.id !== t.id).map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </label>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="muted">{tr('at time:')}</span>
              <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} style={{ width: 'auto' }} />
              <Btn disabled={busy || !when}
                onClick={() => void run(() => api.post(`${API}/todos/${t.id}/schedule`, { at: when || null }), tr('Schedule saved'))}>
                {tr('Schedule')}
              </Btn>
              {t.scheduled_at && (
                <>
                  <span>{new Date(t.scheduled_at * 1000).toLocaleString()}</span>
                  <button type="button" className="link" onClick={() => void run(() => api.post(`${API}/todos/${t.id}/schedule`, { at: null }), tr('Schedule cleared'))}>{tr('clear')}</button>
                </>
              )}
            </div>
          </div>

          <div>
            <button type="button" className="link danger" onClick={() => void run(() => api.del(`${API}/todos/${t.id}`), tr('Task deleted'))}>
              {tr('Delete task')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
