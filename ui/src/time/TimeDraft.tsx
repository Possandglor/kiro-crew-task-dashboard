import { useAppApi, useNotify } from '@kirocrew/app-sdk'
import { useEffect, useState } from 'react'
import { useT, type T } from '../i18n'

const API = '/api/apps/task-dashboard/timesheet'
const NORM = 480 // minutes per workday
const DAY_MS = 864e5

export interface TimeRow { date: string; key: string; title: string; minutes: number; activity: string; desc: string; approximate: boolean }
interface TimeDay { date: string; logged: number; minutes: number; total: number; over_limit: boolean }
interface TimeWarning { code: string; date?: string; key?: string; title?: string; total?: number; error?: string }
interface TimeDraftData {
  week: string; monday: string; rows: TimeRow[]; days: TimeDay[]; week_logged: number
  warnings: TimeWarning[]; in_progress: { id: string; title: string; key: string; status: string }[]
}
interface WriteAnswer { ok: boolean; code?: string; error?: string; written: TimeRow[]; failed?: TimeRow; rows?: TimeRow[]; note?: string }

/** "YYYY-Www" of the ISO week whose Monday (a UTC date) is given. */
export function isoWeekId(monday: Date): string {
  const year = new Date(monday.getTime() + 3 * DAY_MS).getUTCFullYear()
  const jan4 = new Date(Date.UTC(year, 0, 4))
  const jan4Monday = jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * DAY_MS
  const week = Math.round((monday.getTime() - jan4Monday) / (7 * DAY_MS)) + 1
  return `${year}-W${String(week).padStart(2, '0')}`
}

const hm = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

function warningText(t: T, w: TimeWarning): string {
  switch (w.code) {
    case 'approximate': return t('Done date is approximate (no saved done date, the last update is used): {title}', { title: w.title ?? '' })
    case 'no_key': return t('No Jira key, this row cannot be written: {title} ({date})', { title: w.title ?? '', date: w.date ?? '' })
    case 'over_limit': return t('{date}: more than 8 h planned ({total})', { date: w.date ?? '', total: hm(w.total ?? 0) })
    case 'jt_read_failed': return t('Could not read the logged time from Tempo, so duplicates are not checked: {error}', { error: w.error ?? '' })
    default: return w.code
  }
}

