import { useState } from "react"
import { Analysis } from "./Analysis"
import { HeroScene, Mascot } from "./Mascot"
import { Icon, Shore, SkyIcon } from "./icons"
import {
  TODAY,
  WEEK,
  banner,
  bestWindow,
  dayHours,
  dayTitle,
  dayWeather,
  dayWind,
  headline,
  hh,
  hourTone,
  knotRange,
  lessonOk,
  levelLabel,
  messageFor,
  moves,
  outcome,
  parseISO,
  reschedule,
  resultSentence,
  shortDate,
  slotShort,
  slotWind,
  statusLabel,
  tl,
  waLink,
  weekTitle,
  weekdayId,
  weekdayShort,
  type Lesson,
  type Move,
  type School,
  type Student,
} from "./model"

type Row = Move & { proposed: boolean }

export function Plan({
  school,
  students,
  lessons,
  closedDays,
  onApprove,
  onToggleDay,
  onConfirm,
}: {
  school: School
  students: Student[]
  lessons: Lesson[]
  closedDays: string[]
  onApprove: () => void
  onToggleDay: (date: string) => void
  onConfirm: (lessonId: string) => void
}) {
  const [day, setDay] = useState(TODAY)
  const next = reschedule(students, lessons, closedDays, school.days)
  const diff = moves(students, lessons, next, closedDays)
  const pending = diff.length > 0
  const result = outcome(students, pending ? next : lessons, closedDays, school.days)

  // One row per lesson that has moved or is about to: proposed ones wait for the teacher, the rest are messages.
  const rows: Row[] = [...next]
    .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start)
    .flatMap<Row>((lesson) => {
      const move = diff.find((item) => item.to.id === lesson.id)
      if (move) return [{ ...move, proposed: true }]
      const student = students.find((item) => item.id === lesson.studentId)
      if (!student || !lesson.from) return []
      return [{ student, from: lesson.from, to: lesson, message: messageFor(student, lesson, closedDays), proposed: false }]
    })

  const lead = banner(students, lessons, closedDays, school.days).lead
  const cut = lead.indexOf(". ")
  const lede = pending
    ? `${diff.length} ders için yeni yer önerisi var. Onaylarsan öğrencilere gidecek mesajlar hazırlanır. Son karar sende.`
    : rows.length
      ? resultSentence(students, lessons, closedDays, school.days)
      : "Bu haftanın dersleri rüzgara uygun. Taşınacak ders yok."

  const todayOpen = !closedDays.includes(TODAY) && school.days.includes(weekdayId(TODAY))
  const mood = !todayOpen ? "sleepy" : !pending && rows.length ? "cheer" : "blow"
  const todayKnots = bestWindow(TODAY, "baslangic")?.avg ?? dayWind(TODAY).peak

  return (
    <div className="page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="eyebrow">{pending ? `Bugün · ${dayTitle(TODAY)}` : "Plan onaylı"}</p>
          <h1 id="hero-title">
            {cut > 0 ? lead.slice(0, cut + 1) : lead}
            {cut > 0 && <em>{lead.slice(cut + 2)}</em>}
          </h1>
          <p className="lede">{lede}</p>
          <div className="hero-actions">
            {pending && (
              <button type="button" className="btn btn-primary" onClick={onApprove}>
                Planı onayla
                <Icon name="arrow" size={16} />
              </button>
            )}
            <a className="btn" href="#whatsapp">WhatsApp’tan yönet</a>
          </div>
        </div>
        <HeroScene mood={mood} knots={todayKnots} />
      </section>

      <dl className="stats">
        <div>
          <dt>{pending ? "Kurtarılacak ders" : "Kurtarılan ders"}</dt>
          <dd><span className="stat-icon"><Icon name="kite" size={20} /></span>{result.rescued}</dd>
        </div>
        <div>
          <dt>{pending ? "Önlenecek iade" : "Önlenen iade"}</dt>
          <dd><span className="stat-icon"><Icon name="coin" size={20} /></span>{tl(result.money)}</dd>
        </div>
        <div>
          <dt>{pending ? "Taşınacak ders" : "Onay bekleyen"}</dt>
          <dd><span className="stat-icon"><Icon name={pending ? "arrow" : "clock"} size={20} /></span>{pending ? diff.length : result.pending}</dd>
        </div>
      </dl>

      <section className="window" aria-labelledby="week-title">
        <header className="window-bar">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          <h2 id="week-title">Rüzgar ve dersler · {weekTitle()}</h2>
          <span className="tag">Bir güne dokun</span>
        </header>
        <div className="week">
          {WEEK.map((date) => {
            const info = headline(date)
            const closed = closedDays.includes(date)
            const off = !school.days.includes(weekdayId(date))
            return (
              <article key={date} className={["day", closed || off ? "is-closed" : "", date === day ? "is-picked" : ""].filter(Boolean).join(" ")}>
                <button type="button" className="day-pick" aria-pressed={date === day} onClick={() => setDay(date)}>
                  <span className="day-top">
                    <span className="wd">{weekdayShort(date)}</span>
                    <span className={date === TODAY ? "dom is-today" : "dom"}>{parseISO(date).getUTCDate()}</span>
                    {date === TODAY && <span className="sr-only">bugün</span>}
                    <SkyIcon sky={dayWeather(date).sky} size={26} />
                  </span>
                  <span className="day-wind">
                    <Shore dir={dayWind(date).dir} size={34} mini />
                    <b>{knotRange(date)}</b> kn
                  </span>
                  <span className="spark" aria-hidden="true">
                    {dayHours(date).map((hour) => (
                      <i key={hour.hour} className={hourTone(hour)} style={{ height: `${Math.max(10, (hour.knot / 28) * 100)}%` }} />
                    ))}
                  </span>
                  <span className={`verdict tone-${closed || off ? "bad" : info.tone}`}>
                    {closed ? "Kapalı" : off ? "Ders günü değil" : info.text}
                  </span>
                  <span className="sr-only">Analizi göster</span>
                </button>
                <ul className="chips">
                  {lessons
                    .filter((lesson) => lesson.date === date)
                    .map((lesson) => {
                      const student = students.find((item) => item.id === lesson.studentId)
                      if (!student) return null
                      const tone = chipTone(lesson, student, closedDays, school.days)
                      return (
                        <li key={lesson.id} className={`chip ${tone}`}>
                          <b>{student.name.split(" ")[0]}</b> {lesson.kind === "kredi" ? "" : `${hh(lesson.start)}:00`}
                          <span>{chipNote(lesson, student, tone)}</span>
                        </li>
                      )
                    })}
                </ul>
              </article>
            )
          })}
        </div>
        <Analysis
          date={day}
          closed={closedDays.includes(day)}
          off={!school.days.includes(weekdayId(day))}
          onToggle={() => onToggleDay(day)}
        />
      </section>

      {rows.length > 0 && (
        <section className="moves" aria-labelledby="moves-title">
          <div className="moves-head">
            <div>
              <h2 id="moves-title">{pending ? "Önerilen değişiklikler" : "Öğrenci mesajları"}</h2>
              <p className="fine">
                {pending
                  ? "Her öğrenci ayrılışından önceki uygun saate alınır. Mesajı Esin yazar."
                  : "Mesaj hazır. Link WhatsApp’ta metni açar, göndermek sende."}
              </p>
            </div>
            {pending && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onApprove}>Planı onayla</button>
            )}
          </div>
          <ul className="move-list">
            {rows.map((row) => {
              const wind = slotWind(row.to)
              return (
                <li key={row.to.id} className="move">
                  <span className="avatar" aria-hidden="true">{initials(row.student.name)}</span>
                  <div className="move-main">
                    <p className="move-name">
                      {row.student.name}
                      <span className="mono">{levelLabel(row.student.level)} · {shortDate(row.student.leave)} ayrılış</span>
                    </p>
                    <p className="move-when">
                      {slotShort(row.from)} <span aria-hidden="true">→</span><span className="sr-only">yerine</span>{" "}
                      <strong>{slotShort(row.to)}</strong>
                      {wind && ` · ${wind}`}
                    </p>
                    <p className="quote">{row.message}</p>
                  </div>
                  <div className="move-side">
                    {row.proposed ? (
                      <span className="pill">Öneri</span>
                    ) : (
                      <>
                        <span className={row.to.status === "onay" ? "pill pill-wait" : "pill pill-ok"}>
                          {statusLabel(row.to, row.student, closedDays, school.days)}
                        </span>
                        <a className="btn btn-sm" href={waLink(row.student.phone, row.message)} target="_blank" rel="noreferrer">
                          <Icon name="send" size={15} />
                          WhatsApp’ta gönder
                        </a>
                        {row.to.status === "onay" && (
                          <button type="button" className="link" onClick={() => onConfirm(row.to.id)} aria-label={`${row.student.name} onayladı`}>
                            Onayladı
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <p className="foot">
        <Mascot mood="sleepy" size={44} />
      </p>
    </div>
  )
}

function chipTone(lesson: Lesson, student: Student, closedDays: string[], schoolDays: number[]) {
  if (lesson.kind !== "kite") return "alt"
  if (!lessonOk(lesson, student, closedDays, schoolDays)) return "bad"
  if (lesson.status === "onay") return "wait"
  return "good"
}

function chipNote(lesson: Lesson, student: Student, tone: string) {
  if (lesson.kind === "kredi") return "Sezon kredisi"
  if (lesson.kind === "wing") return "Wing · SUP · teori"
  if (tone === "bad") return "Uymuyor"
  if (tone === "wait") return "Onay bekliyor"
  return levelLabel(student.level)
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toLocaleUpperCase("tr-TR")
}
