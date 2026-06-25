import { useState } from 'react'
import { PrimaryButton, SectionLabel, Card, Toggle, Slider } from '../components/Primitives'
import { SparkIcon, SearchIcon, BoltIcon, CheckIcon } from '../lib/icons'

type RunState = 'idle' | 'running' | 'done'

function useRun(onStatus: (s: string) => void, runningMsg: string, doneMsg: string) {
  const [state, setState] = useState<RunState>('idle')
  const run = () => {
    setState('running')
    onStatus(runningMsg)
    setTimeout(() => {
      setState('done')
      onStatus(doneMsg)
    }, 1100)
  }
  const reset = () => {
    setState('idle')
    onStatus('Ready')
  }
  return { state, run, reset }
}

function ProgressInline({ label }: { label: string }) {
  return (
    <Card className="p-3">
      <div className="mb-2 text-[12px] font-medium text-panel-text">{label}</div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#3A3A3A]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-accent" />
      </div>
    </Card>
  )
}

/* ---------------- CAPTIONS ---------------- */
const CAPTION_STYLES = [
  { id: 'pop', name: 'Pop', desc: 'Bold + bounce' },
  { id: 'clean', name: 'Clean', desc: 'Minimal lower-third' },
  { id: 'karaoke', name: 'Karaoke', desc: 'Word highlight' },
]

