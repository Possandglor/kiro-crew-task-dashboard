import { useAppApi, useNavigate, useNotify } from '@kirocrew/app-sdk'
import { Btn, EmptyState, PageHeader } from '@kirocrew/app-sdk/ui'
import { useCallback, useEffect, useMemo, useState } from 'react'

const API = '/api/apps/task-dashboard'
const STANDALONE = '' // tasks without a project folder ("Точечные задачи")

type Status = 'open' | 'running' | 'done' | 'blocked' | 'cancelled'
const STATUSES: Status[] = ['open', 'running', 'done', 'blocked', 'cancelled']
const STATUS_LABEL: Record<Status, string> = {
  open: 'Открыта', running: 'В работе', done: 'Выполнено', blocked: 'Заблокирована', cancelled: 'Отменено',
}
const STATUS_COLOR: Record<Status, string> = {
  open: '#e0b84f', running: '#6c9fff', done: '#6fcf97', blocked: '#ec6f6f', cancelled: '#8b919c',
}

interface Note { text: string; at: number }
interface Todo {
  id: string; title: string; description: string; draft_description: string; project: string
  jira_key: string; status: Status; blocked_reason: string; summary: string; created_by: string
  launched_session_id: string; scheduled_at: number | null; version: number; notes?: Note[]
}
interface Project { path: string; name: string; color: string; icon: string }
const PROJECT_COLORS = ['#6c9fff', '#6fcf97', '#e0b84f', '#ec6f6f', '#b58cff', '#4fd1c5', '#f08c5a', '#8b919c']
const PROJECT_ICONS = ['📁', '🚀', '🛠', '📊', '🧪', '📦', '🎯', '🌐', '🔒', '📚', '⚙️', '💡']
interface ListResponse { todos: Todo[]; projects: Project[]; home: string }
interface DirListing { path: string; home: string; parent: string | null; dirs: string[] }
type Run = (fn: () => Promise<unknown>, ok?: string) => Promise<void>
type Api = ReturnType<typeof useAppApi>

