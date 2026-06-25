import { useState } from 'react'
import { SilenceTool } from '../tools/SilenceTool'
import {
  CaptionsTool,
  ZoomsTool,
  ChaptersTool,
  BrollTool,
  ShortsTool,
} from '../tools/OtherTools'
import {
  SilenceIcon,
  CaptionsIcon,
  ZoomIcon,
  ChaptersIcon,
  BrollIcon,
  ShortsIcon,
  BoltIcon,
} from '../lib/icons'

type ToolId = 'silence' | 'captions' | 'zooms' | 'chapters' | 'broll' | 'shorts'

const TOOLS: { id: ToolId; label: string; Icon: typeof SilenceIcon }[] = [
  { id: 'silence', label: 'Silence', Icon: SilenceIcon },
  { id: 'captions', label: 'Captions', Icon: CaptionsIcon },
  { id: 'zooms', label: 'Zooms', Icon: ZoomIcon },
  { id: 'chapters', label: 'Chapters', Icon: ChaptersIcon },
  { id: 'broll', label: 'B-roll', Icon: BrollIcon },
  { id: 'shorts', label: 'Shorts', Icon: ShortsIcon },
]

export function Panel() {
  const [tool, setTool] = useState<ToolId>('silence')
  const [status, setStatus] = useState('Ready')

  const switchTool = (id: ToolId) => {
    setTool(id)
    setStatus('Ready')
  }

  return (
    <div className="flex h-full w-full flex-col border-l border-black/60 bg-panel-base text-panel-text">
      {/* HEADER */}
      <div className="flex shrink-0 items-center justify-between border-b border-panel-border px-3 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-deep">
            <BoltIcon width={13} height={13} className="text-accent" />
          </div>
          <span className="text-[14px] font-bold tracking-tight">
            Fire<span className="text-accent">Cut</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-panel-border bg-panel-surface px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <span className="text-[10px] font-medium text-panel-muted">142 credits</span>
        </div>
      </div>

      {/* TOOL SELECTOR */}
      <div className="shrink-0 border-b border-panel-border p-2">
        <div className="grid grid-cols-3 gap-1">
          {TOOLS.map(({ id, label, Icon }) => {
            const active = tool === id
            return (
              <button
                key={id}
                onClick={() => switchTool(id)}
                className={`flex flex-col items-center gap-1 rounded-md py-2 transition-colors ${
                  active
                    ? 'bg-accent/15 text-panel-text ring-1 ring-inset ring-accent/50'
                    : 'text-panel-muted hover:bg-panel-surface hover:text-panel-text'
                }`}
                aria-pressed={active}
              >
                <Icon width={17} height={17} className={active ? 'text-accent' : ''} />
                <span className="text-[10px] font-medium">{label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ACTIVE TOOL HEADING */}
      <div className="shrink-0 px-3 pt-3">
        <h2 className="text-[15px] font-semibold capitalize">
          {TOOLS.find((t) => t.id === tool)?.label}
        </h2>
      </div>

      {/* TOOL SURFACE (scrollable) */}
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
        {tool === 'silence' && <SilenceTool onStatus={setStatus} />}
        {tool === 'captions' && <CaptionsTool onStatus={setStatus} />}
        {tool === 'zooms' && <ZoomsTool onStatus={setStatus} />}
        {tool === 'chapters' && <ChaptersTool onStatus={setStatus} />}
        {tool === 'broll' && <BrollTool onStatus={setStatus} />}
        {tool === 'shorts' && <ShortsTool onStatus={setStatus} />}
      </div>

      {/* PERSISTENT STATUS / UNDO BAR */}
      <div className="flex shrink-0 items-center justify-between border-t border-panel-border bg-panel-surface px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span className="truncate text-[11px] text-panel-muted">{status}</span>
        </div>
        <span className="shrink-0 text-[10px] font-medium text-panel-muted/70">FireCut 2.4</span>
      </div>
    </div>
  )
}
