import { usePlanT } from './strings'
import { Brain, FolderOpen, Plus, Sparkles } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import { shortProjectPath, toLimit } from './types'

export interface CreatePlanForm {
  title: string
  request: string
  project: string
  use_obsidian: boolean
  max_credits: number
}

export interface CreatePlanViewProps {
  recentProjects: string[]
  submitting: boolean
  onCreate: (form: CreatePlanForm, autoPlan: boolean) => Promise<void>
  onCancel: () => void
}

export function CreatePlanView({
  recentProjects,
  submitting,
  onCreate,
  onCancel,
}: CreatePlanViewProps) {
  const t = usePlanT()
  const [form, setForm] = useState<CreatePlanForm>({
    title: '',
    request: '',
    project: '',
    use_obsidian: true,
    max_credits: 0,
  })

  const canSubmit = !submitting && (!!form.request.trim() || !!form.title.trim())

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canSubmit) {
      e.preventDefault()
      void onCreate(form, true)
    }
  }

  return (
    <section className="fl-card fl-narrow">
      <div className="eyebrow">{t('New pipeline')}</div>
      <h1 style={{ margin: '6px 0 4px' }}>{t('What task should be broken down and carried out?')}</h1>
      <div className="pl-muted">
        {t('Describe the goal and the context. The Kiro planner will build a parallel graph of steps with acceptance criteria.')}
      </div>

      <label className="fl-label" style={{ marginTop: 16 }}>
        {t('Goal and request details')}
      </label>
      <textarea
        rows={6}
        autoFocus
        value={form.request}
        onChange={e => setForm({ ...form, request: e.target.value })}
        onKeyDown={handleKeyDown}
        placeholder={t('For example: find out why the lambdas process requests slowly in prod, check the pollers, memory and cold starts, and put together a report with numbers')}
      />
      <div className="pl-muted" style={{ fontSize: 11.5, marginTop: 4 }}>
        {t('Tip: press')} <code>Ctrl + Enter</code>, {t('to create and start the planner right away.')}
      </div>

      <div className="fl-grid2" style={{ marginTop: 6 }}>
        <div>
          <label className="fl-label">{t('Short name (optional)')}</label>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder={t('Filled in from the first line of the goal')}
          />
        </div>
        <div>
          <label className="fl-label">{t('Project working folder')}</label>
          <input
            value={form.project}
            onChange={e => setForm({ ...form, project: e.target.value })}
            placeholder={t('Empty means the home folder (~)')}
          />
        </div>
      </div>

      {recentProjects.length > 0 && (
        <div className="pl-row" style={{ gap: 6, marginTop: 8 }}>
          <span className="pl-muted" style={{ fontSize: 11.5 }}>
            {t('Recent folders:')}
          </span>
          {recentProjects.map(proj => (
            <button
              key={proj}
              type="button"
              className={`fl-filter-chip${form.project === proj ? ' on' : ''}`}
              title={proj}
              onClick={() => setForm({ ...form, project: form.project === proj ? '' : proj })}
            >
              <FolderOpen size={11} />
              <span>{shortProjectPath(proj, t('home folder'))}</span>
            </button>
          ))}
        </div>
      )}

      <div style={{ marginTop: 12, maxWidth: 260 }}>
        <label className="fl-label" style={{ marginTop: 0 }}>
          {t('Credit limit (0 — no limit)')}
        </label>
        <input
          type="number"
          min={0}
          step="any"
          value={form.max_credits}
          onChange={e => setForm({ ...form, max_credits: toLimit(e.target.value) })}
        />
      </div>

      <label
        className="fl-box pl-row"
        style={{
          marginTop: 16,
          cursor: 'pointer',
          gap: 10,
          padding: '10px 13px',
        }}
      >
        <input
          type="checkbox"
          checked={form.use_obsidian}
          onChange={e => setForm({ ...form, use_obsidian: e.target.checked })}
        />
        <Brain size={16} style={{ color: 'var(--fl-accent)', flexShrink: 0 }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 560, color: 'var(--fl-text-strong)', fontSize: 13 }}>
            {t('Connect the Obsidian knowledge base and MCP knowledge')}
          </div>
          <div className="pl-muted" style={{ fontSize: 12 }}>
            {t('The planner will first find relevant notes and take the architecture and runbooks into account.')}
          </div>
        </div>
      </label>

      <div className="pl-row" style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--fl-border)' }}>
        <button
          type="button"
          className="fl-btn primary"
          disabled={!canSubmit}
          onClick={() => onCreate(form, true)}
        >
          <Sparkles size={15} />
          <span>{t('Create and plan')}</span>
        </button>
        <button
          type="button"
          className="fl-btn subtle"
          disabled={!canSubmit}
          onClick={() => onCreate(form, false)}
        >
          <Plus size={15} />
          <span>{t('Save as draft')}</span>
        </button>
        <button type="button" className="fl-btn ghost" onClick={onCancel}>
          {t('Cancel')}
        </button>
      </div>
    </section>
  )
}