const LAST_KEY = 'tdb.lastProject'
const CSS = `
.tdb-credit { text-align: center; font-size: 11px; opacity: .4; padding-top: 8px; user-select: none; }
.tdb { color: #e8e8ea; font-size: 14px; max-width: 100%; overflow-wrap: anywhere; }
.tdb .fold > *, .tdb .section, .tdb .panel { min-width: 0; max-width: 100%; }
.tdb [style*="display: grid"] { grid-template-columns: minmax(0, 1fr); min-width: 0; }
.tdb input, .tdb textarea { max-width: 100%; box-sizing: border-box; }
.tdb textarea.resizable { resize: vertical; min-height: 60px; max-height: 60vh; font-family: inherit; }
.tdb input, .tdb textarea {
  background: #181b22; color: #e8e8ea; border: 1px solid #3a3f4b; border-radius: 8px;
  padding: 8px 10px; font: inherit; min-width: 0; width: 100%; box-sizing: border-box;
}
.tdb input::placeholder, .tdb textarea::placeholder { color: #6f7581; }
.tdb input:focus, .tdb textarea:focus { outline: none; border-color: #6fcf97; }
.tdb .chip {
  background: transparent; color: #aab0bb; border: 1px solid #3a3f4b; border-radius: 999px;
  padding: 3px 11px; font: inherit; font-size: 12.5px; cursor: pointer; white-space: nowrap;
}
.tdb .chip:hover:not(:disabled) { border-color: #6f7581; color: #fff; }
.tdb .chip.on { color: #101217; border-color: transparent; font-weight: 600; }
.tdb .chip:disabled { opacity: 0.4; cursor: default; }
.tdb .muted { color: #7d8390; font-size: 12.5px; }
.tdb .label { color: #7d8390; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }
.tdb .panel { background: #161920; border: 1px solid #262a33; border-radius: 12px; padding: 16px; }
.tdb .card { background: #161920; border: 1px solid #262a33; border-radius: 12px; padding: 16px; cursor: pointer; display: grid; gap: 10px; }
.tdb .card:hover { border-color: #3d4350; background: #1a1d25; }
.tdb .card.dashed { border-style: dashed; }
.tdb .card.dragging { opacity: 0.4; }
.tdb .card.drop { border-color: #6fcf97; box-shadow: 0 0 0 2px rgba(111,207,151,0.35); }
.tdb .bar { height: 6px; background: #262a33; border-radius: 3px; overflow: hidden; }
.tdb .bar > span { display: block; height: 100%; background: #6fcf97; }
.tdb .link { background: none; border: none; color: #8a909c; cursor: pointer; font: inherit; font-size: 12.5px; padding: 0; }
.tdb .link:hover { color: #e8e8ea; }
.tdb .danger { color: #ec6f6f; }
.tdb .row { display: grid; gap: 0; background: #161920; border: 1px solid #262a33; border-radius: 10px; }
.tdb .row:hover { border-color: #3d4350; }
.tdb .rowline { display: flex; align-items: center; gap: 12px; padding: 9px 14px; min-height: 42px; min-width: 0; }
.tdb .title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer; font-weight: 500; }
.tdb .pill { font-size: 11.5px; padding: 2px 9px; border-radius: 999px; white-space: nowrap; border: 1px solid; }
.tdb .section { display: grid; gap: 8px; }
.tdb .sessbtn { background: #6fcf97; color: #101217; border: none; border-radius: 8px; padding: 5px 12px; font: inherit; font-size: 12.5px; font-weight: 600; cursor: pointer; white-space: nowrap; }
.tdb .sessbtn:hover { filter: brightness(1.08); }
.tdb .fold { border-top: 1px solid #262a33; padding: 14px; display: grid; gap: 18px; }
`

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
  const style = props.on ? { background: props.color ?? '#e8e8ea' } : undefined
  return (
    <button type="button" className={`chip${props.on ? ' on' : ''}`} style={style} disabled={props.disabled} onClick={props.onClick}>
      {props.label}{props.count !== undefined ? ` ${props.count}` : ''}
    </button>
  )
}

function Pill({ status }: { status: Status }) {
  return <span className="pill" style={{ color: STATUS_COLOR[status], borderColor: STATUS_COLOR[status] }}>{STATUS_LABEL[status]}</span>
}

function Progress({ todos }: { todos: Todo[] }) {
  const total = todos.length
  const done = todos.filter((t) => t.status === 'done').length
  const pct = total ? Math.round((done / total) * 100) : 0
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div className="bar"><span style={{ width: `${pct}%` }} /></div>
      <div className="muted">выполнено {done} из {total}</div>
    </div>
  )
}

function Dots({ todos }: { todos: Todo[] }) {
  const parts = STATUSES.map((s) => ({ s, n: todos.filter((t) => t.status === s).length })).filter((x) => x.n > 0)
  if (parts.length === 0) return <span className="muted">задач нет</span>
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13 }}>
      {parts.map(({ s, n }) => (
        <span key={s} style={{ color: STATUS_COLOR[s] }}>● {n} {STATUS_LABEL[s].toLowerCase()}</span>
      ))}
    </div>
  )
}

export default function TaskDashboardApp() {
  const api = useAppApi()
  const notify = useNotify()
  const navigate = useNavigate()
  const [todos, setTodos] = useState<Todo[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [home, setHome] = useState('')
  const [openKey, setOpenKeyState] = useState<string | null>(() => {
    try { return localStorage.getItem(LAST_KEY) } catch { return null }
  })
  const [loaded, setLoaded] = useState(false)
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

  const refresh = useCallback(async () => {
    try {
      const data = await api.get<ListResponse>(`${API}/todos`)
      setTodos(data.todos); setProjects(data.projects); setHome(data.home); setError(null); setLoaded(true)
    } catch (e) {
      setError(errText(e))
    }
  }, [api])

  useEffect(() => {
    void refresh()
    const t = setInterval(() => void refresh(), 5000)
    return () => clearInterval(t)
  }, [refresh])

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
    <div className="tdb" style={{ padding: 24, display: 'grid', gap: 20, width: '100%', boxSizing: 'border-box' }}>
      <style>{CSS}</style>
      <PageHeader title="Task Dashboard" />
      {error && <div className="danger">Не удалось загрузить данные: {error}</div>}
      {openKey === null ? (
        <Home todos={todos} projects={projects} home={home} busy={busy} run={run} api={api} onOpen={setOpenKey} />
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
          onBack={() => setOpenKey(null)}
        />
      )}
      <div className="tdb-credit">© Владислав Симоненко</div>
    </div>
  )
}

