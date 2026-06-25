import { useState } from 'react'

const CHANGES = [
  {
    n: 1,
    title: 'Result-first, not config-first',
    why: 'Runs instantly with smart defaults and shows proposed cuts before asking for any settings — kills the tune-blind → run → undo loop.',
  },
  {
    n: 2,
    title: 'One live Sensitivity slider',
    why: 'Re-previews more/fewer cuts in place as you drag. No blind threshold tuning; the editor sees the trade-off immediately.',
  },
  {
    n: 3,
    title: 'One primary action per tool',
    why: 'Each surface has a single obvious button. Reduced choice overload from a wall of simultaneous controls.',
  },
  {
    n: 4,
    title: 'Progressive disclosure',
    why: 'Padding, min-gap and other advanced knobs are collapsed by default — present for power users, invisible for the 90% case.',
  },
  {
    n: 5,
    title: 'Consistent state model',
    why: 'Every tool shares the same run → progress → result → undo pattern, so learning one tool teaches all of them.',
  },
]

export function ChangeRail() {
  const [open, setOpen] = useState(true)
  return (
    <div className="w-full lg:w-[320px] lg:shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="mb-3 flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-left transition-colors hover:bg-white/[0.06]"
      >
        <span className="text-[12px] font-semibold text-white/90">
          What changed &amp; why
        </span>
        <span className="text-[11px] text-white/50">{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && (
        <div className="space-y-2.5">
          {CHANGES.map((c) => (
            <div
              key={c.n}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-[11px] font-bold text-accent">
                  {c.n}
                </span>
                <h3 className="text-[12px] font-semibold text-white/90">{c.title}</h3>
              </div>
              <p className="text-[11px] leading-relaxed text-white/55">{c.why}</p>
            </div>
          ))}
          <div className="rounded-lg border border-accent/20 bg-accent/[0.06] p-3">
            <p className="text-[11px] leading-relaxed text-white/65">
              <span className="font-semibold text-accent">The thesis:</span> fewer
              decisions, clearer states, and a tight feedback loop where the editor
              reacts to a real result instead of guessing at numbers up front.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
