import { useAppApi, useNavBadge, useNavigate, useNotify } from '@kirocrew/app-sdk'
import { Modal } from '@kirocrew/app-sdk/ui'
import {
  AlertCircle,
  ArrowRight,
  Brain,
  Check,
  Copy,
  FolderOpen,
  MessageSquare,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Workflow,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { PLAN_API } from './api'
import { Btn } from './sdk'
import { CreatePlanView, type CreatePlanForm } from './CreatePlanView'
import { SettingsPanel, type SettingsSectionId } from './SettingsPanel'
import { StageBoard } from './StageBoard'
import { SegmentedBar, StatusPill } from './StatusBadge'
import { StepInspector } from './StepInspector'
import { FLOWLINE_CSS } from './styles'
import {
  BUSY_STATUSES,
  fmtCredits,
  fmtRelativeTime,
  PROBLEM_STATUSES,
  RESUMABLE_STATUSES,
  shortProjectPath,
  statusMeta,
  toLimit,
  type Plan,
  type PlanRow,
  type SettingsPayload,
  type Step,
} from './types'

type SidebarFilter = 'all' | 'active' | 'done' | 'issues'

export function PlanView() {
  const api = useAppApi()
  const notify = useNotify()
  const navigate = useNavigate()
  const setNavBadge = useNavBadge()

  const [view, setView] = useState<'plans' | 'settings'>('plans')
  const [settingsSection, setSettingsSection] = useState<SettingsSectionId | 'all'>('all')
  const [plans, setPlans] = useState<PlanRow[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<SidebarFilter>('all')

  const [selId, setSelId] = useState<string>('')
  const [plan, setPlan] = useState<Plan | null>(null)
  const [focusId, setFocusId] = useState<string>('')
  const [startStepEdit, setStartStepEdit] = useState(false)

  const [creating, setCreating] = useState(false)
  const [submittingCreate, setSubmittingCreate] = useState(false)
  const [cfg, setCfg] = useState<SettingsPayload | null>(null)

  const [copiedPath, setCopiedPath] = useState(false)
  const [deletePlanOpen, setDeletePlanOpen] = useState(false)
  const [restartAllOpen, setRestartAllOpen] = useState(false)
  const [editMetaOpen, setEditMetaOpen] = useState(false)
  const [metaDraft, setMetaDraft] = useState({ title: '', request: '', project: '', use_obsidian: true, max_credits: 0 })

  const inspectorAnchorRef = useRef<HTMLDivElement>(null)

  const loadPlans = useCallback(async () => {
    try {
      const res = await api.get<{ plans: PlanRow[] }>(`${PLAN_API}/plans`)
      setPlans(res.plans)
    } catch (e) {
      notify(String(e), { type: 'error' })
    }
  }, [api, notify])

  const loadPlan = useCallback(
    async (id: string) => {
      if (!id) {
        setPlan(null)
        return
      }
      try {
        setPlan(await api.get<Plan>(`${PLAN_API}/plans/${id}`))
      } catch (e) {
        notify(String(e), { type: 'error' })
      }
    },
    [api, notify],
  )

  useEffect(() => {
    void loadPlans()
  }, [loadPlans])

  // Auto-select most recent plan on first load so the screen isn't empty when plans exist
  useEffect(() => {
    if (!selId && !creating && plans.length > 0) {
      setSelId(plans[0].id)
    }
  }, [plans, selId, creating])

  useEffect(() => {
    void loadPlan(selId)
  }, [selId, loadPlan])

  useEffect(() => {
    setFocusId('')
    setStartStepEdit(false)
  }, [selId])

  // Escape clears step focus
  useEffect(() => {
    if (!focusId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusId('')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusId])

  // Publish running count to Kiro Crew left sidebar badge
  const activeCount = useMemo(
    () => plans.filter(p => BUSY_STATUSES.includes(p.status)).length,
    [plans],
  )
  useEffect(() => {
    try {
      setNavBadge(activeCount)
    } catch {
      /* host badge optional */
    }
  }, [activeCount, setNavBadge])

  // Poll while anything runs so statuses, stages and credits update smoothly
  const anyBusy =
    activeCount > 0 || !!plan?.busy || BUSY_STATUSES.includes(plan?.status ?? '')
  useEffect(() => {
    if (!anyBusy) return
    const t = setInterval(() => {
      void loadPlans()
      if (selId) void loadPlan(selId)
    }, 2200)
    return () => clearInterval(t)
  }, [anyBusy, selId, loadPlan, loadPlans])

  useEffect(() => {
    if (view === 'settings') {
      api
        .get<SettingsPayload>(`${PLAN_API}/settings`)
        .then(setCfg)
        .catch(e => notify(String(e), { type: 'error' }))
    }
  }, [view, api, notify])

  const act = async (fn: () => Promise<unknown>, okMsg?: string) => {
    try {
      await fn()
      if (okMsg) notify(okMsg, { type: 'success' })
      await loadPlans()
      if (selId) await loadPlan(selId)
    } catch (e) {
      notify(String(e), { type: 'error' })
      if (selId) await loadPlan(selId)
    }
  }

  const recentProjects = useMemo(() => {
    const seen = new Set<string>()
    for (const p of plans) {
      if (p.project && !seen.has(p.project)) seen.add(p.project)
      if (seen.size >= 5) break
    }
    return [...seen]
  }, [plans])

  const filteredPlans = useMemo(() => {
    const q = search.trim().toLowerCase()
    return plans.filter(p => {
      if (filter === 'active' && !BUSY_STATUSES.includes(p.status)) return false
      if (filter === 'done' && p.status !== 'done') return false
      if (filter === 'issues' && !PROBLEM_STATUSES.includes(p.status)) return false
      if (q && !p.title.toLowerCase().includes(q) && !(p.project ?? '').toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [plans, search, filter])

  const handleSelectStep = (id: string) => {
    setFocusId(id)
    if (id) {
      requestAnimationFrame(() => {
        inspectorAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    }
  }

  const handleCreatePlan = async (form: CreatePlanForm, autoPlan: boolean) => {
    setSubmittingCreate(true)
    try {
      const created = await api.post<Plan>(`${PLAN_API}/plans`, form)
      if (autoPlan) {
        await api.post(`${PLAN_API}/plans/${created.id}/plan`)
        notify('План создан, планировщик запущен', { type: 'success' })
      } else {
        notify('Черновик создан', { type: 'success' })
      }
      setCreating(false)
      setSelId(created.id)
      await loadPlans()
      await loadPlan(created.id)
    } catch (e) {
      notify(String(e), { type: 'error' })
    } finally {
      setSubmittingCreate(false)
    }
  }

  const handleAddStep = async () => {
    if (!plan) return
    const existingIds = new Set(plan.steps.map(s => s.id))
    let idx = plan.steps.length + 1
    while (existingIds.has(`s${idx}`)) idx++
    const newId = `s${idx}`
    const newStep: Step = {
      id: newId,
      title: `Новый шаг ${idx}`,
      description: '',
      check: '',
      depends_on: [],
      status: 'pending',
      result: '',
      error: '',
      credits: 0,
      attempts: 0,
      slot_keys: [],
      trust: true,
    }
    await act(async () => {
      await api.put(`${PLAN_API}/plans/${plan.id}`, {
        version: plan.version,
        steps: [...plan.steps, newStep],
      })
      setStartStepEdit(true)
      setFocusId(newId)
    }, 'Шаг добавлен')
  }

  const handleSaveStep = async (sid: string, patch: Partial<Step>) => {
    if (!plan) return
    await act(async () => {
      const nextSteps = plan.steps.map(s => (s.id === sid ? { ...s, ...patch } : s))
      await api.put(`${PLAN_API}/plans/${plan.id}`, {
        version: plan.version,
        steps: nextSteps,
      })
    }, 'Шаг сохранён')
  }

  const handleDeleteStep = async (sid: string) => {
    if (!plan) return
    await act(async () => {
      const nextSteps = plan.steps
        .filter(s => s.id !== sid)
        .map(s => ({ ...s, depends_on: s.depends_on.filter(d => d !== sid) }))
      await api.put(`${PLAN_API}/plans/${plan.id}`, {
        version: plan.version,
        steps: nextSteps,
      })
      setFocusId('')
    }, 'Шаг удалён')
  }

  const handleRerunFromStep = async (sid: string) => {
    if (!plan) return
    await act(async () => {
      await api.post(`${PLAN_API}/plans/${plan.id}/steps/${sid}/retry`)
    }, 'Конвейер перезапущен с выбранного шага')
  }

  const handleRestartWholePlan = async () => {
    if (!plan) return
    await act(async () => {
      const nextSteps = plan.steps.map(s => ({ ...s, status: 'pending', error: '' }))
      await api.put(`${PLAN_API}/plans/${plan.id}`, {
        version: plan.version,
        steps: nextSteps,
      })
      await api.post(`${PLAN_API}/plans/${plan.id}/run`)
    }, 'Конвейер запущен заново')
  }

  const openEditMeta = () => {
    if (!plan) return
    setMetaDraft({
      title: plan.title,
      request: plan.request,
      project: plan.project,
      use_obsidian: plan.use_obsidian,
      max_credits: plan.max_credits,
    })
    setEditMetaOpen(true)
  }

  const saveEditMeta = async () => {
    if (!plan || !metaDraft.title.trim()) return
    await act(async () => {
      await api.put(`${PLAN_API}/plans/${plan.id}`, {
        version: plan.version,
        title: metaDraft.title.trim(),
        request: metaDraft.request,
        project: metaDraft.project,
        use_obsidian: metaDraft.use_obsidian,
        max_credits: metaDraft.max_credits,
      })
      setEditMetaOpen(false)
    }, 'Описание плана обновлено')
  }

  const editable = !!plan && !plan.busy && !BUSY_STATUSES.includes(plan.status)

  const stages = useMemo(() => {
    const cols = new Map<number, Step[]>()
    for (const s of plan?.steps ?? []) {
      const stg = s.stage ?? 1
      cols.set(stg, [...(cols.get(stg) ?? []), s])
    }
    return [...cols.entries()].sort((a, b) => a[0] - b[0])
  }, [plan])

  const byId = useMemo(
    () => new Map((plan?.steps ?? []).map(s => [s.id, s])),
    [plan],
  )
  const focusStep = focusId ? byId.get(focusId) : undefined
  const upIds = useMemo(() => new Set(focusStep?.depends_on ?? []), [focusStep])
  const downIds = useMemo(
    () =>
      new Set(
        (plan?.steps ?? [])
          .filter(s => focusId && s.depends_on.includes(focusId))
          .map(s => s.id),
      ),
    [plan, focusId],
  )
  const doneCount = plan?.steps.filter(s => s.status === 'done').length ?? 0
  const runningCount =
    plan?.steps.filter(s => BUSY_STATUSES.includes(s.status)).length ?? 0

  const copyResultsPath = () => {
    if (!plan?.results_dir) return
    navigator.clipboard?.writeText(plan.results_dir)
    setCopiedPath(true)
    notify('Путь к результатам скопирован', { type: 'success' })
    setTimeout(() => setCopiedPath(false), 1800)
  }

  return (
    <div className="fl">
      <style>{FLOWLINE_CSS}</style>

      {/* Left Sidebar */}
      <aside className="fl-sidebar">
        <div className="fl-brand" style={{ justifyContent: 'flex-end' }}>
          <button
            type="button"
            className={`fl-btn icon-only subtle${view === 'settings' ? ' on' : ''}`}
            title={view === 'settings' ? 'Вернуться к планам' : 'Настройки и промпты'}
            onClick={() => setView(view === 'settings' ? 'plans' : 'settings')}
          >
            <Sliders size={15} />
          </button>
        </div>

        <button
          type="button"
          className="fl-btn primary"
          style={{ width: '100%', padding: '9px 12px' }}
          onClick={() => {
            setCreating(true)
            setSelId('')
            setView('plans')
          }}
        >
          <Plus size={16} />
          <span>Новый план</span>
        </button>

        {view === 'settings' ? (
          <div className="stack" style={{ gap: 6, marginTop: 4 }}>
            <div className="eyebrow" style={{ padding: '0 4px 2px' }}>
              Разделы настроек
            </div>
            {(
              [
                ['all', 'Все разделы'],
                ['execution', 'Параметры запуска'],
                ['planner', 'Промпт планировщика'],
                ['step', 'Промпт шага'],
                ['analysis', 'Промпт анализа'],
              ] as const
            ).map(([id, label]) => (
              <div
                key={id}
                className={`fl-plan-item${settingsSection === id ? ' sel' : ''}`}
                onClick={() => setSettingsSection(id)}
              >
                <div className="pl-row spread">
                  <span style={{ fontWeight: 550, color: 'var(--fl-text-strong)' }}>{label}</span>
                  {id !== 'all' &&
                    id !== 'execution' &&
                    cfg &&
                    !cfg.prompts[id].default && (
                      <span className="fl-chip" style={{ color: 'var(--fl-accent)' }}>
                        изменён
                      </span>
                    )}
                </div>
              </div>
            ))}
            <button
              type="button"
              className="fl-btn subtle"
              style={{ marginTop: 8, width: '100%' }}
              onClick={() => setView('plans')}
            >
              ← Вернуться к планам
            </button>
          </div>
        ) : (
          <>
            {plans.length > 0 && (
              <>
                <div className="fl-search">
                  <Search size={14} className="ic" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Поиск плана или папки…"
                  />
                  {search && (
                    <button
                      type="button"
                      className="fl-btn fl-search-clear"
                      onClick={() => setSearch('')}
                      title="Очистить поиск"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div className="fl-filters">
                  {(
                    [
                      ['all', 'Все', plans.length],
                      ['active', 'В работе', activeCount],
                      ['done', 'Готово', plans.filter(p => p.status === 'done').length],
                      [
                        'issues',
                        'Сбои',
                        plans.filter(p => PROBLEM_STATUSES.includes(p.status)).length,
                      ],
                    ] as const
                  ).map(([key, label, cnt]) => (
                    <button
                      key={key}
                      type="button"
                      className={`fl-filter-chip${filter === key ? ' on' : ''}`}
                      onClick={() => setFilter(key)}
                    >
                      <span>{label}</span>
                      {cnt > 0 && <span className="cnt">{cnt}</span>}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="fl-plan-list">
              {plans.length === 0 && (
                <div className="pl-muted" style={{ padding: '12px 4px', textAlign: 'center' }}>
                  Планов пока нет. Нажми «Новый план», чтобы создать первый конвейер.
                </div>
              )}
              {plans.length > 0 && filteredPlans.length === 0 && (
                <div className="pl-muted" style={{ padding: '12px 4px', textAlign: 'center' }}>
                  По фильтру ничего не найдено.
                </div>
              )}
              {filteredPlans.map(p => {
                const pct = p.steps_total ? Math.round((p.steps_done / p.steps_total) * 100) : 0
                const meta = statusMeta(p.status)
                return (
                  <div
                    key={p.id}
                    className={`fl-plan-item${!creating && p.id === selId ? ' sel' : ''}`}
                    onClick={() => {
                      setCreating(false)
                      setSelId(p.id)
                    }}
                  >
                    <div className="fl-plan-title">{p.title}</div>
                    <div className="fl-plan-sub">
                      <span className="truncate" title={p.project || 'домашняя папка'}>
                        {p.project ? shortProjectPath(p.project) : '~'}
                      </span>
                      <span>{fmtRelativeTime(p.updated_at)}</span>
                    </div>
                    <div className="pl-row spread" style={{ marginBottom: 7, gap: 6 }}>
                      <StatusPill status={p.status} />
                      <span className="pl-muted tabular" style={{ fontSize: 11.5 }}>
                        {p.steps_done}/{p.steps_total} · {fmtCredits(p.credits)} кр
                      </span>
                    </div>
                    <div className="fl-bar">
                      <span
                        className="fl-bar-seg"
                        style={{
                          width: `${pct}%`,
                          background: meta.color,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </aside>

      {/* Main Content */}
      <main className="fl-main">
        <div className="fl-main-inner">
          {view === 'settings' && cfg && (
            <SettingsPanel
              api={api}
              cfg={cfg}
              activeSection={settingsSection}
              setCfg={setCfg}
              notify={notify}
            />
          )}

          {view === 'plans' && creating && (
            <CreatePlanView
              recentProjects={recentProjects}
              submitting={submittingCreate}
              onCreate={handleCreatePlan}
              onCancel={() => {
                setCreating(false)
                if (!selId && plans.length > 0) setSelId(plans[0].id)
              }}
            />
          )}

          {view === 'plans' && !creating && !plan && (
            <div className="fl-empty">
              <div className="fl-empty-icon">
                <Workflow size={22} />
              </div>
              <b>Выбери план слева или запусти новый конвейер</b>
              <div style={{ maxWidth: 420 }}>
                Flowline разбивает сложную задачу на независимые этапы, выполняет их параллельно в сессиях Kiro и собирает проверяемый отчёт.
              </div>
              <button
                type="button"
                className="fl-btn primary"
                style={{ marginTop: 6 }}
                onClick={() => setCreating(true)}
              >
                <Plus size={16} />
                <span>Создать новый план</span>
              </button>
            </div>
          )}

          {view === 'plans' && !creating && plan && (
            <>
              {/* Hero Command Card */}
              <section
                className="fl-card hero-card"
                style={
                  {
                    ['--hero-accent' as string]: statusMeta(plan.status).color,
                  } as CSSProperties
                }
              >
                <div className="fl-hero">
                  <div style={{ minWidth: 0 }}>
                    <div className="pl-row" style={{ gap: 8 }}>
                      <StatusPill status={plan.status} />
                      {runningCount > 0 && (
                        <span className="fl-lane-badge">
                          активно сессий: {runningCount}
                        </span>
                      )}
                      {editable && (
                        <button
                          type="button"
                          className="fl-btn sm ghost"
                          onClick={openEditMeta}
                          title="Изменить название, цель или папку проекта"
                        >
                          <Pencil size={12} />
                          <span>Изменить</span>
                        </button>
                      )}
                    </div>

                    <h1 style={{ marginTop: 9, overflowWrap: 'anywhere' }}>{plan.title}</h1>

                    {plan.request && plan.request.trim() !== plan.title.trim() && (
                      <div
                        className="pl-muted"
                        style={{
                          marginTop: 6,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                        title={plan.request}
                      >
                        {plan.request}
                      </div>
                    )}

                    <div className="fl-meta-row">
                      <span className="fl-meta-tag" title={plan.project || 'домашняя папка'}>
                        <FolderOpen size={13} />
                        <span>{shortProjectPath(plan.project)}</span>
                      </span>
                      <span className="fl-meta-tag">
                        <Brain
                          size={13}
                          style={{ color: plan.use_obsidian ? 'var(--fl-accent)' : undefined }}
                        />
                        <span>{plan.use_obsidian ? 'Obsidian подключён' : 'Без Obsidian'}</span>
                      </span>
                      <span className="fl-meta-tag tabular">
                        <span>
                          Готово {doneCount} из {plan.steps.length}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="fl-stats">
                    <div className="fl-stat total">
                      <span className="pl-muted">Всего кр.</span>
                      <b>{fmtCredits(plan.credits.total)}</b>
                    </div>
                    <div className="fl-stat">
                      <span className="pl-muted">План</span>
                      <b>{fmtCredits(plan.credits.planning)}</b>
                    </div>
                    <div className="fl-stat">
                      <span className="pl-muted">Шаги</span>
                      <b>{fmtCredits(plan.credits.steps)}</b>
                    </div>
                  </div>
                </div>

                {plan.steps.length > 0 && (
                  <div style={{ marginTop: 16 }}>
                    <SegmentedBar
                      steps={plan.steps}
                      large
                      focusId={focusId}
                      onSelectStep={id => handleSelectStep(focusId === id ? '' : id)}
                    />
                  </div>
                )}

                {plan.error && (
                  <div className="fl-alert">
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{plan.error}</span>
                  </div>
                )}

                {plan.results_dir && plan.steps.length > 0 && (
                  <div className="fl-results-strip">
                    <FolderOpen size={14} style={{ color: 'var(--fl-muted)', flexShrink: 0 }} />
                    <span className="pl-muted">Артефакты и report.md:</span>
                    <code>{plan.results_dir}</code>
                    <button type="button" className="fl-btn sm subtle" onClick={copyResultsPath}>
                      {copiedPath ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedPath ? 'Скопировано' : 'Копировать путь'}</span>
                    </button>
                  </div>
                )}

                <div className="fl-actions-bar">
                  {!plan.busy && plan.steps.length === 0 && (
                    <button
                      type="button"
                      className="fl-btn primary"
                      onClick={() =>
                        act(
                          () => api.post(`${PLAN_API}/plans/${plan.id}/plan`),
                          'Планировщик запущен',
                        )
                      }
                    >
                      <Sparkles size={15} />
                      <span>Составить план</span>
                    </button>
                  )}

                  {!plan.busy && plan.steps.length > 0 && plan.status !== 'done' && (
                    <button
                      type="button"
                      className="fl-btn primary"
                      onClick={() =>
                        act(
                          () => api.post(`${PLAN_API}/plans/${plan.id}/run`),
                          RESUMABLE_STATUSES.includes(plan.status)
                            ? 'Выполнение продолжено'
                            : 'Конвейер запущен',
                        )
                      }
                    >
                      <Play size={15} />
                      <span>
                        {RESUMABLE_STATUSES.includes(plan.status)
                          ? 'Продолжить незавершённые'
                          : 'Запустить конвейер'}
                      </span>
                    </button>
                  )}

                  {!plan.busy && plan.steps.length > 0 && plan.status === 'done' && (
                    <button
                      type="button"
                      className="fl-btn subtle"
                      onClick={() => setRestartAllOpen(true)}
                    >
                      <RotateCcw size={14} />
                      <span>Запустить заново</span>
                    </button>
                  )}

                  {!plan.busy &&
                    plan.steps.length > 0 &&
                    RESUMABLE_STATUSES.includes(plan.status) &&
                    doneCount > 0 && (
                      <button
                        type="button"
                        className="fl-btn subtle"
                        onClick={() => setRestartAllOpen(true)}
                      >
                        <RotateCcw size={14} />
                        <span>Перезапустить с нуля</span>
                      </button>
                    )}

                  {!plan.busy &&
                    plan.steps.length > 0 &&
                    (plan.status === 'draft' || plan.status === 'ready') && (
                      <button
                        type="button"
                        className="fl-btn subtle"
                        onClick={() =>
                          act(
                            () => api.post(`${PLAN_API}/plans/${plan.id}/plan`),
                            'Планировщик перезапущен',
                          )
                        }
                      >
                        <Sparkles size={14} />
                        <span>Пересобрать план</span>
                      </button>
                    )}

                  {plan.busy && (
                    <button
                      type="button"
                      className="fl-btn pl-danger"
                      onClick={() =>
                        act(
                          () => api.post(`${PLAN_API}/plans/${plan.id}/cancel`),
                          'Конвейер остановлен',
                        )
                      }
                    >
                      <Square size={14} />
                      <span>Остановить выполнение</span>
                    </button>
                  )}

                  {!plan.busy && plan.steps.length > 0 && (
                    <button
                      type="button"
                      className="fl-btn subtle"
                      title="Открыть постоянную сессию чата с путём к report.md и критериями всех шагов"
                      onClick={async () => {
                        try {
                          const r = await api.post<{ url: string }>(
                            `${PLAN_API}/plans/${plan.id}/analyze`,
                          )
                          navigate(r.url)
                        } catch (e) {
                          notify(String(e), { type: 'error' })
                        }
                      }}
                    >
                      <MessageSquare size={14} />
                      <span>Анализ в чате</span>
                      <ArrowRight size={13} />
                    </button>
                  )}

                  <button
                    type="button"
                    className="fl-btn pl-danger"
                    style={{ marginLeft: 'auto' }}
                    disabled={plan.busy}
                    onClick={() => setDeletePlanOpen(true)}
                  >
                    <Trash2 size={14} />
                    <span>Удалить</span>
                  </button>
                </div>
              </section>

              {/* Stage Pipeline Board */}
              <StageBoard
                steps={plan.steps}
                stages={stages}
                focusId={focusId}
                upIds={upIds}
                downIds={downIds}
                editable={editable}
                busy={plan.busy || BUSY_STATUSES.includes(plan.status)}
                onFocus={handleSelectStep}
                onAddStep={handleAddStep}
                onStartPlanning={() =>
                  void act(
                    () => api.post(`${PLAN_API}/plans/${plan.id}/plan`),
                    'Планировщик запущен',
                  )
                }
              />

              {/* Step Inspector */}
              <div ref={inspectorAnchorRef}>
                {focusStep && (
                  <StepInspector
                    plan={plan}
                    step={focusStep}
                    byId={byId}
                    downIds={downIds}
                    editable={editable}
                    startInEdit={startStepEdit}
                    onClearEditFlag={() => setStartStepEdit(false)}
                    onSelectStep={handleSelectStep}
                    onClose={() => setFocusId('')}
                    onSaveStep={handleSaveStep}
                    onDeleteStep={handleDeleteStep}
                    onRerunFromStep={handleRerunFromStep}
                    onOpenChat={slotKey => navigate(`/chat?sid=${slotKey}`)}
                    notify={notify}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Delete Plan Confirmation Modal */}
      <Modal
        open={deletePlanOpen}
        onClose={() => setDeletePlanOpen(false)}
        title="Удалить план?"
        maxWidth={440}
        footer={
          <>
            <Btn onClick={() => setDeletePlanOpen(false)}>Отмена</Btn>
            <Btn
              danger
              onClick={async () => {
                if (!plan) return
                const idToDelete = plan.id
                setDeletePlanOpen(false)
                await act(
                  () => api.del(`${PLAN_API}/plans/${idToDelete}`),
                  'План удалён',
                )
                setSelId('')
              }}
            >
              Удалить план
            </Btn>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
          План <b>«{plan?.title}»</b> будет удалён из списка Flowline. Созданные постоянные сессии в Kiro Crew сохранятся.
        </p>
      </Modal>

      {/* Restart Whole Plan Confirmation Modal */}
      <Modal
        open={restartAllOpen}
        onClose={() => setRestartAllOpen(false)}
        title="Запустить все шаги с начала?"
        maxWidth={460}
        footer={
          <>
            <Btn onClick={() => setRestartAllOpen(false)}>Отмена</Btn>
            <Btn
              primary
              onClick={async () => {
                setRestartAllOpen(false)
                await handleRestartWholePlan()
              }}
            >
              Сбросить и запустить
            </Btn>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
          Все {plan?.steps.length ?? 0} шагов плана перейдут в статус «Ожидает» и конвейер выполнит их заново с первого этапа.
        </p>
      </Modal>

      {/* Edit Plan Metadata Modal */}
      <Modal
        open={editMetaOpen}
        onClose={() => setEditMetaOpen(false)}
        title="Параметры плана"
        maxWidth={560}
        footer={
          <>
            <Btn onClick={() => setEditMetaOpen(false)}>Отмена</Btn>
            <Btn primary disabled={!metaDraft.title.trim()} onClick={saveEditMeta}>
              Сохранить
            </Btn>
          </>
        }
      >
        <div className="fl-portal">
          <label className="fl-label" style={{ marginTop: 0 }}>
            Название плана
          </label>
          <input
            value={metaDraft.title}
            onChange={e => setMetaDraft({ ...metaDraft, title: e.target.value })}
          />

          <label className="fl-label">Цель / запрос</label>
          <textarea
            rows={5}
            value={metaDraft.request}
            onChange={e => setMetaDraft({ ...metaDraft, request: e.target.value })}
          />

          <label className="fl-label">Рабочая папка проекта</label>
          <input
            value={metaDraft.project}
            onChange={e => setMetaDraft({ ...metaDraft, project: e.target.value })}
            placeholder="Пусто — домашняя папка (~)"
          />

          <label className="fl-label">Лимит кредитов (0 — без лимита)</label>
          <input
            type="number"
            min={0}
            step="any"
            value={metaDraft.max_credits}
            onChange={e => setMetaDraft({ ...metaDraft, max_credits: toLimit(e.target.value) })}
          />

          <label className="pl-row" style={{ marginTop: 14, cursor: 'pointer', gap: 8 }}>
            <input
              type="checkbox"
              checked={metaDraft.use_obsidian}
              onChange={e => setMetaDraft({ ...metaDraft, use_obsidian: e.target.checked })}
            />
            <span>Учитывать заметки Obsidian при планировании</span>
          </label>
        </div>
      </Modal>
    </div>
  )
}