// ---------------------------------------------------------------- folder picker (no typing paths)

function DirPicker(props: { api: Api; onPick: (path: string) => void; initial: string }) {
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

  if (!listing) return <div className="muted">{err || 'Открываю папки…'}</div>
  const crumbs = listing.path.replace(listing.home, '').split('/').filter(Boolean)
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" className="link" onClick={() => void go(listing.home)}>домашняя</button>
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
        {listing.parent && <Chip label="↑ наверх" onClick={() => void go(listing.parent!)} />}
        {listing.dirs.length === 0 && <span className="muted">внутри нет папок</span>}
        {listing.dirs.map((d) => (
          <Chip key={d} label={`📁 ${d}`} onClick={() => void go(listing.path + '/' + d)} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <Btn primary onClick={() => onPick(listing.path)}>Выбрать эту папку</Btn>
        <span className="muted">{shortPath(listing.path, listing.home)}</span>
      </div>
      {err && <div className="danger">{err}</div>}
    </div>
  )
}

// ---------------------------------------------------------------- home

function Home(props: {
  todos: Todo[]; projects: Project[]; home: string; busy: boolean; run: Run; api: Api; onOpen: (key: string) => void
}) {
  const { todos, projects, home, busy, run, api, onOpen } = props
  const [dragKey, setDragKey] = useState<string | null>(null)
  const [overKey, setOverKey] = useState<string | null>(null)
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
    { key: STANDALONE, name: 'Точечные задачи', path: '', color: '', icon: '', todos: todos.filter((t) => t.project === STANDALONE) },
    ...projects.map((p) => ({ key: p.path, name: p.name, path: p.path, color: p.color, icon: p.icon, todos: todos.filter((t) => t.project === p.path) })),
  ], [todos, projects])

  const submitProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pPath || busy) return
    void run(async () => {
      await api.post(`${API}/projects`, { name: pName, path: pPath, color: pColor, icon: pIcon })
      setPName(''); setPPath(''); setForm('none')
    }, 'Проект создан')
  }

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos`, { title, description: text, project, jira_key: jira })
      setTitle(''); setText(''); setJira(''); setForm('none')
    }, 'Задача создана')
  }

  return (
    <>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Btn primary onClick={() => { setPPicking(false); setForm(form === 'project' ? 'none' : 'project') }}>Новый проект</Btn>
        <Btn onClick={() => setForm(form === 'task' ? 'none' : 'task')}>Новая задача</Btn>
      </div>

      {form === 'project' && (
        <form onSubmit={submitProject} className="panel" style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="label">Название</div>
            <input autoFocus value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Например, Payments" />
          </div>
          <div>
            <div className="label">Цвет и иконка</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              {PROJECT_COLORS.map((c) => (
                <button key={c} type="button" onClick={() => setPColor(c)} aria-label={c}
                  style={{ width: 22, height: 22, borderRadius: 11, background: c, border: pColor === c ? '2px solid #fff' : '2px solid transparent', cursor: 'pointer' }} />
              ))}
              <span style={{ width: 12 }} />
              {PROJECT_ICONS.map((i) => (
                <button key={i} type="button" onClick={() => setPIcon(i)}
                  style={{ fontSize: 18, background: pIcon === i ? '#262a33' : 'transparent', border: '1px solid ' + (pIcon === i ? '#3d4350' : 'transparent'), borderRadius: 8, cursor: 'pointer', padding: '2px 5px' }}>{i}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="label">Папка проекта</div>
            {pPath && !pPicking ? (
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span>{shortPath(pPath, home)}</span>
                <button type="button" className="link" onClick={() => setPPicking(true)}>сменить</button>
              </div>
            ) : (
              <DirPicker api={api} initial={home} onPick={(p) => { setPPath(p); setPPicking(false) }} />
            )}
          </div>
          <div><Btn primary type="submit" disabled={!pPath || busy}>Создать проект</Btn></div>
        </form>
      )}

      {form === 'task' && (
        <form onSubmit={submitTask} className="panel" style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="label">Заголовок *</div>
            <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Что нужно сделать" />
          </div>
          <div>
            <div className="label">Проект</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Chip label="Точечные задачи" on={project === STANDALONE} onClick={() => setProject(STANDALONE)} />
              {projects.map((p) => <Chip key={p.path} label={p.name} on={project === p.path} onClick={() => setProject(p.path)} />)}
            </div>
          </div>
          <div>
            <div className="label">Короткий текст (описание можно сгенерировать по нему)</div>
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div>
            <div className="label">Jira</div>
            <input value={jira} onChange={(e) => setJira(e.target.value)} placeholder="IDA-1234 (необязательно)" />
          </div>
          <div><Btn primary type="submit" disabled={!title.trim() || busy}>Создать задачу</Btn></div>
        </form>
      )}

      {cards.length === 0 && <EmptyState title="Проектов пока нет" />}
      {projects.length > 1 && <div className="muted">Перетащите карточку проекта на другую, чтобы поменять порядок.</div>}
      <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
        {cards.map((c) => {
          const movable = c.key !== STANDALONE
          return (
          <div key={c.key || 'standalone'} role="button" tabIndex={0}
            draggable={movable}
            className={`card${c.key === STANDALONE ? ' dashed' : ''}${dragKey === c.key ? ' dragging' : ''}${overKey === c.key && dragKey && dragKey !== c.key ? ' drop' : ''}`}
            style={c.color ? { borderTop: `4px solid ${c.color}` } : undefined}
            onDragStart={movable ? (e) => { setDragKey(c.key); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', c.key) } : undefined}
            onDragOver={movable && dragKey ? (e) => { e.preventDefault(); setOverKey(c.key) } : undefined}
            onDragLeave={() => setOverKey((k) => (k === c.key ? null : k))}
            onDrop={movable && dragKey ? (e) => { e.preventDefault(); const from = dragKey; setDragKey(null); setOverKey(null); reorder(from, c.key) } : undefined}
            onDragEnd={() => { setDragKey(null); setOverKey(null) }}
            onClick={() => onOpen(c.key)} onKeyDown={(e) => { if (e.key === 'Enter') onOpen(c.key) }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: c.color || undefined }}>{c.icon ? `${c.icon} ` : ''}{c.name}</div>
              <div className="muted" style={{ wordBreak: 'break-all' }}>{c.path ? shortPath(c.path, home) : 'без папки, запускаются в домашней'}</div>
            </div>
            <Progress todos={c.todos} />
            <Dots todos={c.todos} />
          </div>
          )
        })}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- project page

function ProjectSettings(props: {
  api: Api; run: Run; project: Project; home: string; taskCount: number
  onClose: () => void; onMoved: (newPath: string) => void; onDeleted: () => void
}) {
  const { api, run, project, home, taskCount, onClose, onMoved, onDeleted } = props
  const [name, setName] = useState(project.name)
  const [color, setColor] = useState(project.color)
  const [icon, setIcon] = useState(project.icon)
  const [path, setPath] = useState(project.path)
  const [picking, setPicking] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    const body: Record<string, string> = { name: name.trim(), color, icon }
    const moved = path !== project.path
    if (moved) body.path = path
    void run(async () => {
      await api.patch(`${API}/projects?path=${encodeURIComponent(project.path)}`, body)
      onClose()
      if (moved) onMoved(path)
    }, 'Настройки сохранены')
  }

  const remove = () => {
    if (taskCount > 0 || !window.confirm(`Удалить проект «${project.name}»?`)) return
    void run(async () => {
      await api.del(`${API}/projects?path=${encodeURIComponent(project.path)}`)
      onClose()
      onDeleted()
    }, 'Проект удалён')
  }

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
      <form onClick={(e) => e.stopPropagation()} onSubmit={save} className="panel"
        style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 560, maxHeight: '85vh', overflowY: 'auto', background: '#161920' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 600 }}>Настройки проекта</span>
          <button type="button" className="link" onClick={onClose}>Закрыть (Esc)</button>
        </div>

        <div>
          <div className="label">Название</div>
          <input autoFocus value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <div className="label">Цвет и иконка</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            {PROJECT_COLORS.map((c) => (
              <button key={c} type="button" onClick={() => setColor(c)} aria-label={c}
                style={{ width: 22, height: 22, borderRadius: 11, background: c, border: color === c ? '2px solid #fff' : '2px solid transparent', cursor: 'pointer' }} />
            ))}
            <span style={{ width: 12 }} />
            {PROJECT_ICONS.map((i) => (
              <button key={i} type="button" onClick={() => setIcon(i)}
                style={{ fontSize: 18, background: icon === i ? '#262a33' : 'transparent', border: '1px solid ' + (icon === i ? '#3d4350' : 'transparent'), borderRadius: 8, cursor: 'pointer', padding: '2px 5px' }}>{i}</button>
            ))}
          </div>
        </div>

        <div>
          <div className="label">Папка проекта</div>
          <div className="muted" style={{ wordBreak: 'break-all', color: path !== project.path ? '#e0b84f' : undefined }}>
            {shortPath(path, home)}{path !== project.path && '  (будет изменена)'}
          </div>
          {!picking ? (
            <div style={{ marginTop: 6 }}><Btn onClick={() => setPicking(true)}>Сменить папку</Btn></div>
          ) : (
            <div style={{ marginTop: 8 }}>
              <DirPicker api={api} initial={path || home} onPick={(p) => { setPath(p); setPicking(false) }} />
              <div style={{ marginTop: 6 }}><Btn onClick={() => setPicking(false)}>Отмена выбора</Btn></div>
            </div>
          )}
          {path !== project.path && (
            <div className="muted" style={{ marginTop: 6 }}>Задачи проекта переедут в новую папку. Уже запущенные сессии останутся в прежней.</div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <Btn primary type="submit" disabled={!name.trim()}>Сохранить</Btn>
          <Btn onClick={onClose}>Отмена</Btn>
          <span style={{ marginLeft: 'auto' }} />
          {taskCount === 0
            ? <button type="button" className="link danger" onClick={remove}>Удалить проект</button>
            : <span className="muted">Удалить можно, когда в проекте нет задач ({taskCount})</span>}
        </div>
      </form>
    </div>
  )
}

function ProjectPage(props: {
  projectKey: string; todos: Todo[]; projects: Project[]; home: string; busy: boolean
  run: Run; api: Api; navigate: (to: string) => void; onBack: () => void; onPathChange: (key: string) => void
}) {
  const { projectKey, todos, projects, home, busy, run, api, navigate, onBack, onPathChange } = props
  const meta = projects.find((p) => p.path === projectKey)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const name = projectKey === STANDALONE ? 'Точечные задачи' : (meta?.name ?? projectKey)
  const accent = meta?.color || undefined
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [jira, setJira] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  const shown = filter === 'all' ? todos : todos.filter((t) => t.status === filter)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos`, { title, description: text, jira_key: jira, project: projectKey })
      setTitle(''); setText(''); setJira(''); setShowForm(false)
    }, 'Задача создана')
  }

  return (
    <>
      {settingsOpen && meta && (
        <ProjectSettings api={api} run={run} project={meta} home={home} taskCount={todos.length}
          onClose={() => setSettingsOpen(false)} onMoved={onPathChange} onDeleted={onBack} />
      )}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
        <button type="button" className="link" onClick={onBack}>← Все проекты</button>
        <span style={{ fontSize: 20, fontWeight: 600, color: accent }}>{meta?.icon ? `${meta.icon} ` : ''}{name}</span>
        {projectKey !== STANDALONE && <span className="muted">{shortPath(projectKey, home)}</span>}
        {projectKey !== STANDALONE && meta && (
          <button type="button" className="link" style={{ marginLeft: 'auto' }} onClick={() => setSettingsOpen(true)}>Настройки проекта</button>
        )}
      </div>
      <Progress todos={todos} />


      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <Chip label="Все" count={todos.length} on={filter === 'all'} color="#e8e8ea" onClick={() => setFilter('all')} />
        {STATUSES.map((s) => (
          <Chip key={s} label={STATUS_LABEL[s]} count={todos.filter((t) => t.status === s).length}
            on={filter === s} color={STATUS_COLOR[s]} onClick={() => setFilter(s)} />
        ))}
        <span style={{ marginLeft: 'auto' }}>
          <Btn primary onClick={() => setShowForm(!showForm)}>{showForm ? 'Закрыть' : 'Новая задача'}</Btn>
        </span>
      </div>

      {showForm && (
        <form onSubmit={submit} className="panel" style={{ display: 'grid', gap: 12 }}>
          <div>
            <div className="label">Заголовок *</div>
            <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Что нужно сделать" />
          </div>
          <div>
            <div className="label">Короткий текст (описание можно сгенерировать по нему)</div>
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div>
            <div className="label">Jira</div>
            <input value={jira} onChange={(e) => setJira(e.target.value)} placeholder="IDA-1234 (необязательно)" />
          </div>
          <div><Btn primary type="submit" disabled={!title.trim() || busy}>Создать задачу</Btn></div>
        </form>
      )}

      {shown.length === 0 && <EmptyState title={todos.length === 0 ? 'Задач пока нет' : 'Нет задач с таким статусом'} />}
      <div style={{ display: 'grid', gap: 8 }}>
        {shown.map((t) => (
          <TaskRow key={t.id} todo={t} open={open === t.id} onToggle={() => setOpen(open === t.id ? null : t.id)}
            projects={projects} busy={busy} run={run} api={api} navigate={navigate} />
        ))}
      </div>
    </>
  )
}