export function CaptionsTool({ onStatus }: { onStatus: (s: string) => void }) {
  const [style, setStyle] = useState('pop')
  const { state, run, reset } = useRun(
    onStatus,
    'Transcribing audio…',
    'Generated 214 caption events'
  )
  return (
    <div className="space-y-3">
      <p className="text-[11px] leading-snug text-panel-muted">
        Transcribe and style captions in 50+ languages. Pick a look, then generate.
      </p>
      <div>
        <SectionLabel>Style</SectionLabel>
        <div className="grid grid-cols-3 gap-2">
          {CAPTION_STYLES.map((s) => (
            <button
              key={s.id}
              onClick={() => setStyle(s.id)}
              className={`rounded-md border p-2 text-left transition-colors ${
                style === s.id
                  ? 'border-accent/70 bg-accent/10'
                  : 'border-panel-border bg-panel-surface hover:border-[#4a4a4a]'
              }`}
            >
              <div className="text-[11px] font-semibold text-panel-text">{s.name}</div>
              <div className="text-[9px] text-panel-muted">{s.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* tiny live preview */}
      <Card className="flex h-20 items-end justify-center bg-panel-base p-2">
        <div
          className={`rounded px-2 py-1 text-center text-[12px] font-bold ${
            style === 'pop'
              ? 'bg-accent text-white shadow-lg'
              : style === 'karaoke'
              ? 'text-white'
              : 'bg-black/60 text-white'
          }`}
        >
          {style === 'karaoke' ? (
            <span>
              <span className="text-accent">this</span> is how it looks
            </span>
          ) : (
            'this is how it looks'
          )}
        </div>
      </Card>

      {state === 'idle' && (
        <PrimaryButton onClick={run} sublabel="auto-detect lang">
          <SparkIcon width={14} height={14} /> Generate captions
        </PrimaryButton>
      )}
      {state === 'running' && <ProgressInline label="Transcribing audio…" />}
      {state === 'done' && (
        <Card className="flex items-center justify-between p-3 fc-fade-up">
          <div className="flex items-center gap-2 text-[12px] text-panel-text">
            <CheckIcon width={15} height={15} className="text-green-400" />
            214 captions added · {style} style
          </div>
          <button onClick={reset} className="text-[11px] text-panel-muted hover:text-panel-text">
            Undo
          </button>
        </Card>
      )}
    </div>
  )
}

/* ---------------- ZOOMS ---------------- */
export function ZoomsTool({ onStatus }: { onStatus: (s: string) => void }) {
  const [autoZoom, setAutoZoom] = useState(true)
  const [intensity, setIntensity] = useState(45)
  const { state, run, reset } = useRun(onStatus, 'Finding emphasis moments…', 'Added 12 zoom cuts')
  return (
    <div className="space-y-3">
      <p className="text-[11px] leading-snug text-panel-muted">
        Auto-punch zooms at your most emphatic moments to keep attention.
      </p>
      <Card className="px-3 py-1">
        <Toggle checked={autoZoom} onChange={setAutoZoom} label="Auto-zoom on emphasis" />
      </Card>
      <Card className="p-3">
        <div className="mb-1 flex justify-between text-[11px] text-panel-text">
          <span>Intensity</span>
          <span className="tabular-nums text-panel-muted">{intensity}%</span>
        </div>
        <Slider value={intensity} min={0} max={100} onChange={setIntensity} />
      </Card>
      {state === 'idle' && (
        <PrimaryButton onClick={run} disabled={!autoZoom} sublabel="best moments">
          <BoltIcon width={14} height={14} /> Add zoom cuts
        </PrimaryButton>
      )}
      {state === 'running' && <ProgressInline label="Finding emphasis moments…" />}
      {state === 'done' && (
        <Card className="flex items-center justify-between p-3 fc-fade-up">
          <div className="flex items-center gap-2 text-[12px] text-panel-text">
            <CheckIcon width={15} height={15} className="text-green-400" /> 12 zoom cuts placed
          </div>
          <button onClick={reset} className="text-[11px] text-panel-muted hover:text-panel-text">
            Undo
          </button>
        </Card>
      )}
    </div>
  )
}

/* ---------------- CHAPTERS ---------------- */
const SAMPLE_CHAPTERS = [
  { t: '0:00', title: 'Cold open' },
  { t: '1:24', title: 'The core problem' },
  { t: '4:48', title: 'Live demo' },
  { t: '9:02', title: 'Pricing & objections' },
  { t: '12:30', title: 'Wrap-up + CTA' },
]
export function ChaptersTool({ onStatus }: { onStatus: (s: string) => void }) {
  const { state, run, reset } = useRun(onStatus, 'Detecting topic shifts…', 'Detected 5 chapters')
  return (
    <div className="space-y-3">
      <p className="text-[11px] leading-snug text-panel-muted">
        Detect topic shifts and generate titled, timestamped chapters.
      </p>
      {state === 'idle' && (
        <PrimaryButton onClick={run} sublabel="auto-titled">
          <SparkIcon width={14} height={14} /> Detect chapters
        </PrimaryButton>
      )}
      {state === 'running' && <ProgressInline label="Detecting topic shifts…" />}
      {state === 'done' && (
        <>
          <Card className="divide-y divide-panel-border fc-fade-up">
            {SAMPLE_CHAPTERS.map((c) => (
              <div key={c.t} className="flex items-center gap-3 px-3 py-2">
                <span className="w-10 shrink-0 tabular-nums text-[11px] font-medium text-accent">
                  {c.t}
                </span>
                <span className="text-[12px] text-panel-text">{c.title}</span>
              </div>
            ))}
          </Card>
          <button
            onClick={reset}
            className="w-full rounded-md border border-panel-border bg-panel-surface py-2 text-[12px] font-medium text-panel-muted hover:text-panel-text"
          >
            Discard chapters
          </button>
        </>
      )}
    </div>
  )
}

/* ---------------- B-ROLL ---------------- */
export function BrollTool({ onStatus }: { onStatus: (s: string) => void }) {
  const [kw, setKw] = useState('city skyline at night')
  const { state, run, reset } = useRun(onStatus, 'Searching Storyblocks…', 'Found 24 B-roll clips')
  return (
    <div className="space-y-3">
      <p className="text-[11px] leading-snug text-panel-muted">
        Drop in relevant stock B-roll from Storyblocks by keyword.
      </p>
      <div>
        <SectionLabel>Keyword</SectionLabel>
        <input
          value={kw}
          onChange={(e) => setKw(e.target.value)}
          className="w-full rounded-md border border-panel-border bg-panel-base px-2.5 py-2 text-[12px] text-panel-text outline-none placeholder:text-panel-muted focus:border-accent/60"
          placeholder="e.g. coffee pour, server room…"
        />
      </div>
      {state === 'idle' && (
        <PrimaryButton onClick={run} disabled={!kw.trim()} sublabel="Storyblocks">
          <SearchIcon width={14} height={14} /> Find B-roll
        </PrimaryButton>
      )}
      {state === 'running' && <ProgressInline label="Searching Storyblocks…" />}
      {state === 'done' && (
        <>
          <div className="grid grid-cols-3 gap-2 fc-fade-up">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="relative aspect-video overflow-hidden rounded-md border border-panel-border bg-gradient-to-br from-[#2a2740] to-[#1a1830]"
              >
                <div className="absolute inset-0 flex items-center justify-center text-[8px] text-panel-muted">
                  clip {i + 1}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={reset}
            className="w-full rounded-md border border-panel-border bg-panel-surface py-2 text-[12px] font-medium text-panel-muted hover:text-panel-text"
          >
            New search
          </button>
        </>
      )}
    </div>
  )
}

/* ---------------- SHORTS ---------------- */
const SHORT_MOMENTS = [
  { score: 94, label: 'Hook: "Nobody tells you this…"', dur: '0:38' },
  { score: 88, label: 'Punchy stat reveal', dur: '0:27' },
  { score: 81, label: 'Emotional turn', dur: '0:45' },
]
export function ShortsTool({ onStatus }: { onStatus: (s: string) => void }) {
  const { state, run, reset } = useRun(onStatus, 'Scoring viral moments…', 'Found 3 viral moments')
  return (
    <div className="space-y-3">
      <p className="text-[11px] leading-snug text-panel-muted">
        Surface the highest-potential vertical clips, ranked by virality score.
      </p>
      {state === 'idle' && (
        <PrimaryButton onClick={run} sublabel="ranked">
          <BoltIcon width={14} height={14} /> Find viral moments
        </PrimaryButton>
      )}
      {state === 'running' && <ProgressInline label="Scoring viral moments…" />}
      {state === 'done' && (
        <>
          <div className="space-y-2 fc-fade-up">
            {SHORT_MOMENTS.map((m) => (
              <Card key={m.label} className="flex items-center gap-3 p-2.5">
                <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-md bg-accent/15">
                  <span className="text-[12px] font-bold text-accent">{m.score}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-medium text-panel-text">{m.label}</div>
                  <div className="text-[10px] text-panel-muted">{m.dur} · 9:16 ready</div>
                </div>
              </Card>
            ))}
          </div>
          <button
            onClick={reset}
            className="w-full rounded-md border border-panel-border bg-panel-surface py-2 text-[12px] font-medium text-panel-muted hover:text-panel-text"
          >
            Rescan
          </button>
        </>
      )}
    </div>
  )
}
