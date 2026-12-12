import { useState } from "react"
import { Icon, Shore, SkyIcon, Windsock } from "./icons"
import {
  LEVELS,
  dayHours,
  dayTitle,
  dayWeather,
  dayWind,
  hh,
  hourFit,
  knotRange,
  levelDay,
  levelLabel,
  levelRange,
  skyLabel,
  type Dir,
  type HourFit,
  type Level,
} from "./model"

const TOP = 32

const DIR: Record<Dir, { label: string; note: string }> = {
  yandan: { label: "Yandan", note: "Kıyıya paralel esiyor. Kite için ideal." },
  denizden: { label: "Denizden", note: "Denizden kıyıya esiyor. Güvenli, kıyıya iter." },
  karadan: { label: "Karadan", note: "Açığa doğru esiyor. Denize sürükler, ders yok." },
}

const ISSUE: Record<HourFit, string> = {
  ok: "",
  zayif: "Rüzgar zayıf.",
  sert: "Rüzgar bu seviye için fazla sert.",
  tehlike: "",
}

const LEGEND: [HourFit, string][] = [
  ["ok", "Uygun"],
  ["zayif", "Zayıf"],
  ["sert", "Fazla sert"],
  ["tehlike", "Tehlikeli"],
]

function steadiness(spread: number) {
  if (spread <= 5) return "düzenli"
  if (spread <= 8) return "dalgalı"
  return "sert esintili"
}

// Everything the forecast says about one day, drawn rather than listed.
export function Analysis({
  date,
  closed,
  off,
  onToggle,
}: {
  date: string
  closed: boolean
  off: boolean
  onToggle: () => void
}) {
  const [level, setLevel] = useState<Level>("baslangic")
  const hours = dayHours(date)
  const wind = dayWind(date)
  const weather = dayWeather(date)
  const view = levelDay(date, level)
  const range = levelRange(level)
  const best = view.windows.find((item) => item.ok)
  const why = view.issue === "tehlike" ? (wind.dir === "karadan" ? "Karadan esiyor." : "Esinti farkı yüksek.") : ISSUE[view.issue]
  const summary = closed
    ? "Kapalı. Bu güne ders konmaz."
    : off
      ? "Ders günü değil."
      : best
        ? `${levelLabel(level)} için ${hh(best.start)}:00–${hh(best.end)}:00 uygun, ${best.avg} knot.`
        : `${levelLabel(level)} için uygun saat yok. ${why}`

  return (
    <div className={closed || off ? "analysis is-closed" : "analysis"}>
      <header className="analysis-head">
        <div>
          <h3>{dayTitle(date)}</h3>
          <p className={best && !closed && !off ? "analysis-sum tone-good" : "analysis-sum tone-bad"}>
            <Icon name={best && !closed && !off ? "check" : "cross"} />
            {summary}
          </p>
        </div>
        {!off && (
          <button type="button" className="btn btn-sm" onClick={onToggle}>
            {closed ? "Günü aç" : "Günü kapat"}
          </button>
        )}
      </header>

      <div className="analysis-grid">
        <figure className="chart">
          <figcaption>
            <span className="mono">Saatlik rüzgar · knot</span>
            <span className="seg" role="group" aria-label="Seviye">
              {LEVELS.map((item) => (
                <button key={item.id} type="button" aria-pressed={level === item.id} onClick={() => setLevel(item.id)}>
                  {item.label}
                </button>
              ))}
            </span>
          </figcaption>
          <div
            className="chart-plot"
            role="img"
            aria-label={`${dayTitle(date)} saatlik rüzgar: ${hours.map((hour) => `${hh(hour.hour)}:00 ${hour.knot} knot`).join(", ")}`}
          >
            <div className="chart-band" style={{ bottom: `${(range.min / TOP) * 100}%`, height: `${((range.max - range.min) / TOP) * 100}%` }} />
            {[10, 20, 30].map((tick) => (
              <div key={tick} className="chart-tick" style={{ bottom: `${(tick / TOP) * 100}%` }}>
                <span>{tick}</span>
              </div>
            ))}
            <div className="chart-cols">
              {hours.map((hour, index) => (
                <div key={hour.hour} className="chart-col">
                  <i className="chart-gust" style={{ bottom: `${(hour.gust / TOP) * 100}%` }} />
                  <b
                    className={`chart-bar fit-${hourFit(hour, level)}`}
                    style={{ height: `${(hour.knot / TOP) * 100}%`, animationDelay: `${index * 40}ms` }}
                  >
                    <span>{hour.knot}</span>
                  </b>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-x" aria-hidden="true">
            {hours.map((hour) => (
              <span key={hour.hour}>{hh(hour.hour)}</span>
            ))}
          </div>
          <div className="chart-windows">
            {view.windows.map((item) => (
              <p
                key={item.start}
                className={item.ok ? "chart-window ok" : "chart-window"}
                style={{ gridColumn: `${item.start - 8} / ${item.end - 8}` }}
              >
                <Icon name={item.ok ? "check" : "cross"} size={15} />
                <span>
                  Ders {hh(item.start)}–{hh(item.end)}
                </span>
                <b>{item.avg} kn</b>
              </p>
            ))}
          </div>
          <ul className="legend">
            {LEGEND.map(([fit, label]) => (
              <li key={fit}>
                <i className={`fit-${fit}`} />
                {label}
              </li>
            ))}
            <li>
              <i className="legend-gust" />
              Esinti
            </li>
            <li>
              <i className="legend-band" />
              {levelLabel(level)} bandı {range.min}–{range.max} kn
            </li>
          </ul>
        </figure>

        <div className="tiles">
          <section className="tile">
            <Shore dir={wind.dir} size={112} />
            <div>
              <h4 className="mono">Yön</h4>
              <p className={wind.dir === "karadan" ? "tile-value tone-bad" : "tile-value"}>{DIR[wind.dir].label}</p>
              <p className="tile-note">{DIR[wind.dir].note}</p>
            </div>
          </section>
          <section className="tile">
            <Windsock knots={wind.peak} size={112} />
            <div>
              <h4 className="mono">Güç ve esinti</h4>
              <p className="tile-value">{knotRange(date)} kn</p>
              <p className="tile-note">
                Esinti {wind.gust} knota çıkıyor, {steadiness(wind.spread)}.
              </p>
            </div>
          </section>
          <section className="tile">
            <span className="tile-sky">
              <SkyIcon sky={weather.sky} size={64} />
            </span>
            <div>
              <h4 className="mono">Hava</h4>
              <p className="tile-value">
                {weather.temp}° · {skyLabel(weather.sky)}
              </p>
              <p className="tile-note tile-facts">
                <span>
                  <Icon name="wave" size={15} />
                  Dalga {weather.wave.toLocaleString("tr-TR")} m
                </span>
                <span>
                  <Icon name="thermo" size={15} />
                  Deniz {weather.sea}°
                </span>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
