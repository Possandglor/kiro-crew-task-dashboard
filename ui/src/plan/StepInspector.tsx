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
  onOpenChat,
  notify,
}: StepInspectorProps) {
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
    notify('Отчёт шага скопирован', { type: 'success' })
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
            {step.stage && <span className="fl-lane-badge">Этап {step.stage}</span>}
            <StatusPill status={step.status} />
            <span className="pl-muted tabular">
              попыток: {step.attempts} · {fmtCredits(step.credits)} кр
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
              <span>Обзор</span>
            </button>
            {hasSession && (
              <button
                type="button"
                className={tab === 'session' ? 'on' : ''}
                onClick={() => setTab('session')}
              >
                <MessageSquare size={13} />
                <span>{isStepRunning ? 'Сессия ●' : 'Сессия'}</span>
              </button>
            )}
            {editable && (
              <button
                type="button"
                className={tab === 'edit' ? 'on' : ''}
                onClick={() => setTab('edit')}
              >
                <Pencil size={13} />
                <span>Правка</span>
              </button>
            )}
          </div>

          {canRetryStep && (
            <button
              type="button"
              className="fl-btn sm subtle"
              title="Перезапустить этот шаг и все шаги, зависящие от него"
              onClick={() => setConfirmRerunOpen(true)}
            >
              <RotateCcw size={13} />
              <span>Перезапустить шаг</span>
            </button>
          )}

          <button type="button" className="fl-btn sm ghost" onClick={onClose} title="Закрыть панель (Esc)">
            <X size={15} />
          </button>
        </div>
      </div>

      {tab === 'overview' && (
        <div className="stack" style={{ marginTop: 14, gap: 12 }}>
          <div className="pl-row" style={{ gap: 16, flexWrap: 'wrap' }}>
            <div className="fl-links-row">
              <span className="pl-muted">Ждёт:</span>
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
                <span className="pl-muted">ничего (стартует на 1-м этапе)</span>
              )}
            </div>

            <div className="fl-links-row">
              <span className="pl-muted">Открывает:</span>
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
                <span className="pl-muted">финальный шаг ветки</span>
              )}
            </div>
          </div>

          {step.description && (
            <div className="fl-box">
              <div className="eyebrow" style={{ marginBottom: 5 }}>
                Задание шага
              </div>
              <div className="fl-desc">{step.description}</div>
            </div>
          )}

          {step.check && (
            <div className="fl-box check-box">
              <div className="eyebrow" style={{ marginBottom: 4 }}>
                Критерий готовности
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
                <b style={{ display: 'block', marginBottom: 2 }}>Требуется внимание в сессии</b>
                <span>{step.note}</span>
              </div>
              {hasSession && (
                <button
                  type="button"
                  className="fl-btn sm subtle"
                  onClick={() => setTab('session')}
                >
                  Открыть сессию
                </button>
              )}
            </div>
          )}

          {step.error && (
            <div className="fl-alert" style={{ marginTop: 0 }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <b style={{ display: 'block', marginBottom: 2 }}>Ошибка выполнения</b>
                <span>{step.error}</span>
              </div>
            </div>
          )}

          {step.result ? (
            <div>
              <div className="pl-row spread" style={{ marginBottom: 8 }}>
                <span className="eyebrow">Отчёт агента</span>
                <div className="pl-row" style={{ gap: 6 }}>
                  <button type="button" className="fl-btn sm subtle" onClick={copyResult}>
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Скопировано' : 'Копировать'}</span>
                  </button>
                  <button
                    type="button"
                    className="fl-btn sm subtle"
                    onClick={() => setFullReportOpen(true)}
                  >
                    <ExternalLink size={13} />
                    <span>Широкое окно</span>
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
                  ? 'Шаг сейчас выполняется агентом. Открой вкладку «Сессия ●», чтобы наблюдать за ходом работы в реальном времени.'
                  : 'Отчёт пока пуст — шаг ещё не выполнялся.'}
              </div>
            )
          )}
        </div>
      )}

      {tab === 'session' && hasSession && (
        <div className="stack" style={{ marginTop: 14, gap: 10 }}>
          <div className="pl-row spread">
            <div className="pl-row" style={{ gap: 6 }}>
              <span className="pl-muted">Сессия:</span>
              {slots.map((sk, idx) => (
                <button
                  key={sk}
                  type="button"
                  className={`fl-filter-chip${selectedSlot === sk ? ' on' : ''}`}
                  onClick={() => setSelectedSlot(sk)}
                >
                  {slots.length > 1 ? `Попытка ${idx + 1}` : sk}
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
                <span>Открыть в разделе Чаты</span>
              </button>
            )}
          </div>

          {!isStepRunning && (
            <div className="pl-muted" style={{ fontSize: 12 }}>
              Примечание: если в настройках включены «Временные сессии», сессия автоматически удаляется после получения ответа (итоговый отчёт сохранён во вкладке «Обзор»).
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
              Название шага
            </label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Короткое понятное действие"
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              Подробное задание для агента
            </label>
            <textarea
              rows={5}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Что именно сделать, какие файлы, сервисы или команды проверить"
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              Критерий проверки (Definition of Done)
            </label>
            <textarea
              rows={2}
              value={check}
              onChange={e => setCheck(e.target.value)}
              placeholder="Как агент и ревьюер поймут, что шаг выполнен качественно и без пропусков"
            />
          </div>

          <div>
            <label className="fl-label" style={{ marginTop: 0 }}>
              Входные зависимости (от каких шагов нужен результат)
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
                <span className="pl-muted">В плане пока нет других шагов</span>
              )}
            </div>
          </div>

          <label className="pl-row" style={{ cursor: 'pointer', gap: 8 }}>
            <input type="checkbox" checked={trust} onChange={e => setTrust(e.target.checked)} />
            <span>trust: без запросов разрешений</span>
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
                Сохранить изменения
              </button>
              <button type="button" className="fl-btn ghost" onClick={() => setTab('overview')}>
                Отмена
              </button>
            </div>

            <button
              type="button"
              className="fl-btn pl-danger"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              <Trash2 size={14} />
              <span>Удалить шаг</span>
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
            <Btn onClick={copyResult}>{copied ? 'Скопировано' : 'Копировать Markdown'}</Btn>
            <Btn primary onClick={() => setFullReportOpen(false)}>
              Закрыть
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
        title={`Удалить шаг №${step.id}?`}
        maxWidth={440}
        footer={
          <>
            <Btn onClick={() => setConfirmDeleteOpen(false)}>Отмена</Btn>
            <Btn
              danger
              onClick={async () => {
                setConfirmDeleteOpen(false)
                await onDeleteStep(step.id)
              }}
            >
              Удалить шаг
            </Btn>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
          Шаг <b>«{step.title}»</b> будет удалён из плана, а ссылки на него в зависимостях других шагов очистятся автоматически.
        </p>
      </Modal>

      {/* Rerun From Step Confirmation Modal */}
      <Modal
        open={confirmRerunOpen}
        onClose={() => setConfirmRerunOpen(false)}
        title={`Перезапустить с шага №${step.id}?`}
        maxWidth={480}
        footer={
          <>
            <Btn onClick={() => setConfirmRerunOpen(false)}>Отмена</Btn>
            <Btn
              primary
              onClick={async () => {
                setConfirmRerunOpen(false)
                await onRerunFromStep(step.id)
              }}
            >
              Сбросить и запустить
            </Btn>
          </>
        }
      >
        <div className="fl-portal" style={{ fontSize: 13.5, lineHeight: 1.55 }}>
          <p style={{ margin: '0 0 8px' }}>
            Статус следующих шагов будет сброшен в «Ожидает», остальные выполненные шаги сохранят свои результаты:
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