export function TimeDraft() {
  const t = useT()
  const api = useAppApi()
  const notify = useNotify()
  const [draft, setDraft] = useState<TimeDraftData | null>(null)
  const [rows, setRows] = useState<TimeRow[]>([])
  const [activities, setActivities] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [answer, setAnswer] = useState<WriteAnswer | null>(null)

  const load = (week: string) => {
    setBusy(true)
    api.get<TimeDraftData>(`${API}/week-draft${week ? `?week=${week}` : ''}`)
      .then((d) => { setDraft(d); setRows(d.rows); setError(null); setAnswer(null) })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
      .finally(() => setBusy(false))
  }
  useEffect(() => {
    load('')
    api.get<{ activities: string[] }>(`${API}/activities`)
      .then((r) => setActivities(r.activities))
      .catch(() => setActivities([]))
  }, [])

  if (!draft) return error ? <div className="danger">{t('Could not load data: {error}', { error })}</div> : <div className="muted">{t('Loading…')}</div>

  const shift = (n: number) => {
    const monday = new Date(`${draft.monday}T00:00:00Z`)
    monday.setUTCDate(monday.getUTCDate() + 7 * n)
    load(isoWeekId(monday))
  }
  const dayTotal = (date: string) =>
    (draft.days.find((d) => d.date === date)?.logged ?? 0) + rows.filter((r) => r.date === date).reduce((s, r) => s + r.minutes, 0)
  const sum = rows.reduce((s, r) => s + r.minutes, 0)
  const missingKey = rows.some((r) => !r.key)
  const edit = (i: number, patch: Partial<TimeRow>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)))

  const write = () => {
    if (!window.confirm(t('Write {rows} rows ({hours} h) to Tempo? One approval for the whole week.', { rows: rows.length, hours: (sum / 60).toFixed(1) }))) return
    setBusy(true)
    api.post<WriteAnswer>(`${API}/week-draft/write`, { week: draft.week, rows, approved: true })
      .then((a) => {
        setAnswer(a)
        if (a.ok) { notify(t('Written: {count} rows.', { count: a.written.length }), { type: 'success' }); load(draft.week) }
        else notify(t('Not finished: {error}', { error: a.error ?? a.code ?? '' }), { type: 'error' })
      })
      .catch((e) => notify(e instanceof Error ? e.message : String(e), { type: 'error' }))
      .finally(() => setBusy(false))
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="chip" disabled={busy} onClick={() => shift(-1)}>‹ {t('Previous week')}</button>
        <strong>{draft.week}</strong>
        <button type="button" className="chip" disabled={busy} onClick={() => shift(1)}>{t('Next week')} ›</button>
        <span className="muted">{t('Draft: {time}', { time: hm(sum) })} · {t('Already in Tempo: {time}', { time: hm(draft.week_logged) })}</span>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {draft.days.map((d) => {
          const total = dayTotal(d.date)
          const over = total > NORM
          return (
            <span key={d.date} className="pill" style={over ? { color: '#ec6f6f', borderColor: '#ec6f6f' } : undefined}>
              {d.date.slice(5)} {hm(total)}
            </span>
          )
        })}
      </div>
      {draft.warnings.length > 0 && (
        <div className="muted" style={{ display: 'grid', gap: 4 }}>
          {draft.warnings.map((w, i) => <span key={i}>• {warningText(t, w)}</span>)}
        </div>
      )}
      {draft.in_progress.length > 0 && (
        <div className="muted">{t('In progress this week, not added to the draft:')} {draft.in_progress.map((x) => x.title).join('; ')}</div>
      )}
      {rows.length === 0 ? <div className="muted">{t('Nothing to write for this week.')}</div> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left' }}>
              <th>{t('Date')}</th><th>{t('Key')}</th><th>{t('Task')}</th><th>{t('Minutes')}</th>
              <th>{t('Activity')}</th><th>{t('Description')}</th><th>{t('Day')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const first = i === 0 || rows[i - 1].date !== r.date
              const over = dayTotal(r.date) > NORM
              return (
                <tr key={`${r.date}-${i}`}>
                  <td>{r.date.slice(5)}</td>
                  <td>{r.key || <span className="danger">{t('no key')}</span>}</td>
                  <td>{r.title}{r.approximate && <span className="muted"> ({t('approx.')})</span>}</td>
                  <td>
                    <input type="number" min={0} max={NORM} step={5} style={{ width: 80 }} value={r.minutes}
                      onChange={(e) => edit(i, { minutes: Math.min(NORM, Math.max(0, Math.round(Number(e.target.value) || 0))) })} />
                  </td>
                  <td>
                    {activities.length > 0 ? (
                      <select value={r.activity} onChange={(e) => edit(i, { activity: e.target.value })}>
                        {(activities.includes(r.activity) ? activities : [r.activity, ...activities]).map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    ) : <input value={r.activity} onChange={(e) => edit(i, { activity: e.target.value })} />}
                  </td>
                  <td><input value={r.desc} style={{ width: '100%' }} onChange={(e) => edit(i, { desc: e.target.value })} /></td>
                  <td style={{ fontWeight: first ? 600 : undefined, color: first && over ? '#ec6f6f' : undefined }}>{first ? hm(dayTotal(r.date)) : ''}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="chip on" disabled={busy || rows.length === 0 || missingKey} onClick={write}>{t('Write week')}</button>
        {missingKey && <span className="danger">{t('Rows without a Jira key cannot be written.')}</span>}
      </div>
      {answer && (
        <div style={{ display: 'grid', gap: 4 }}>
          {answer.ok
            ? <span>{t('Written: {count} rows.', { count: answer.written.length })}</span>
            : <span className="danger">{t('Not finished: {error}', { error: answer.error ?? answer.code ?? '' })}</span>}
          {!answer.ok && <span className="muted">{t('Written before the stop: {count}', { count: answer.written.length })}</span>}
          {answer.failed && <span className="muted">{t('Failed row: {key} {date}', { key: answer.failed.key, date: answer.failed.date })}</span>}
          {answer.note && <span className="muted">{t('Note: {path}', { path: answer.note })}</span>}
        </div>
      )}
    </div>
  )
}
