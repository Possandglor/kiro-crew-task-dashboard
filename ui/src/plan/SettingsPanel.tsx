import { usePlanT } from './strings'
import type { AppApi } from '@kirocrew/app-sdk'
import { Modal } from '@kirocrew/app-sdk/ui'
import { Btn } from './sdk'
import { PLAN_API } from './api'
import { RotateCcw, Sliders } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { PromptName, Settings, SettingsPayload } from './types'

export type SettingsSectionId = 'execution' | PromptName

const PROMPT_META: Record<
  PromptName,
  { title: string; subtitle: string; vars: string[] }
> = {
  planner: {
    title: 'Planner prompt',
    subtitle: 'Builds the step DAG as JSON. The JSON response schema must not be changed.',
    vars: ['{request}', '{project}', '{sources}'],
  },
  step: {
    title: 'Step executor prompt',
    subtitle: 'Runs in a separate Kiro session for each ready step.',
    vars: [
      '{goal}',
      '{project}',
      '{step_id}',
      '{step_title}',
      '{step_description}',
      '{step_check}',
      '{dependencies}',
      '{retry_note}',
    ],
  },
  analysis: {
    title: 'Final analysis prompt in chat',
    subtitle: 'First message when the interactive review of results opens.',
    vars: ['{title}', '{goal}', '{results_dir}', '{checks}'],
  },
}

export interface SettingsPanelProps {
  api: AppApi
  cfg: SettingsPayload
  activeSection: SettingsSectionId | 'all'
  setCfg: (c: SettingsPayload) => void
  notify: (msg: string, opts?: { type?: 'success' | 'error' | 'info' }) => void
}

