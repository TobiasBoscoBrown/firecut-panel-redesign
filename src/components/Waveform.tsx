import { bars, BAR_COUNT } from '../lib/waveform'

export function Waveform({
  silentFlags,
  playhead,
}: {
  silentFlags: boolean[]
  playhead?: number // 0..1
}) {
  const W = 320
  const H = 64
  const mid = H / 2
  const barW = W / BAR_COUNT
  const gap = barW * 0.32

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      className="block"
      preserveAspectRatio="none"
      role="img"
      aria-label="Audio waveform with silent segments dimmed"
    >
      {/* center line */}
      <line x1="0" y1={mid} x2={W} y2={mid} stroke="#333" strokeWidth="0.5" />

      {bars.map((b, i) => {
        const silent = silentFlags[i]
        const h = Math.max(1.5, b.amp * (H - 8))
        const x = i * barW + gap / 2
        const w = barW - gap
        return (
          <g key={i}>
            {silent && (
              <rect
                x={i * barW}
                y={0}
                width={barW}
                height={H}
                fill="#7E5BFF"
                opacity={0.06}
              />
            )}
            <rect
              x={x}
              y={mid - h / 2}
              width={w}
              height={h}
              rx={Math.min(w / 2, 1)}
              fill={silent ? '#4a4663' : '#9b8bd6'}
              opacity={silent ? 0.55 : 1}
            />
          </g>
        )
      })}

      {/* strike-through marks over removed segments */}
      {(() => {
        const marks: JSX.Element[] = []
        let i = 0
        while (i < silentFlags.length) {
          if (silentFlags[i]) {
            let j = i
            while (j < silentFlags.length && silentFlags[j]) j++
            const x1 = i * barW
            const x2 = j * barW
            marks.push(
              <line
                key={`s${i}`}
                x1={x1 + 1}
                y1={mid}
                x2={x2 - 1}
                y2={mid}
                stroke="#7E5BFF"
                strokeWidth="1"
                strokeDasharray="2 1.5"
                opacity={0.7}
              />
            )
            i = j
          } else i++
        }
        return marks
      })()}

      {playhead !== undefined && (
        <line
          x1={playhead * W}
          y1={0}
          x2={playhead * W}
          y2={H}
          stroke="#fff"
          strokeWidth="1"
          opacity={0.85}
        />
      )}
    </svg>
  )
}
