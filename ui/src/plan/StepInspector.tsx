import { usePlanT } from './strings'
import { ChatEmbed } from '@kirocrew/app-sdk'
import { MarkdownRenderer, Modal } from '@kirocrew/app-sdk/ui'
import { Btn } from './sdk'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Eye,
  MessageSquare,
  Pencil,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { StatusPill } from './StatusBadge'
import {
  BUSY_STATUSES,
  collectCascadeIds,
  fmtCredits,
  type Plan,
  type Step,
} from './types'

export interface StepInspectorProps {
  plan: Plan
  step: Step
  byId: Map<string, Step>
  downIds: Set<string>
  editable: boolean
  startInEdit?: boolean
  onClearEditFlag: () => void
  onSelectStep: (id: string) => void
  onClose: () => void
  onSaveStep: (stepId: string, patch: Partial<Step>) => Promise<void>
  onDeleteStep: (stepId: string) => Promise<void>
  onRerunFromStep: (stepId: string) => Promise<void>
  onConfirmStep: (stepId: string) => Promise<void>
  onRecheckStep: (stepId: string) => Promise<void>
  onOpenChat: (slotKey: string) => void
  notify: (msg: string, opts?: { type?: 'success' | 'error' | 'info' }) => void
}

export function StepInspector({
  plan,
  step,
  byId,
  downIds,
  editable,
  startInEdit,
  onClearEditFlag,
  onSelectStep,
  onClose,
  onSaveStep,
  onDeleteStep,
  onRerunFromStep,
  onConfirmStep,
  onRecheckStep,
  onOpenChat,
  notify,
}: StepInspectorProps) {
  const t = usePlanT()
  const slots = step.slot_keys ?? []
  const canRetryStep =
    editable &&
    step.status !== 'pending' &&
    step.depends_on.every(d => byId.get(d)?.status === 'done')
  const hasSession = slots.length > 0
  const isStepRunning = BUSY_STATUSES.includes(step.status)

  const [tab, setTab] = useState<'overview' | 'session' | 'edit'>('overview')
  const [selectedSlot, setSelectedSlot] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [fullReportOpen, setFullReportOpen] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [confirmRerunOpen, setConfirmRerunOpen] = useState(false)

  // Edit draft state
  const [title, setTitle] = useState(step.title)
  const [description, setDescription] = useState(step.description)
  const [check, setCheck] = useState(step.check ?? '')
  const [deps, setDeps] = useState<string[]>(step.depends_on)
  const [trust, setTrust] = useState(step.trust ?? true)

  useEffect(() => {
    setTitle(step.title)
    setDescription(step.description)
    setCheck(step.check ?? '')
    setDeps(step.depends_on)
    setTrust(step.trust ?? true)
  }, [step.id, plan.version, step.title, step.description, step.check, step.depends_on, step.trust])

  useEffect(() => {
    const latest = slots[slots.length - 1] ?? ''
    setSelectedSlot(latest)
  }, [step.id, slots.length]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (startInEdit && editable) {
      setTab('edit')
      onClearEditFlag()
      return
    }
    setTab(prev => {
      if (prev === 'edit' && !editable) return 'overview'
      if (prev === 'session' && !hasSession) return 'overview'
      return prev === 'edit' ? 'overview' : prev
    })
  }, [step.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const cascadeIds = useMemo(
    () => [...collectCascadeIds(plan.steps, step.id)],
    [plan.steps, step.id],
  )

  const copyResult = () => {
    if (!step.result) return
    navigator.clipboard?.writeText(step.result)
    setCopied(true)
    notify(t('Step report copied'), { type: 'success' })
    setTimeout(() => setCopied(false), 1800)
  }

  const toggleDep = (id: string) => {
    setDeps(prev => (prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]))
  }

  return (
    <section className="fl-card fl-inspector">
      <div className="fl-inspector-head">
        <div style={{ minWidth: 0, flex: '1 1 320px' }}>
          <div className="pl-row" style={{ gap: 8, marginBottom: 6 }}>
            <span className="fl-node-id">№{step.id}</span>
            {step.stage && <span className="fl-lane-badge">{t('Stage')} {step.stage}</span>}
            <StatusPill status={step.status} />
            <span className="pl-muted tabular">
              {t('Attempts:')} {step.attempts} · {fmtCredits(step.credits)} {t('cr')}
            </span>
          </div>
          <h2 style={{ fontSize: 16, lineHeight: 1.35, overflowWrap: 'anywhere' }}>{step.title}</h2>
        </div>

        <div className="pl-row" style={{ gap: 8 }}>
          <div className="fl-seg">
            <button
              type="button"
              className={tab === 'overview' ? 'on' : ''}
              onClick={() => setTab('overview')}
            >
              <Eye size={13} />
              <span>{t('Overview')}</span>
            </button>
            {hasSession && (
              <button
                type="button"
                className={tab === 'session' ? 'on' : ''}
                onClick={() => setTab('session')}
              >
                <MessageSquare size={13} />
                <span>{isStepRunning ? t('Session ●') : t('Session')}</span>
              </button>
            )}
            {editable && (
              <button
                type="button"
                className={tab === 'edit' ? 'on' : ''}
                onClick={() => setTab('edit')}
              >
                <Pencil size={13} />
                <span>{t('Editing')}</span>
              </button>
            )}
          </div>

          {canRetryStep && (
            <button
              type="button"
              className="fl-btn sm subtle"
              title={t('Restart this step and all steps that depend on it')}
              onClick={() => setConfirmRerunOpen(true)}
            >
              <RotateCcw size={13} />
              <span>{t('Restart step')}</span>
            </button>
          )}

          <button type="button" className="fl-btn sm ghost" onClick={onClose} title={t('Close panel (Esc)')}>
            <X size={15} />
          </button>
        </div>
      </div>

      {tab === 'overview' && (
        <div className="stack" style={{ marginTop: 14, gap: 12 }}>
          <div className="pl-row" style={{ gap: 16, flexWrap: 'wrap' }}>
            <div className="fl-links-row">
              <span className="pl-muted">{t('Waits for:')}</span>
              {step.depends_on.length > 0 ? (
                step.depends_on.map(d => (
                  <button
                    key={d}
                    type="button"
                    className="fl-link-pill up"
                    onClick={() => onSelectStep(d)}
                  >
                    <span>← №{d}</span>
                    <span>{byId.get(d)?.title ?? d}</span>
                  </button>
                ))
              ) : (
                <span className="pl-muted">{t('nothing (starts in stage 1)')}</span>
              )}
            </div>

            <div className="fl-links-row">
              <span className="pl-muted">{t('Unlocks:')}</span>
              {downIds.size > 0 ? (
                [...downIds].map(d => (
                  <button
                    key={d}
                    type="button"
                    className="fl-link-pill down"
                    onClick={() => onSelectStep(d)}
                  >
                    <span>→ №{d}</span>
                    <span>{byId.get(d)?.title ?? d}</span>
                  </button>
                ))
              ) : (
                <span className="pl-muted">{t('final step of the branch')}</span>
              )}
            </div>
          </div>

          {step.description && (
            <div className="fl-box">
              <div className="eyebrow" style={{ marginBottom: 5 }}>
                {t('Step task')}
              </div>
              <div className="fl-desc">{step.description}</div>
            </div>
          )}

          {step.check && (
            <div className="fl-box check-box">
              <div className="eyebrow" style={{ marginBottom: 4 }}>
                {t('Acceptance criterion')}
              </div>
              <div style={{ color: 'var(--fl-text-strong)' }}>{step.check}</div>
            </div>
          )}

          {step.note && (
            <div
              className="fl-alert"
              style={{
                marginTop: 0,
                background: 'color-mix(in srgb, var(--fl-warn) 12%, var(--fl-surface))',
                borderColor: 'color-mix(in srgb, var(--fl-warn) 45%, var(--fl-border))',
                color: 'var(--fl-text-strong)',
              }}
            >
              <AlertCircle size={16} style={{ color: 'var(--fl-warn)', flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <b style={{ display: 'block', marginBottom: 2 }}>{t('The session needs attention')}</b>
                <span>{step.note}</span>
              </div>
              {hasSession && (
                <button
                  type="button"
                  className="fl-btn sm subtle"
                  onClick={() => setTab('session')}
                >
                  {t('Open session')}
                </button>
              )}
            </div>
          )}

          {step.status === 'review' && (
            <div className="fl-alert" style={{ marginTop: 0 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <b style={{ display: 'block', marginBottom: 2 }}>{t('Waiting for your check')}</b>
                <span>
                  {t('The reviewer could not check this step. Check the report yourself, then confirm it or check again. Nothing runs again by itself.')}
                </span>
                {step.error && (
                  <div className="pl-muted" style={{ marginTop: 6, overflowWrap: 'anywhere' }}>
                    {step.error}
                  </div>
                )}
                <div className="pl-row" style={{ gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="fl-btn sm primary"
                    disabled={plan.busy}
                    onClick={() => void onConfirmStep(step.id)}
                  >
                    {t('Confirm: the step is done')}
                  </button>
                  <button
                    type="button"
                    className="fl-btn sm subtle"
                    disabled={plan.busy}
                    onClick={() => void onRecheckStep(step.id)}
                  >
                    {t('Check again')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {step.error && step.status !== 'review' && (
            <div className="fl-alert" style={{ marginTop: 0 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <b style={{ display: 'block', marginBottom: 2 }}>{t('Execution error')}</b>
                <span>{step.error}</span>
              </div>
            </div>
          )}

          {step.result ? (
            <div>
              <div className="pl-row spread" style={{ marginBottom: 8 }}>
                <span className="eyebrow">{t('Agent report')}</span>
                <div className="pl-row" style={{ gap: 6 }}>
                  <button type="button" className="fl-btn sm subtle" onClick={copyResult}>
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? t('Copied') : t('Copy')}</span>
                  </button>
                  <button
                    type="button"
                    className="fl-btn sm subtle"
                    onClick={() => setFullReportOpen(true)}
                  >
                    <ExternalLink size={13} />
                    <span>{t('Wide view')}</span>
                  </button>
                </div>
              </div>
              <div className="fl-md-wrap">
                <MarkdownRenderer content={step.result} />
              </div>
            </div>
          ) : (
            !step.error && (
              <div className="pl-muted" style={{ padding: '6px 2px' }}>
                {isStepRunning
                  ? t('The step is running now. Open the «Session ●» tab to watch the progress in real time.')
                  : t('The report is still empty: the step has not run yet.')}
              </div>
            )
          )}
        </div>
      )}

      {tab === 'session' && hasSession && (
        <div className="stack" style={{ marginTop: 14, gap: 10 }}>
          <div className="pl-row spread">
            <div className="pl-row" style={{ gap: 6 }}>
              <span className="pl-muted">{t('Session')}:</span>
              {slots.map((sk, idx) => (
                <button
                  key={sk}
                  type="button"
                  className={`fl-filter-chip${selectedSlot === sk ? ' on' : ''}`}
                  onClick={() => setSelectedSlot(sk)}
                >
                  {slots.length > 1 ? t('Attempt {n}', { n: idx + 1 }) : sk}
                </button>
              ))}
            </div>
            {selectedSlot && (
              <button
                type="button"
                className="fl-btn sm subtle"
                onClick={() => onOpenChat(selectedSlot)}
              >
                <ExternalLink size={13} />
                <span>{t('Open in the Chats section')}</span>
              </button>
            )}
          </div>

          {!isStepRunning && (
            <div className="pl-muted" style={{ fontSize: 12 }}>
              {t('Note: if «Temporary sessions» is enabled in the settings, the session is deleted automatically after the reply is received (the final report is kept in the «Overview» tab).')}
            </div>
          )}

          {selectedSlot && (
            <div className="fl-embed-box">
              <ChatEmbed key={selectedSlot} slotKey={selectedSlot} frameless startAtBottom />
            </div>
          )}
        </div>
      )}

      {tab === 'edit' && editable && (
        <div className="stack" style={{ marginTop: 14, gap: 12 }}>
          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              {t('Step name')}
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder={t('Short, clear action')}
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              {t('Detailed task for the agent')}
            </label>
            <textarea
              rows={5}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={t('What exactly to do, and which files, services or commands to check')}
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              {t('Check criterion (Definition of Done)')}
            </label>
            <textarea
              rows={2}
              value={check}
              onChange={e => setCheck(e.target.value)}
              placeholder={t('How the agent and the reviewer will know the step is done well and without gaps')}
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              {t('Input dependencies (which steps the result is needed from)')}
            </label>
            <div className="fl-deps-grid">
              {plan.steps
                .filter(o => o.id !== step.id)
                .map(o => {
                  const active = deps.includes(o.id)
                  return (
                    <button
                      key={o.id}
                      type="button"
                      className={`fl-dep-tog${active ? ' on' : ''}`}
                      onClick={() => toggleDep(o.id)}
                    >
                      <span>№{o.id}</span>
                      <span>{o.title}</span>
                    </button>
                  )
                })}
              {plan.steps.length < 2 && (
                <span className="pl-muted">{t('The plan has no other steps yet')}</span>
              )}
            </div>
          </div>

          <label className="pl-row" style={{ cursor: 'pointer', gap: 8 }}>
            <input type="checkbox" checked={trust} onChange={e => setTrust(e.target.checked)} />
            <span>{t('trust: no permission prompts')}</span>
          </label>

          <div className="pl-row spread" style={{ marginTop: 4, paddingTop: 12, borderTop: '1px solid var(--fl-border)' }}>
            <div className="pl-row">
              <button
                type="button"
                className="fl-btn primary"
                disabled={!title.trim()}
                onClick={async () => {
                  await onSaveStep(step.id, {
                    title: title.trim(),
                    description,
                    check,
                    depends_on: deps,
                    trust,
                  })
                  setTab('overview')
                }}
              >
                {t('Save changes')}
              </button>
              <button type="button" className="fl-btn ghost" onClick={() => setTab('overview')}>
                {t('Cancel')}
              </button>
            </div>

            <button
              type="button"
              className="fl-btn pl-danger"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 size={14} />
              <span>{t('Delete step')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Markdown Report Modal */}
      <Modal
        open={fullReportOpen}
        onClose={() => setFullReportOpen(false)}
        title={`№${step.id} · ${step.title}`}
        maxWidth={960}
        footer={
          <>
            <Btn onClick={copyResult}>{copied ? t('Copied') : t('Copy Markdown')}</Btn>
            <Btn primary onClick={() => setFullReportOpen(false)}>
              {t('Close')}
            </Btn>
          </>
        }
      >
        <div className="fl-portal fl-md-wrap expanded" style={{ border: 'none', padding: '4px 2px' }}>
          <MarkdownRenderer content={step.result} />
        </div>
      </Modal>

      {/* Delete Step Confirmation Modal */}
      <Modal
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        title={t('Delete step №{id}?', { id: step.id })}
        maxWidth={440}
        footer={
          <>
            <Btn onClick={() => setConfirmDeleteOpen(false)}>{t('Cancel')}</Btn>
            <Btn
              danger
              onClick={async () => {
                setConfirmDeleteOpen(false)
                await onDeleteStep(step.id)
              }}
            >
              {t('Delete step')}
            </Btn>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
          {t('Step')} <b>«{step.title}»</b> {t('will be removed from the plan, and links to it in the dependencies of other steps will be cleared automatically.')}
        </p>
      </Modal>

      {/* Rerun From Step Confirmation Modal */}
      <Modal
        open={confirmRerunOpen}
        onClose={() => setConfirmRerunOpen(false)}
        title={t('Restart from step №{id}?', { id: step.id })}
        maxWidth={480}
        footer={
          <>
            <Btn onClick={() => setConfirmRerunOpen(false)}>{t('Cancel')}</Btn>
            <Btn
              primary
              onClick={async () => {
                setConfirmRerunOpen(false)
                await onRerunFromStep(step.id)
              }}
            >
              {t('Reset and run')}
            </Btn>
          </>
        }
      >
        <div className="fl-portal" style={{ fontSize: 13.5, lineHeight: 1.55 }}>
          <p style={{ margin: '0 0 8px' }}>
            {t('The status of the next steps will be reset to «Pending», and the other completed steps keep their results:')}
          </p>
          <div className="pl-row" style={{ gap: 6 }}>
            {cascadeIds.map(id => (
              <span key={id} className="fl-pill">
                №{id} · {byId.get(id)?.title ?? id}
              </span>
            ))}
          </div>
        </div>
      </Modal>
    </section>
  )
}