// ---------------------------------------------------------------- task row

function TaskRow(props: {
  todo: Todo; open: boolean; onToggle: () => void; projects: Project[]; busy: boolean
  run: Run; api: Api; navigate: (to: string) => void
}) {
  const { todo: t, open, onToggle, projects, busy, run, api, navigate } = props
  const notify = useNotify()
  const [reasonOpen, setReasonOpen] = useState(false)
  const [reason, setReason] = useState(t.blocked_reason)
  const [editing, setEditing] = useState(false)
  const [eTitle, setETitle] = useState(t.title)
  const [eDesc, setEDesc] = useState(t.description)
  const [eJira, setEJira] = useState(t.jira_key)
  const [draft, setDraft] = useState(t.draft_description || t.description)
  const [redraft, setRedraft] = useState(false)
  const [note, setNote] = useState('')
  const [when, setWhen] = useState('')
  const [moving, setMoving] = useState(false)

  useEffect(() => { setDraft(t.draft_description || t.description) }, [t.draft_description, t.description])

  const setStatus = (status: Status, extra: { reason?: string } = {}) =>
    run(() => api.post(`${API}/todos/${t.id}/status`, { version: t.version, status, ...extra }), 'Статус обновлён')

  const pickStatus = (s: Status) => {
    if (s === 'blocked') { setReasonOpen(true); return }
    setReasonOpen(false)
    void setStatus(s)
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
    void run(() => api.patch(`${API}/todos/${t.id}`, { version: t.version, project }), 'Задача перенесена')
  }

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!eTitle.trim() || busy) return
    void run(async () => {
      await api.patch(`${API}/todos/${t.id}`, { version: t.version, title: eTitle, description: eDesc, jira_key: eJira })
      setEditing(false)
    }, 'Сохранено')
  }

  const submitNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (!note.trim() || busy) return
    void run(async () => {
      await api.post(`${API}/todos/${t.id}/notes`, { text: note })
      setNote('')
    }, 'Заметка добавлена')
  }

  const approve = () => {
    const text = draft.trim()
    if (!text || busy) return
    void run(() => api.post(`${API}/todos/${t.id}/approve`, { description: text }), 'Описание утверждено')
    setRedraft(false)
  }

  const canLaunch = !!t.description && t.status !== 'running'
  const projectMeta = projects.find((p) => p.path === t.project)
  const projectName = projectMeta?.name ?? (t.project ? t.project : 'Точечные')

  return (
    <div className="row">
      <div className="rowline">
        <button type="button" className="pill" onClick={onToggle}
          style={{ color: STATUS_COLOR[t.status], borderColor: STATUS_COLOR[t.status], background: 'transparent', cursor: 'pointer' }}>
          {STATUS_LABEL[t.status]}
        </button>
        <span className="title" onClick={onToggle} style={{ flexShrink: 0, maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.title}</span>
        <span onClick={onToggle} className="muted"
          style={{ flex: '1 1 0%', width: 0, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', cursor: 'pointer' }}>
          {t.status === 'running' ? 'В работе в сессии' : t.summary ? `Итог: ${t.summary}` : t.description ? t.description.split('\n')[0] : 'Описание не утверждено'}
        </span>
        {t.jira_key && <span className="muted">{t.jira_key}</span>}
        <span className="pill" style={{ color: projectMeta?.color || '#aab0bb', borderColor: projectMeta?.color || '#3a3f4b', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {projectMeta?.icon ? `${projectMeta.icon} ` : ''}{projectName}
        </span>
        {t.launched_session_id && (
          <button type="button" className="sessbtn"
            title="Открыть сессию, в которой работает эта задача"
            onClick={() => navigate(`/chat?sid=${encodeURIComponent(t.launched_session_id)}`)}>Открыть сессию →</button>
        )}
        <button type="button" className="link" onClick={onToggle}>{open ? 'свернуть' : 'подробнее'}</button>
      </div>

      {open && (
        <div className="fold">
          <div className="section">
            <div className="label">Статус</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {STATUSES.map((s) => (
                <Chip key={s} label={STATUS_LABEL[s]} on={t.status === s} color={STATUS_COLOR[s]} disabled={busy}
                  onClick={() => pickStatus(s)} />
              ))}
            </div>
            {reasonOpen && (
              <form onSubmit={submitReason} style={{ display: 'flex', gap: 8 }}>
                <input autoFocus style={{ flex: 1 }} placeholder="Причина блокировки (Enter — сохранить)" value={reason}
                  onChange={(e) => setReason(e.target.value)} />
                <Btn primary type="submit" disabled={!reason.trim() || busy}>Заблокировать</Btn>
                <Btn onClick={() => setReasonOpen(false)}>Отмена</Btn>
              </form>
            )}
            {t.blocked_reason && t.status === 'blocked' && <div className="danger">Причина: {t.blocked_reason}</div>}
          </div>

          <div className="section">
            <div className="label">Проект</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <Chip label="Точечные задачи" on={t.project === STANDALONE} disabled={busy} onClick={() => moveTo(STANDALONE)} />
              {projects.map((p) => (
                <Chip key={p.path} label={p.name} on={t.project === p.path} disabled={busy} onClick={() => moveTo(p.path)} />
              ))}
              {!moving && <button type="button" className="link" onClick={() => setMoving(true)}>перенести…</button>}
            </div>
          </div>

          {t.summary && (
            <div className="section">
              <div className="label">Итог сессии</div>
              <textarea readOnly value={t.summary} rows={3} className="resizable"
                onFocus={(e) => e.currentTarget.select()} />
              <div>
                <Btn onClick={() => { void navigator.clipboard?.writeText(t.summary); notify('Итог скопирован', { type: 'success' }) }}>Копировать итог</Btn>
              </div>
            </div>
          )}

          <div className="section">
            <div className="label">Описание</div>
            {editing ? (
              <form onSubmit={submitEdit} style={{ display: 'grid', gap: 8 }}>
                <input autoFocus value={eTitle} onChange={(e) => setETitle(e.target.value)} placeholder="Название" />
                <textarea rows={5} value={eDesc} onChange={(e) => setEDesc(e.target.value)} />
                <input value={eJira} onChange={(e) => setEJira(e.target.value)} placeholder="Jira" />
                <div style={{ display: 'flex', gap: 8 }}>
                  <Btn primary type="submit" disabled={!eTitle.trim() || busy}>Сохранить</Btn>
                  <Btn onClick={() => setEditing(false)}>Отмена</Btn>
                </div>
              </form>
            ) : (
              <>
                <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{t.description || 'Пока не утверждено'}</div>
                <div><button type="button" className="link" onClick={() => { setETitle(t.title); setEDesc(t.description); setEJira(t.jira_key); setEditing(true) }}>редактировать</button></div>
              </>
            )}
          </div>

          {(!t.description || redraft) ? (
            <div className="section">
              <div className="label">Черновик</div>
              <textarea className="resizable" rows={5} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Напишите описание или сгенерируйте черновик" />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Btn onClick={() => void run(() => api.post(`${API}/todos/${t.id}/generate`, {}), 'Черновик готов')} disabled={busy}>Сгенерировать</Btn>
                <Btn primary onClick={approve} disabled={busy || !draft.trim()}>Утвердить описание</Btn>
                {redraft && <Btn onClick={() => setRedraft(false)}>Отмена</Btn>}
              </div>
            </div>
          ) : (
            <div><button type="button" className="link" onClick={() => { setDraft(t.description); setRedraft(true) }}>Новый черновик (перезаписать описание)</button></div>
          )}

          <div className="section">
            <div className="label">Заметки о ходе работы</div>
            {(t.notes ?? []).length === 0 && <span className="muted">заметок пока нет: сессия пишет их по ходу работы</span>}
            {(t.notes ?? []).map((n) => (
              <div key={n.at} style={{ fontSize: 13 }}>
                <span className="muted">{new Date(n.at * 1000).toLocaleString()} · </span><span style={{ overflowWrap: 'anywhere' }}>{n.text}</span>
              </div>
            ))}
            <form onSubmit={submitNote} style={{ display: 'flex', gap: 8 }}>
              <input style={{ flex: 1 }} placeholder="Добавить заметку (Enter)" value={note} onChange={(e) => setNote(e.target.value)} />
              <Btn type="submit" disabled={!note.trim() || busy}>Добавить</Btn>
            </form>
          </div>

          <div className="section">
            <div className="label">Запуск</div>
            {!t.project && <span className="muted">Без проекта запускается в домашней папке.</span>}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <Btn primary disabled={busy || !canLaunch}
                onClick={() => void run(() => api.post(`${API}/todos/${t.id}/launch`, {}), 'Сессия запущена')}>
                Запустить в новой сессии
              </Btn>
              {!t.description && <span className="muted">сначала утвердите описание</span>}
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="muted">по времени:</span>
              <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} style={{ width: 'auto' }} />
              <Btn disabled={busy || !when}
                onClick={() => void run(() => api.post(`${API}/todos/${t.id}/schedule`, { at: when || null }), 'Расписание сохранено')}>
                Запланировать
              </Btn>
              {t.scheduled_at && (
                <>
                  <span>{new Date(t.scheduled_at * 1000).toLocaleString()}</span>
                  <button type="button" className="link" onClick={() => void run(() => api.post(`${API}/todos/${t.id}/schedule`, { at: null }), 'Расписание снято')}>снять</button>
                </>
              )}
            </div>
          </div>

          <div>
            <button type="button" className="link danger" onClick={() => void run(() => api.del(`${API}/todos/${t.id}`), 'Задача удалена')}>
              Удалить задачу
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
