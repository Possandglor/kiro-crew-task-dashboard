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
      <div className="eyebrow">Новый конвейер</div>
      <h1 style={{ margin: '6px 0 4px' }}>Какую задачу нужно разобрать и выполнить?</h1>
      <div className="pl-muted">
        Опиши цель и контекст. Планировщик Kiro соберёт параллельный граф шагов с критериями готовности.
      </div>

      <label className="fl-label" style={{ marginTop: 16 }}>
        Цель и детали запроса
      </label>
      <textarea
        rows={6}
        autoFocus
        value={form.request}
        onChange={e => setForm({ ...form, request: e.target.value })}
        onKeyDown={handleKeyDown}
        placeholder="Например: проанализировать, почему лямбды долго обрабатывают заявки в проде, проверить поллеры, память, холодные старты и свести отчёт с цифрами"
      />
      <div className="pl-muted" style={{ fontSize: 11.5, marginTop: 4 }}>
        Совет: нажми <code>Ctrl + Enter</code>, чтобы сразу создать и запустить планировщик.
      </div>

      <div className="fl-grid2" style={{ marginTop: 6 }}>
        <div>
          <label className="fl-label">Короткое название (необязательно)</label>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="Подставится из первой строки цели"
          />
        </div>
        <div>
          <label className="fl-label">Рабочая папка проекта</label>
          <input
            value={form.project}
            onChange={e => setForm({ ...form, project: e.target.value })}
            placeholder="Пусто — домашняя папка (~)"
          />
        </div>
      </div>

      {recentProjects.length > 0 && (
        <div className="pl-row" style={{ gap: 6, marginTop: 8 }}>
          <span className="pl-muted" style={{ fontSize: 11.5 }}>
            Недавние папки:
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
              <span>{shortProjectPath(proj)}</span>
            </button>
          ))}
        </div>
      )}

      <div style={{ marginTop: 12, maxWidth: 260 }}>
        <label className="fl-label" style={{ marginTop: 0 }}>
          Лимит кредитов (0 — без лимита)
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
            Подключить базу знаний Obsidian и MCP-знания
          </div>
          <div className="pl-muted" style={{ fontSize: 12 }}>
            Планировщик предварительно найдёт релевантные заметки и учтёт архитектуру и ранбуки.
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
          <span>Создать и составить план</span>
        </button>
        <button
          type="button"
          className="fl-btn subtle"
          disabled={!canSubmit}
          onClick={() => onCreate(form, false)}
        >
          <Plus size={15} />
          <span>Сохранить как черновик</span>
        </button>
        <button type="button" className="fl-btn ghost" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </section>
  )
}
