import { useEffect, useMemo, useRef, useState } from 'react'
import { Waveform } from '../components/Waveform'
import { PrimaryButton, SectionLabel, Card, Slider } from '../components/Primitives'
import { detectSilence, fmtTime, SOURCE_SECONDS } from '../lib/waveform'
import { UndoIcon, CheckIcon, BoltIcon, ChevronIcon } from '../lib/icons'

type Phase = 'idle' | 'analyzing' | 'cutting' | 'result' | 'applied'

export function SilenceTool({
  onStatus,
}: {
  onStatus: (s: string) => void
}) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [sensitivity, setSensitivity] = useState(58)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [padding, setPadding] = useState(60)
  const [minGap, setMinGap] = useState(40)
  const [playhead, setPlayhead] = useState<number | undefined>(undefined)
  const rafRef = useRef<number | null>(null)

  // Live recompute as the slider drags — the centerpiece interaction.
  const result = useMemo(() => detectSilence(sensitivity), [sensitivity])


  const runAnalysis = () => {
    setPhase('analyzing')
    setProgress(0)
    onStatus('Analyzing audio…')
    const start = performance.now()
    const tick = () => {
      const elapsed = performance.now() - start
      const p = Math.min(1, elapsed / 1400)
      setProgress(p)
      if (p < 0.5) {
        onStatus('Analyzing audio…')
      } else {
        setPhase('cutting')
        onStatus('Detecting & cutting silences…')
      }
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setPhase('result')
        onStatus(`Proposed ${result.cutCount} cuts — adjust sensitivity to refine`)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // playhead sweep on result for life
  useEffect(() => {
    if (phase !== 'result' && phase !== 'applied') {
      setPlayhead(undefined)
      return
    }
    let frame: number
    const start = performance.now()
    const loop = () => {
      const t = ((performance.now() - start) / 5200) % 1
      setPlayhead(t)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [phase])

  const reset = () => {
    setPhase('idle')
    setProgress(0)
    onStatus('Ready')
  }

  return (
    <div className="space-y-3">
      {/* Intro line */}
      <p className="text-[11px] leading-snug text-panel-muted">
        Remove dead air from your timeline in one pass. Runs instantly with smart
        defaults — refine the result live below.
      </p>

      {/* PRIMARY ACTION / PROGRESS */}
      {phase === 'idle' && (
        <PrimaryButton onClick={runAnalysis} sublabel="smart defaults on">
          <BoltIcon width={14} height={14} />
          Analyze &amp; cut silences
        </PrimaryButton>
      )}

      {(phase === 'analyzing' || phase === 'cutting') && (
        <Card className="p-3">
          <div className="mb-2 flex items-center justify-between text-[12px]">
            <span className="font-medium text-panel-text">
              {phase === 'analyzing' ? 'Analyzing audio…' : 'Cutting silences…'}
            </span>
            <span className="tabular-nums text-panel-muted">{Math.round(progress * 100)}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#3A3A3A]">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-100 ease-linear"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-2 text-[10px] text-panel-muted">
            {phase === 'analyzing'
              ? 'Scanning 14:38 of audio for speech boundaries'
              : 'Grouping low-energy regions into removable gaps'}
          </div>
        </Card>
      )}

      {(phase === 'result' || phase === 'applied') && (
        <Card className="overflow-hidden fc-fade-up">
          <div className="flex items-center justify-between border-b border-panel-border bg-gradient-to-r from-accent/15 to-transparent px-3 py-2.5">
            <div>
              <div className="text-[13px] font-semibold text-panel-text">
                Removed {fmtTime(result.removedSeconds)} across {result.cutCount} cuts
              </div>
              <div className="text-[10px] text-panel-muted">
                {fmtTime(result.keptSeconds)} of {fmtTime(SOURCE_SECONDS)} kept ·{' '}
                {Math.round((result.removedSeconds / SOURCE_SECONDS) * 100)}% tighter
              </div>
            </div>
            {phase === 'applied' ? (
              <span className="flex items-center gap-1 rounded-full bg-green-500/15 px-2 py-1 text-[10px] font-semibold text-green-400">
                <CheckIcon width={12} height={12} /> Applied
              </span>
            ) : (
              <span className="rounded-full bg-accent/20 px-2 py-1 text-[10px] font-semibold text-accent">
                Preview
              </span>
            )}
          </div>
          <div className="px-3 py-3">
            <Waveform silentFlags={result.silentFlags} playhead={playhead} />
            <div className="mt-1.5 flex items-center justify-between text-[9px] text-panel-muted">
              <span>0:00</span>
              <span className="flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-sm bg-[#9b8bd6]" /> kept
                <span className="ml-2 inline-block h-2 w-2 rounded-sm bg-[#4a4663]" /> removed
              </span>
              <span>{fmtTime(SOURCE_SECONDS)}</span>
            </div>
          </div>
        </Card>
      )}

      {/* LIVE SENSITIVITY — the core idea */}
      {(phase === 'result' || phase === 'applied') && (
        <Card className="p-3">
          <div className="mb-1 flex items-center justify-between">
            <SectionLabel>Sensitivity</SectionLabel>
            <span className="tabular-nums text-[11px] font-semibold text-accent">
              {sensitivity}
            </span>
          </div>
          <Slider value={sensitivity} min={0} max={100} onChange={setSensitivity} />
          <div className="mt-1 flex justify-between text-[9px] text-panel-muted">
            <span>Keep more</span>
            <span>Cut more</span>
          </div>
          <p className="mt-2 text-[10px] leading-snug text-panel-muted">
            Drag to re-preview cuts instantly on the timeline above — no re-running,
            no guesswork.
          </p>
        </Card>
      )}

      {/* RESULT ACTIONS */}
      {phase === 'result' && (
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={reset}
            className="flex items-center justify-center gap-1.5 rounded-md border border-panel-border bg-panel-surface py-2 text-[12px] font-medium text-panel-muted transition-colors hover:text-panel-text"
          >
            <UndoIcon width={14} height={14} /> Discard
          </button>
          <button
            onClick={() => {
              setPhase('applied')
              onStatus(`Applied ${result.cutCount} cuts · ${fmtTime(result.removedSeconds)} removed`)
            }}
            className="flex items-center justify-center gap-1.5 rounded-md bg-accent py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#8d6dff]"
          >
            <CheckIcon width={14} height={14} /> Apply cuts
          </button>
        </div>
      )}

      {phase === 'applied' && (
        <button
          onClick={reset}
          className="flex w-full items-center justify-center gap-1.5 rounded-md border border-panel-border bg-panel-surface py-2 text-[12px] font-medium text-panel-muted transition-colors hover:text-panel-text"
        >
          <UndoIcon width={14} height={14} /> Undo &amp; start over
        </button>
      )}

      {/* PROGRESSIVE DISCLOSURE: advanced */}
      {(phase === 'result' || phase === 'applied' || phase === 'idle') && (
        <div className="border-t border-panel-border pt-2">
          <button
            onClick={() => setAdvancedOpen((v) => !v)}
            className="flex w-full items-center justify-between py-1 text-[11px] font-medium text-panel-muted transition-colors hover:text-panel-text"
          >
            <span>Advanced settings</span>
            <ChevronIcon
              width={14}
              height={14}
              style={{
                transform: advancedOpen ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s',
              }}
            />
          </button>
          {advancedOpen && (
            <div className="mt-2 space-y-3 fc-fade-up">
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-panel-text">
                  <span>Padding</span>
                  <span className="tabular-nums text-panel-muted">{padding} ms</span>
                </div>
                <Slider value={padding} min={0} max={250} step={10} onChange={setPadding} />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-panel-text">
                  <span>Min. gap to cut</span>
                  <span className="tabular-nums text-panel-muted">{minGap / 100}s</span>
                </div>
                <Slider value={minGap} min={10} max={200} step={10} onChange={setMinGap} />
              </div>
              <p className="text-[10px] leading-snug text-panel-muted">
                Hidden by default. Most editors never need these — the live
                sensitivity slider covers the common case.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