export function SettingsPanel({
  api,
  cfg,
  activeSection,
  setCfg,
  notify,
}: SettingsPanelProps) {
  const t = usePlanT()
  const [s, setS] = useState<Settings>(cfg.settings)
  const [texts, setTexts] = useState<Record<PromptName, string>>({
    planner: cfg.prompts.planner.text,
    step: cfg.prompts.step.text,
    analysis: cfg.prompts.analysis.text,
  })
  const [resetTarget, setResetTarget] = useState<PromptName | null>(null)

  useEffect(() => {
    setS(cfg.settings)
    setTexts({
      planner: cfg.prompts.planner.text,
      step: cfg.prompts.step.text,
      analysis: cfg.prompts.analysis.text,
    })
  }, [cfg])

  const saveSettings = async () => {
    try {
      const next = await api.put<SettingsPayload>(`${PLAN_API}/settings`, s)
      setCfg(next)
      notify(t('Run settings saved'), { type: 'success' })
    } catch (e) {
      notify(String(e), { type: 'error' })
    }
  }

  const savePrompt = async (name: PromptName, reset = false) => {
    try {
      const next = await api.put<SettingsPayload>(
        `${PLAN_API}/prompts/${name}`,
        reset ? { reset: true } : { text: texts[name] },
      )
      setCfg(next)
      notify(reset ? t('Default prompt restored') : t('Prompt saved'), { type: 'success' })
    } catch (e) {
      notify(String(e), { type: 'error' })
    }
  }

  const copyVar = (token: string) => {
    navigator.clipboard?.writeText(token)
    notify(t('Variable {token} copied', { token }), { type: 'info' })
  }

  const showExecution = activeSection === 'all' || activeSection === 'execution'
  const visiblePrompts = (['planner', 'step', 'analysis'] as const).filter(
    name => activeSection === 'all' || activeSection === name,
  )

  return (
    <div className="stack">
      {showExecution && (
        <section className="fl-card fl-narrow">
          <div className="pl-row" style={{ gap: 8, marginBottom: 4 }}>
            <Sliders size={16} style={{ color: 'var(--fl-accent)' }} />
            <h2>{t('Pipeline run settings')}</h2>
          </div>
          <div className="pl-muted">
            {t('Applied to all new runs and next steps without restarting Kiro Crew.')}
          </div>

          <div className="fl-grid2" style={{ marginTop: 12 }}>
            <div>
              <label className="fl-label" style={{ marginTop: 0 }}>
                {t('Parallel steps (1–8)')}
              </label>
              <input
                type="number"
                min={1}
                max={8}
                value={s.max_parallel}
                onChange={e => setS({ ...s, max_parallel: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="fl-label" style={{ marginTop: 0 }}>
                {t('Retries of a failed step (0–3)')}
              </label>
              <input
                type="number"
                min={0}
                max={3}
                value={s.retries}
                onChange={e => setS({ ...s, retries: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="fl-label" style={{ marginTop: 0 }}>
                {t('Step reply timeout, sec (60–7200)')}
              </label>
              <input
                type="number"
                min={60}
                max={7200}
                value={s.step_timeout_s}
                onChange={e => setS({ ...s, step_timeout_s: Number(e.target.value) })}
              />
            </div>
            <div>
              <label className="fl-label" style={{ marginTop: 0 }}>
                {t('Obsidian vault path')}
              </label>
              <input
                value={s.obsidian_path}
                onChange={e => setS({ ...s, obsidian_path: e.target.value })}
              />
            </div>
          </div>

          <label
            className="fl-box pl-row"
            style={{ marginTop: 16, cursor: 'pointer', gap: 10, padding: '10px 13px' }}
          >
            <input
              type="checkbox"
              checked={s.temporary_sessions}
              onChange={e => setS({ ...s, temporary_sessions: e.target.checked })}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontWeight: 560, color: 'var(--fl-text-strong)', fontSize: 13 }}>
                {t('Temporary sessions (auto-clean the chat sidebar)')}
              </div>
              <div className="pl-muted" style={{ fontSize: 12 }}>
                {t('Delete the planner and step technical sessions right after the report is saved. The credit log is kept in full.')}
              </div>
            </div>
          </label>

          <label className="fl-box pl-row" style={{ marginTop: 10, cursor: 'pointer', gap: 10, padding: '10px 13px' }}>
            <input
              type="checkbox"
              checked={s.planner_trust}
              onChange={e => setS({ ...s, planner_trust: e.target.checked })}
            />
            <div style={{ fontWeight: 560, color: 'var(--fl-text-strong)', fontSize: 13 }}>
              {t('The planner runs with trust')}
            </div>
          </label>

          <div className="pl-row" style={{ marginTop: 16 }}>
            <button type="button" className="fl-btn primary" onClick={saveSettings}>
              {t('Save settings')}
            </button>
          </div>
        </section>
      )}

      {visiblePrompts.map(name => {
        const meta = PROMPT_META[name]
        const isDefault = cfg.prompts[name].default
        const isDirty = texts[name] !== cfg.prompts[name].text
        return (
          <section className="fl-card" key={name}>
            <div className="pl-row spread" style={{ gap: 10 }}>
              <div>
                <h2>{t(meta.title)}</h2>
                <div className="pl-muted" style={{ marginTop: 2 }}>
                  {t(meta.subtitle)}
                </div>
              </div>
              <span
                className="fl-pill"
                style={{
                  ['--st-c' as string]: isDefault ? 'var(--fl-slate)' : 'var(--fl-accent)',
                }}
              >
                {isDefault ? t('default') : t('custom')}
              </span>
            </div>

            <div className="pl-row" style={{ gap: 6, margin: '12px 0 10px' }}>
              <span className="pl-muted" style={{ fontSize: 12 }}>
                {t('Placeholders (click to copy):')}
              </span>
              {meta.vars.map(v => (
                <button
                  key={v}
                  type="button"
                  className="fl-var-chip"
                  onClick={() => copyVar(v)}
                >
                  {v}
                </button>
              ))}
            </div>

            <textarea
              className="mono"
              rows={14}
              value={texts[name]}
              onChange={e => setTexts({ ...texts, [name]: e.target.value })}
            />

            <div className="pl-row spread" style={{ marginTop: 12 }}>
              <div className="pl-row">
                <button
                  type="button"
                  className="fl-btn primary"
                  disabled={!texts[name].trim() || !isDirty}
                  onClick={() => savePrompt(name)}
                >
                  {t('Save prompt')}
                </button>
                {isDirty && (
                  <button
                    type="button"
                    className="fl-btn ghost"
                    onClick={() => setTexts({ ...texts, [name]: cfg.prompts[name].text })}
                  >
                    {t('Discard changes')}
                  </button>
                )}
              </div>

              <button
                type="button"
                className="fl-btn subtle"
                disabled={isDefault}
                onClick={() => setResetTarget(name)}
              >
                <RotateCcw size={13} />
                <span>{t('Reset to default')}</span>
              </button>
            </div>
          </section>
        )
      })}

      <Modal
        open={resetTarget !== null}
        onClose={() => setResetTarget(null)}
        title={t('Restore the default prompt?')}
        maxWidth={440}
        footer={
          <>
            <Btn onClick={() => setResetTarget(null)}>{t('Cancel')}</Btn>
            <Btn
              danger
              onClick={async () => {
                const target = resetTarget
                setResetTarget(null)
                if (target) await savePrompt(target, true)
              }}
            >
              {t('Reset prompt')}
            </Btn>
          </>
        }
      >
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
          {t('The custom prompt file will be deleted, and Flowline will return to the built-in default template.')}
        </p>
      </Modal>
    </div>
  )
}
