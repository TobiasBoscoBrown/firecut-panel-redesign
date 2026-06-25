import type { ReactNode } from 'react'

export function PrimaryButton({
  children,
  onClick,
  disabled,
  sublabel,
}: {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  sublabel?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group relative w-full rounded-md bg-accent px-3 py-2.5 text-left text-[13px] font-semibold text-white shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_2px_8px_rgba(126,91,255,0.35)] transition-all hover:bg-[#8d6dff] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2">{children}</span>
        {sublabel && (
          <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide text-white/90">
            {sublabel}
          </span>
        )}
      </div>
    </button>
  )
}

export function SecondaryButton({
  children,
  onClick,
  active,
}: {
  children: ReactNode
  onClick?: () => void
  active?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
        active
          ? 'border-accent/60 bg-accent/15 text-panel-text'
          : 'border-panel-border bg-panel-surface text-panel-muted hover:border-[#4a4a4a] hover:text-panel-text'
      }`}
    >
      {children}
    </button>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-panel-muted">
      {children}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-lg border border-panel-border bg-panel-surface ${className}`}>
      {children}
    </div>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between py-1.5"
    >
      <span className="text-[12px] text-panel-text">{label}</span>
      <span
        className={`relative h-[18px] w-[32px] rounded-full transition-colors ${
          checked ? 'bg-accent' : 'bg-[#444]'
        }`}
      >
        <span
          className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white shadow transition-all ${
            checked ? 'left-[16px]' : 'left-[2px]'
          }`}
        />
      </span>
    </button>
  )
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  value: number
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full"
      style={{
        background: `linear-gradient(to right, #7E5BFF 0%, #7E5BFF ${pct}%, #3A3A3A ${pct}%, #3A3A3A 100%)`,
        borderRadius: 999,
        height: 4,
      }}
    />
  )
}
