import type { CSSProperties } from "react"
import type { Dir, Sky } from "./model"

const CLOUD = "M10 25a5.5 5.5 0 0 1-.5-10.98 7.5 7.5 0 0 1 14.3-1.6A6.3 6.3 0 0 1 23 25z"

function Sun({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <g className="sky-sun">
      <g className="sky-rays">
        {rays.map((angle) => (
          <path key={angle} d={`M${cx} ${cy - r - 2.5}v-3`} transform={`rotate(${angle} ${cx} ${cy})`} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r} />
    </g>
  )
}

// Sky condition: sun, sun behind a cloud, clouds, or rain. Each one moves a little.
export function SkyIcon({ sky, size = 28 }: { sky: Sky; size?: number }) {
  return (
    <svg className="sky" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      {sky === "acik" && <Sun cx={16} cy={16} r={6} />}
      {sky === "parcali" && (
        <>
          <Sun cx={21} cy={11} r={4.5} />
          <g className="drift">
            <path className="sky-cloud" d={CLOUD} transform="translate(-1.5 5) scale(0.85)" />
          </g>
        </>
      )}
      {sky === "bulutlu" && (
        <>
          <g className="drift">
            <path className="sky-cloud back" d={CLOUD} transform="translate(8 -1) scale(0.7)" />
          </g>
          <path className="sky-cloud" d={CLOUD} transform="translate(-1 4) scale(0.9)" />
        </>
      )}
      {sky === "yagmurlu" && (
        <>
          <path className="sky-cloud dark" d={CLOUD} transform="translate(1 -3) scale(0.9)" />
          <g className="sky-rain">
            <path d="M10 23.5l-1.5 4" />
            <path d="M16 23.5l-1.5 4" />
            <path d="M22 23.5l-1.5 4" />
          </g>
        </>
      )}
    </svg>
  )
}

// Wind against the shore: sea on top, land below, arrows show where the air is going.
// `mini` is the calendar-sized version: one bold arrow, no fine detail.
export function Shore({ dir, size = 120, mini = false }: { dir: Dir; size?: number; mini?: boolean }) {
  const turn = dir === "yandan" ? 0 : dir === "denizden" ? 90 : -90
  const ripple = `q5 -4 10 0${"t10 0".repeat(15)}`
  return (
    <svg className={`shore dir-${dir}${mini ? " mini" : ""}`} viewBox="0 0 120 84" width={size} height={size * 0.7} aria-hidden="true">
      <rect width="120" height="84" rx={mini ? 18 : 10} className="shore-sea" />
      {!mini && (
        <>
          <path className="shore-ripple" d={`M-20 16${ripple}`} />
          <path className="shore-ripple slow" d={`M-20 30${ripple}`} />
        </>
      )}
      <path className="shore-land" d="M0 56q15 -7 30 0t30 0t30 0t30 0V84H0Z" />
      {!mini && (
        <>
          <text x="8" y="12" className="shore-label">DENİZ</text>
          <text x="8" y="78" className="shore-label">KARA</text>
        </>
      )}
      <g transform={`rotate(${turn} 60 42)`}>
        {(mini ? [0] : [-13, 0, 13]).map((offset, index) => (
          <g key={offset} transform={`translate(0 ${offset})`}>
            <path className="shore-flow" style={{ animationDelay: `${index * -0.35}s` }} d="M36 42h44" />
            <path className="shore-head" d="M78 37l6 5l-6 5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

// A windsock: hangs when calm, stands out straight and flutters faster as the wind picks up.
export function Windsock({ knots, size = 96 }: { knots: number; size?: number }) {
  const droop = Math.max(0, Math.min(76, 76 - knots * 3.8))
  const flutter = Math.max(0.35, 2.2 - knots * 0.08)
  const stripes = [0, 1, 2, 3]
  return (
    <svg className="sock" viewBox="0 0 96 72" width={size} height={size * 0.75} aria-hidden="true">
      <path className="sock-pole" d="M16 10V66M9 66h14" />
      <g transform="translate(16 16)">
        <g className="sock-angle" style={{ transform: `rotate(${droop}deg)` }}>
          <g className="sock-flutter" style={{ animationDuration: `${flutter.toFixed(2)}s` } as CSSProperties}>
            {stripes.map((index) => {
              const x0 = index * 15
              const x1 = x0 + 15
              const h0 = 9 - index * 1.5
              const h1 = 9 - (index + 1) * 1.5
              return (
                <path
                  key={index}
                  className={index % 2 ? "sock-stripe light" : "sock-stripe"}
                  d={`M${x0} ${-h0}L${x1} ${-h1}L${x1} ${h1}L${x0} ${h0}Z`}
                />
              )
            })}
          </g>
        </g>
      </g>
    </svg>
  )
}

type Glyph = "check" | "cross" | "clock" | "wave" | "thermo" | "kite" | "coin" | "send" | "arrow"

const GLYPHS: Record<Glyph, string> = {
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.4l2.8 2.8L16 9.6",
  cross: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 9l6 6M15 9l-6 6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.5V12l3 2",
  wave: "M3 10c2.5-3 4.5-3 7 0s4.5 3 7 0c1.3-1.6 2.6-2.3 4-2.2M3 16c2.5-3 4.5-3 7 0s4.5 3 7 0c1.3-1.6 2.6-2.3 4-2.2",
  thermo: "M12 4a2 2 0 0 0-2 2v8.3a4 4 0 1 0 4 0V6a2 2 0 0 0-2-2zM12 11v5",
  kite: "M12 3l6 7-6 9-6-9zM6 10h12M12 3v16M12 19c-1.5 1 .5 2-1 3",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 7v6.5c0 2 3.5 2.5 5 .5M8 10.5l5-2M8 13l5-2",
  send: "M4 12 20 4l-4 16-4-6zM12 14l8-10",
  arrow: "M5 12h14M13 6l6 6-6 6",
}

export function Icon({ name, size = 18 }: { name: Glyph; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={GLYPHS[name]} />
    </svg>
  )
}
