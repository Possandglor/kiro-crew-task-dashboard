import { CheckCircle2, ChevronRight, Layers, Plus, Sparkles, Terminal, X } from 'lucide-react'
import { useState, type CSSProperties, type MouseEvent } from 'react'
import { StatusIcon, StatusPill } from './StatusBadge'
import { BUSY_STATUSES, fmtCredits, statusMeta, type Step } from './types'

export interface StageBoardProps {
  steps: Step[]
  stages: [number, Step[]][]
  focusId: string
  upIds: Set<string>
  downIds: Set<string>
  editable: boolean
  busy: boolean
  onFocus: (id: string) => void
  onAddStep: () => void
  onStartPlanning: () => void
}

export function StageBoard({
  steps,
  stages,
  focusId,
  upIds,
  downIds,
  editable,
  busy,
  onFocus,
  onAddStep,
  onStartPlanning,
}: StageBoardProps) {
  const [mode, setMode] = useState<'board' | 'list'>('board')

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && focusId) {
      onFocus('')
    }
  }

  return (
    <section className="fl-card">
      <div className="pl-row spread" style={{ marginBottom: 14, gap: 12 }}>
        <div>
          <div className="pl-row" style={{ gap: 8 }}>
            <h2>Конвейер по этапам</h2>
            {steps.length > 0 && (
              <span className="fl-lane-badge">
                {stages.length} {stages.length === 1 ? 'этап' : stages.length < 5 ? 'этапа' : 'этапов'} · {steps.length}{' '}
                {steps.length === 1 ? 'шаг' : steps.length < 5 ? 'шага' : 'шагов'}
              </span>
            )}
          </div>
          <div className="pl-muted" style={{ marginTop: 2 }}>
            Шаги внутри одного этапа независимы и выполняются параллельно. Нажми на карточку, чтобы подсветить связи и открыть отчёт.
          </div>
        </div>

        <div className="pl-row" style={{ gap: 8 }}>
          {editable && (
            <button type="button" className="fl-btn sm subtle" onClick={onAddStep}>
              <Plus size={14} />
              <span>Шаг</span>
            </button>
          )}
          {steps.length > 0 && (
            <div className="fl-seg" role="tablist" aria-label="Режим отображения">
              <button
                type="button"
                className={mode === 'board' ? 'on' : ''}
                onClick={() => setMode('board')}
              >
                <Layers size={13} />
                <span>Граф</span>
              </button>
              <button
                type="button"
                className={mode === 'list' ? 'on' : ''}
                onClick={() => setMode('list')}
              >
                <Terminal size={13} />
                <span>Список</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {steps.length === 0 ? (
        <div className="fl-empty" style={{ padding: '40px 20px' }}>
          <div className="fl-empty-icon">
            <Sparkles size={20} />
          </div>
          <b>Шаги плана ещё не созданы</b>
          <div style={{ maxWidth: 440 }}>
            Запусти планировщик, чтобы ИИ декомпозировал цель на независимые параллельные этапы, или добавь шаги вручную.
          </div>
          {!busy && (
            <div className="pl-row" style={{ marginTop: 6 }}>
              <button type="button" className="fl-btn primary" onClick={onStartPlanning}>
                <Sparkles size={15} />
                <span>Составить план</span>
              </button>
              <button type="button" className="fl-btn subtle" onClick={onAddStep}>
                <Plus size={15} />
                <span>Добавить шаг вручную</span>
              </button>
            </div>
          )}
        </div>
      ) : mode === 'board' ? (
        <>
          <div className="fl-board-scroll" onClick={handleBackdropClick}>
            <div className="fl-board" onClick={handleBackdropClick}>
              {stages.map(([stageNum, stageSteps], idx) => {
                const doneInStage = stageSteps.filter(s => s.status === 'done').length
                const allStageDone = doneInStage === stageSteps.length && stageSteps.length > 0
                return (
                  <div className="fl-stage-wrap" key={stageNum}>
                    {idx > 0 && (
                      <div className="fl-stage-arrow" aria-hidden="true">
                        <ChevronRight size={18} />
                      </div>
                    )}
                    <div className="fl-lane" onClick={handleBackdropClick}>
                      <div className="fl-lane-head">
                        <span className="fl-lane-title">
                          {allStageDone && (
                            <CheckCircle2 size={13} style={{ color: 'var(--fl-ok)' }} />
                          )}
                          <span>Этап {stageNum}</span>
                        </span>
                        <span className="fl-lane-badge">
                          {doneInStage}/{stageSteps.length}
                          {stageSteps.length > 1 ? ' · паралл.' : ''}
                        </span>
                      </div>

                      {stageSteps.map(s => {
                        const isFocus = s.id === focusId
                        const isUp = !!focusId && !isFocus && upIds.has(s.id)
                        const isDown = !!focusId && !isFocus && downIds.has(s.id)
                        const isDim = !!focusId && !isFocus && !isUp && !isDown
                        const isRunning = BUSY_STATUSES.includes(s.status)
                        const meta = statusMeta(s.status)
                        const cls = [
                          'fl-node',
                          isRunning ? 'running' : '',
                          isFocus ? 'sel' : '',
                          isUp ? 'up' : '',
                          isDown ? 'down' : '',
                          isDim ? 'dim' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')

                        return (
                          <div
                            key={s.id}
                            className={cls}
                            style={{ ['--st-c' as string]: meta.color } as CSSProperties}
                            onClick={() => onFocus(isFocus ? '' : s.id)}
                          >
                            <div className="fl-node-top">
                              <span className="fl-node-id">№{s.id}</span>
                              {isUp ? (
                                <span className="fl-rel-tag up">← входной</span>
                              ) : isDown ? (
                                <span className="fl-rel-tag down">→ ждёт его</span>
                              ) : (
                                <span className="row-nowrap" style={{ gap: 5 }}>
                                  <StatusIcon status={s.status} size={12} />
                                  <span>{meta.label}</span>
                                </span>
                              )}
                            </div>

                            <div className="fl-node-title">{s.title}</div>

                            {s.note && (
                              <div
                                className="fl-chip retry"
                                style={{ marginBottom: 7, display: 'inline-block', maxWidth: '100%', whiteSpace: 'normal' }}
                              >
                                ⚠ {s.note}
                              </div>
                            )}

                            <div className="fl-node-foot">
                              {s.depends_on.length === 0 ? (
                                <span className="fl-chip">старт</span>
                              ) : (
                                s.depends_on.map(d => (
                                  <span className="fl-chip" key={d}>
                                    ← №{d}
                                  </span>
                                ))
                              )}
                              {s.attempts > 1 && (
                                <span className="fl-chip retry" title={`Попыток: ${s.attempts}`}>
                                  ↻ ×{s.attempts}
                                </span>
                              )}
                              {s.credits > 0 && (
                                <span className="fl-node-cr">{fmtCredits(s.credits)} кр</span>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="fl-legend">
            <span className="fl-legend-item">
              <i className="fl-swatch up" />
              <span>Входные шаги (от чего зависит выбранный)</span>
            </span>
            <span className="fl-legend-item">
              <i className="fl-swatch down" />
              <span>Следующие шаги (что ждёт выбранный)</span>
            </span>
            {focusId && (
              <button
                type="button"
                className="fl-btn sm ghost"
                style={{ marginLeft: 'auto' }}
                onClick={() => onFocus('')}
              >
                <X size={13} />
                <span>Снять выделение (Esc)</span>
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="fl-list-group">
          {stages.map(([stageNum, stageSteps]) =>
            stageSteps.map(s => {
              const isFocus = s.id === focusId
              return (
                <div
                  key={s.id}
                  className={`fl-list-row${isFocus ? ' sel' : ''}`}
                  onClick={() => onFocus(isFocus ? '' : s.id)}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'flex-start' }}>
                    <span className="fl-node-id">№{s.id}</span>
                    <span className="pl-muted" style={{ fontSize: 11 }}>
                      Этап {stageNum}
                    </span>
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: 'var(--fl-text-strong)', marginBottom: 4 }}>
                      {s.title}
                    </div>
                    {s.description && (
                      <div
                        className="pl-muted"
                        style={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {s.description}
                      </div>
                    )}
                    <div className="pl-row" style={{ gap: 6, marginTop: 7 }}>
                      {s.depends_on.length === 0 ? (
                        <span className="fl-chip">независимый старт</span>
                      ) : (
                        s.depends_on.map(d => (
                          <span className="fl-chip" key={d}>
                            ← №{d}
                          </span>
                        ))
                      )}
                      {s.check && (
                        <span className="fl-chip" title={s.check}>
                          ✓ критерий задан
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                    <StatusPill status={s.status} />
                    <span className="pl-muted tabular" style={{ fontSize: 11.5 }}>
                      {s.attempts > 0 ? `${s.attempts} поп. · ` : ''}
                      {fmtCredits(s.credits)} кр
                    </span>
                  </div>
                </div>
              )
            }),
          )}
        </div>
      )}
    </section>
  )
}
