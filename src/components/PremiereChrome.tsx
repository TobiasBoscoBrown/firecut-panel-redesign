import type { ReactNode } from 'react'

// Faux Premiere Pro editor window: menu bar, program monitor, timeline.
export function PremiereChrome({ panel }: { panel: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-black/60 bg-editor-chrome shadow-2xl">
      {/* menu bar */}
      <div className="flex shrink-0 items-center gap-3 border-b border-black/50 bg-[#1c1c1c] px-3 py-1.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="hidden items-center gap-3 text-[11px] text-[#8a8a8a] sm:flex">
          {['File', 'Edit', 'Clip', 'Sequence', 'Markers', 'Window', 'Help'].map((m) => (
            <span key={m} className="hover:text-[#cfcfcf]">
              {m}
            </span>
          ))}
        </div>
        <div className="ml-auto truncate text-[11px] font-medium text-[#9a9a9a]">
          Premiere Pro — interview_final_v3.prproj
        </div>
      </div>

      {/* body: editor area + docked panel */}
      <div className="flex min-h-0 flex-1">
        {/* left editor column */}
        <div className="hidden min-w-0 flex-1 flex-col gap-1.5 bg-editor-chrome p-1.5 md:flex">
          <div className="flex min-h-0 flex-1 gap-1.5">
            {/* project/source bin */}
            <div className="hidden w-44 shrink-0 flex-col rounded-md border border-black/40 bg-[#1a1a1a] lg:flex">
              <div className="border-b border-black/40 px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                Project
              </div>
              <div className="space-y-1 p-2">
                {['A-cam_master.mp4', 'B-cam_wide.mp4', 'voiceover.wav', 'music_bed.mp3'].map(
                  (f, i) => (
                    <div key={f} className="flex items-center gap-1.5 text-[10px] text-[#9a9a9a]">
                      <span
                        className={`h-2.5 w-3.5 rounded-sm ${
                          i < 2 ? 'bg-[#3a4a6a]' : 'bg-[#3a6a4a]'
                        }`}
                      />
                      <span className="truncate">{f}</span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* program monitor */}
            <div className="flex min-w-0 flex-1 flex-col rounded-md border border-black/40 bg-editor-monitor">
              <div className="flex items-center justify-between border-b border-black/40 px-2 py-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                  Program
                </span>
                <span className="text-[10px] tabular-nums text-[#7a7a7a]">1920×1080 · 29.97</span>
              </div>
              <div className="relative flex min-h-0 flex-1 items-center justify-center p-3">
                <div className="relative aspect-video w-full max-w-xl overflow-hidden rounded bg-gradient-to-br from-[#2a2438] via-[#16131f] to-[#0c0a12]">
                  <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-2xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white" opacity="0.8">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <div className="text-[10px] text-white/40">Program Monitor</div>
                    </div>
                  </div>
                  {/* timecode overlay */}
                  <div className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px] tabular-nums text-white/70">
                    00:04:48:12
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* timeline strip */}
          <div className="flex h-28 shrink-0 flex-col rounded-md border border-black/40 bg-[#1a1a1a]">
            <div className="flex items-center justify-between border-b border-black/40 px-2 py-1">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#7a7a7a]">
                Timeline · interview_final
              </span>
              <span className="text-[10px] tabular-nums text-[#7a7a7a]">14:38</span>
            </div>
            <div className="relative flex-1 overflow-hidden p-1.5">
              {/* ruler */}
              <div className="mb-1 flex h-3 items-end gap-px">
                {Array.from({ length: 60 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-full ${i % 5 === 0 ? 'h-2.5 bg-[#3a3a3a]' : 'h-1.5 bg-[#2a2a2a]'}`}
                  />
                ))}
              </div>
              {/* V1 video track */}
              <div className="mb-1 flex h-5 gap-px">
                {[18, 8, 22, 6, 30, 10].map((w, i) => (
                  <div
                    key={i}
                    className="h-full rounded-sm bg-gradient-to-b from-[#3a4a6a] to-[#2a3550]"
                    style={{ width: `${w}%` }}
                  />
                ))}
              </div>
              {/* A1 audio track */}
              <div className="flex h-5 gap-px">
                {[14, 4, 10, 4, 26, 4, 18, 4, 12].map((w, i) => (
                  <div
                    key={i}
                    className={`h-full rounded-sm ${
                      i % 2 === 0
                        ? 'bg-gradient-to-b from-[#3a6a4a] to-[#2a5038]'
                        : 'bg-[#222]'
                    }`}
                    style={{ width: `${w}%` }}
                  />
                ))}
              </div>
              {/* playhead */}
              <div className="absolute bottom-1.5 top-1.5 left-[34%] w-px bg-[#e0426a]">
                <div className="absolute -left-1 -top-0.5 h-2 w-2 rotate-45 bg-[#e0426a]" />
              </div>
            </div>
          </div>
        </div>

        {/* docked FireCut panel */}
        <div className="flex w-full shrink-0 md:w-[360px]">{panel}</div>
      </div>
    </div>
  )
}
