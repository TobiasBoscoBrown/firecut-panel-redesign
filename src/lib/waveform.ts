// Deterministic pseudo-waveform + silence-detection model.
// A fixed seeded clip so the redesign demo is reproducible and the
// "Sensitivity" slider produces stable, believable results.

export type Bar = {
  /** 0..1 amplitude of this slice */
  amp: number
  /** start position in seconds */
  t: number
}

export type Segment = {
  startIdx: number
  endIdx: number
  /** seconds of removed audio */
  seconds: number
}

const TOTAL_SECONDS = 14 * 60 + 38 // 14:38 source clip
export const BAR_COUNT = 160
const SECONDS_PER_BAR = TOTAL_SECONDS / BAR_COUNT

// Mulberry32 seeded RNG for a stable waveform
function rng(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const bars: Bar[] = (() => {
  const r = rng(99173)
  const out: Bar[] = []
  // Build speech "phrases" separated by gaps, so silence detection looks real.
  let i = 0
  while (i < BAR_COUNT) {
    const speaking = r() > 0.32
    const len = speaking
      ? 4 + Math.floor(r() * 12)
      : 2 + Math.floor(r() * 6)
    for (let k = 0; k < len && i < BAR_COUNT; k++, i++) {
      let amp: number
      if (speaking) {
        // syllable envelope
        const env = Math.sin((k / len) * Math.PI)
        amp = 0.28 + env * 0.55 + (r() - 0.5) * 0.28
      } else {
        amp = 0.02 + r() * 0.08 // near-silence floor
      }
      out.push({ amp: Math.max(0.015, Math.min(1, amp)), t: i * SECONDS_PER_BAR })
    }
  }
  return out
})()

/**
 * Given a sensitivity 0..100, return which bars are "silent" (to be removed)
 * and grouped contiguous segments. Higher sensitivity => more aggressive,
 * cuts a higher amplitude threshold and shorter gaps.
 */
export function detectSilence(sensitivity: number): {
  silentFlags: boolean[]
  segments: Segment[]
  removedSeconds: number
  cutCount: number
  keptSeconds: number
} {
  // threshold rises with sensitivity: 0 => 0.07, 100 => 0.30
  const threshold = 0.07 + (sensitivity / 100) * 0.23
  // minimum run of quiet bars to count as a removable gap (drops with sensitivity)
  const minRun = sensitivity > 70 ? 1 : sensitivity > 40 ? 2 : 3

  const quiet = bars.map((b) => b.amp < threshold)

  // group consecutive quiet bars
  const segments: Segment[] = []
  let runStart = -1
  for (let i = 0; i <= bars.length; i++) {
    const isQuiet = i < bars.length && quiet[i]
    if (isQuiet && runStart === -1) runStart = i
    if (!isQuiet && runStart !== -1) {
      const runLen = i - runStart
      if (runLen >= minRun) {
        segments.push({
          startIdx: runStart,
          endIdx: i - 1,
          seconds: runLen * SECONDS_PER_BAR,
        })
      }
      runStart = -1
    }
  }

  const silentFlags = new Array(bars.length).fill(false)
  let removedSeconds = 0
  for (const s of segments) {
    for (let i = s.startIdx; i <= s.endIdx; i++) silentFlags[i] = true
    removedSeconds += s.seconds
  }

  return {
    silentFlags,
    segments,
    removedSeconds,
    cutCount: segments.length,
    keptSeconds: TOTAL_SECONDS - removedSeconds,
  }
}

export function fmtTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds))
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
}

export const SOURCE_SECONDS = TOTAL_SECONDS
