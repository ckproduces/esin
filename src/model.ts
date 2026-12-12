export type Level = "baslangic" | "orta" | "ileri"
export type Kind = "kite" | "wing" | "kredi"
export type Status = "planli" | "onay"
export type Dir = "karadan" | "denizden" | "yandan"

export type Student = {
  id: string
  name: string
  level: Level
  phone: string
  arrive: string
  leave: string
}

export type Lesson = {
  id: string
  studentId: string
  date: string
  start: number
  end: number
  status: Status
  kind: Kind
  from?: { date: string; start: number; end: number }
  reason?: string
  saved?: boolean
}

export type School = {
  name: string
  place: string
  instructor: string
  days: number[]
}

export type Hour = { hour: number; knot: number; gust: number; dir: Dir }

export type Sky = "acik" | "parcali" | "bulutlu" | "yagmurlu"
export type Weather = { sky: Sky; temp: number; sea: number; wave: number }
export type HourFit = "ok" | "zayif" | "sert" | "tehlike"

export type Message = {
  id: string
  role: "user" | "assistant"
  text: string
  lines?: string[]
  buttons?: string[]
  at?: string
}

export type State = {
  school: School
  students: Student[]
  lessons: Lesson[]
  closedDays: string[]
  messages: Message[]
}

export type Spot = { date: string; start: number; end: number; kind?: Kind }

export type Move = { student: Student; from: Spot; to: Lesson; message: string }

export type Turn = {
  text: string
  lines?: string[]
  buttons?: string[]
  lessons?: Lesson[]
  closedDays?: string[]
}

export const FEE = 2000
export const CAP = 4
export const TODAY = "2026-12-14"
export const WEEK = ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18", "2026-12-19", "2026-12-20"]

const WINDOWS: [number, number][] = [
  [10, 13],
  [14, 17],
]

const RULES: Record<Level, { min: number; max: number; gust: number; offshore: boolean; ideal: number }> = {
  baslangic: { min: 12, max: 18, gust: 5, offshore: false, ideal: 15 },
  orta: { min: 14, max: 22, gust: 7, offshore: false, ideal: 18 },
  ileri: { min: 16, max: 28, gust: 8, offshore: true, ideal: 22 },
}

const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"]
const WD_LONG = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"]
const WD_SHORT = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"]

export const LEVELS: { id: Level; label: string }[] = [
  { id: "baslangic", label: "Başlangıç" },
  { id: "orta", label: "Orta" },
  { id: "ileri", label: "İleri" },
]

export const SAMPLE_SCHOOL: School = {
  name: "Akyaka Kite",
  place: "Akyaka, Muğla",
  instructor: "Deniz",
  days: [1, 2, 3, 4, 5, 6, 7],
}

export const SAMPLE_STUDENTS: Student[] = [
  { id: "elena", name: "Elena Varga", level: "baslangic", phone: "905550000001", arrive: "2026-12-14", leave: "2026-12-18" },
  { id: "james", name: "James Adeyemi", level: "orta", phone: "905550000002", arrive: "2026-12-14", leave: "2026-12-20" },
  { id: "ayse", name: "Ayşe Demir", level: "baslangic", phone: "905550000003", arrive: "2026-12-15", leave: "2026-12-19" },
  { id: "lucas", name: "Lucas Berger", level: "ileri", phone: "905550000004", arrive: "2026-12-14", leave: "2026-12-21" },
  { id: "sofia", name: "Sofia Almeida", level: "baslangic", phone: "905550000005", arrive: "2026-12-16", leave: "2026-12-18" },
  { id: "kenji", name: "Kenji Mori", level: "orta", phone: "905550000006", arrive: "2026-12-14", leave: "2026-12-17" },
  { id: "nora", name: "Nora Lind", level: "baslangic", phone: "905550000007", arrive: "2026-12-15", leave: "2026-12-22" },
  { id: "emre", name: "Emre Kaya", level: "ileri", phone: "905550000008", arrive: "2026-12-14", leave: "2026-12-20" },
]

const SEED: Record<string, [string, number, number]> = {
  elena: ["2026-12-14", 10, 13],
  james: ["2026-12-14", 10, 13],
  ayse: ["2026-12-15", 10, 13],
  nora: ["2026-12-15", 10, 13],
  kenji: ["2026-12-15", 14, 17],
  sofia: ["2026-12-16", 10, 13],
  lucas: ["2026-12-16", 14, 17],
  emre: ["2026-12-17", 14, 17],
}

function hours(rows: [number, number, number, Dir][]): Hour[] {
  return rows.map(([hour, knot, gust, dir]) => ({ hour, knot, gust, dir }))
}

function flat(knot: number, gust: number, dir: Dir): Hour[] {
  return hours([9, 10, 11, 12, 13, 14, 15, 16, 17].map((hour) => [hour, knot, gust, dir]))
}

const FORECAST: Record<string, Hour[]> = {
  "2026-12-14": hours([
    [9, 7, 9, "yandan"],
    [10, 8, 10, "yandan"],
    [11, 8, 11, "yandan"],
    [12, 9, 12, "yandan"],
    [13, 14, 16, "yandan"],
    [14, 16, 18, "yandan"],
    [15, 16, 18, "yandan"],
    [16, 16, 19, "yandan"],
    [17, 15, 17, "yandan"],
  ]),
  "2026-12-15": hours([
    [9, 5, 7, "denizden"],
    [10, 5, 7, "denizden"],
    [11, 6, 8, "denizden"],
    [12, 6, 8, "denizden"],
    [13, 6, 8, "denizden"],
    [14, 7, 9, "denizden"],
    [15, 6, 8, "denizden"],
    [16, 5, 7, "denizden"],
    [17, 5, 7, "denizden"],
  ]),
  "2026-12-16": flat(20, 30, "karadan"),
  "2026-12-17": hours([
    [9, 10, 12, "yandan"],
    [10, 12, 14, "yandan"],
    [11, 13, 15, "yandan"],
    [12, 14, 16, "yandan"],
    [13, 15, 17, "yandan"],
    [14, 16, 18, "yandan"],
    [15, 16, 18, "yandan"],
    [16, 16, 19, "yandan"],
    [17, 15, 17, "yandan"],
  ]),
  "2026-12-18": hours([
    [9, 12, 14, "denizden"],
    [10, 14, 16, "denizden"],
    [11, 15, 17, "denizden"],
    [12, 16, 18, "denizden"],
    [13, 16, 18, "denizden"],
    [14, 15, 17, "denizden"],
    [15, 14, 16, "denizden"],
    [16, 13, 15, "denizden"],
    [17, 12, 14, "denizden"],
  ]),
  "2026-12-19": hours([
    [9, 18, 22, "yandan"],
    [10, 22, 26, "yandan"],
    [11, 24, 27, "yandan"],
    [12, 24, 28, "yandan"],
    [13, 22, 26, "yandan"],
    [14, 20, 24, "yandan"],
    [15, 20, 24, "yandan"],
    [16, 19, 23, "yandan"],
    [17, 18, 22, "yandan"],
  ]),
  "2026-12-20": flat(9, 11, "denizden"),
}

const WEATHER: Record<string, Weather> = {
  "2026-12-14": { sky: "parcali", temp: 17, sea: 19, wave: 0.4 },
  "2026-12-15": { sky: "acik", temp: 18, sea: 19, wave: 0.1 },
  "2026-12-16": { sky: "yagmurlu", temp: 13, sea: 18, wave: 0.7 },
  "2026-12-17": { sky: "parcali", temp: 16, sea: 18, wave: 0.4 },
  "2026-12-18": { sky: "acik", temp: 17, sea: 18, wave: 0.5 },
  "2026-12-19": { sky: "bulutlu", temp: 15, sea: 18, wave: 1.1 },
  "2026-12-20": { sky: "acik", temp: 16, sea: 18, wave: 0.2 },
}

const SKY_LABEL: Record<Sky, string> = {
  acik: "Açık",
  parcali: "Parçalı bulutlu",
  bulutlu: "Bulutlu",
  yagmurlu: "Yağmurlu",
}

export function uid() {
  return `m${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`
}

export function levelLabel(level: Level) {
  return LEVELS.find((item) => item.id === level)?.label ?? level
}

export function parseISO(iso: string) {
  const [year, month, day] = iso.split("-").map(Number)
  return new Date(Date.UTC(year, month - 1, day))
}

export function weekdayId(iso: string) {
  const day = parseISO(iso).getUTCDay()
  return day === 0 ? 7 : day
}

export function shortDate(iso: string) {
  const date = parseISO(iso)
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`
}

export function weekTitle() {
  return "14–20 Ara 2026"
}

export function weekdayLong(iso: string) {
  return WD_LONG[parseISO(iso).getUTCDay()]
}

export function weekdayShort(iso: string) {
  return WD_SHORT[parseISO(iso).getUTCDay()]
}

export function dayTitle(iso: string) {
  return `${weekdayLong(iso)} ${shortDate(iso)}`
}

export function hh(hour: number) {
  return String(hour).padStart(2, "0")
}

export function tl(value: number) {
  return `${new Intl.NumberFormat("tr-TR").format(value)} TL`
}

export function clock() {
  return new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })
}

export function dayHours(date: string) {
  return FORECAST[date] ?? []
}

// Why an hour does or does not work for a level: fine, too light, too strong, or unsafe (offshore or gusty).
export function hourFit(hour: Hour, level: Level): HourFit {
  const rule = RULES[level]
  if ((!rule.offshore && hour.dir === "karadan") || hour.gust - hour.knot > rule.gust) return "tehlike"
  if (hour.knot < rule.min) return "zayif"
  if (hour.knot > rule.max) return "sert"
  return "ok"
}

function hourOk(hour: Hour, level: Level) {
  return hourFit(hour, level) === "ok"
}

export function levelRange(level: Level) {
  return { min: RULES[level].min, max: RULES[level].max }
}

export function dayWeather(date: string): Weather {
  return WEATHER[date] ?? { sky: "parcali", temp: 16, sea: 18, wave: 0.4 }
}

export function skyLabel(sky: Sky) {
  return SKY_LABEL[sky]
}

export function hourTone(hour: Hour): "ok" | "bad" | "no" {
  if (hour.dir === "karadan" || hour.gust - hour.knot > 8) return "bad"
  if (hourOk(hour, "baslangic") || hourOk(hour, "orta") || hourOk(hour, "ileri")) return "ok"
  return "no"
}

function sliceHours(date: string, start: number, end: number) {
  return dayHours(date).filter((hour) => hour.hour >= start && hour.hour < end)
}

export function fits(date: string, start: number, end: number, level: Level) {
  const hoursInWindow = sliceHours(date, start, end)
  if (hoursInWindow.length < end - start) return false
  return hoursInWindow.every((hour) => hourOk(hour, level))
}

function windowStats(date: string, start: number, end: number) {
  const hoursInWindow = sliceHours(date, start, end)
  const avg = hoursInWindow.reduce((sum, hour) => sum + hour.knot, 0) / hoursInWindow.length
  const gust = Math.max(...hoursInWindow.map((hour) => hour.gust))
  const dir = dominantDir(hoursInWindow)
  return { avg, gust, dir }
}

function dominantDir(hoursInDay: Hour[]): Dir {
  const score: Record<Dir, number> = { karadan: 0, denizden: 0, yandan: 0 }
  for (const hour of hoursInDay) score[hour.dir] += 1
  return (Object.entries(score).sort((a, b) => b[1] - a[1])[0][0] || "yandan") as Dir
}

function dirPhrase(dir: Dir) {
  if (dir === "karadan") return "karadan"
  if (dir === "denizden") return "denizden"
  return "yandan"
}

export function knotRange(date: string) {
  const knots = dayHours(date).map((hour) => hour.knot)
  const min = Math.min(...knots)
  const max = Math.max(...knots)
  return min === max ? `${min}` : `${min}–${max}`
}

export function bestWindow(date: string, level: Level) {
  let best: { start: number; end: number; avg: number; distance: number } | null = null
  for (const [start, end] of WINDOWS) {
    if (!fits(date, start, end, level)) continue
    const avg = windowStats(date, start, end).avg
    const distance = Math.abs(avg - RULES[level].ideal)
    if (!best || distance < best.distance || (distance === best.distance && start < best.start)) {
      best = { start, end, avg, distance }
    }
  }
  return best
}

export function headline(date: string) {
  const hoursInDay = dayHours(date)
  const gust = Math.max(...hoursInDay.map((hour) => hour.gust))
  const meta = `${knotRange(date)} kn · esinti ${gust} · ${dirPhrase(dominantDir(hoursInDay))}`
  const beginner = bestWindow(date, "baslangic")
  if (beginner) {
    const stats = windowStats(date, beginner.start, beginner.end)
    return {
      tone: "good" as const,
      meta,
      text: `${hh(beginner.start)}:00–${hh(beginner.end)}:00 · ${Math.round(stats.avg)} kn · başlangıç`,
    }
  }
  if (bestWindow(date, "orta") || bestWindow(date, "ileri")) {
    return { tone: "mixed" as const, meta, text: "Başlangıç için sert · orta ve ileri uygun" }
  }
  const avg = hoursInDay.reduce((sum, hour) => sum + hour.knot, 0) / hoursInDay.length
  if (avg < 12) return { tone: "light" as const, meta, text: "Kite yok · wing, SUP veya teori" }
  if (dominantDir(hoursInDay) === "karadan") return { tone: "bad" as const, meta, text: "Karadan, sert esinti · kite yok" }
  return { tone: "bad" as const, meta, text: "Kite için uygun pencere yok" }
}

function avgKnot(date: string) {
  const hoursInDay = dayHours(date)
  return hoursInDay.reduce((sum, hour) => sum + hour.knot, 0) / hoursInDay.length
}

export function dayWind(date: string) {
  const hoursInDay = dayHours(date)
  return {
    peak: Math.max(...hoursInDay.map((hour) => hour.knot)),
    gust: Math.max(...hoursInDay.map((hour) => hour.gust)),
    spread: Math.max(...hoursInDay.map((hour) => hour.gust - hour.knot)),
    dir: dominantDir(hoursInDay),
  }
}

// One level's view of a day: which lesson windows work, and the main reason when they do not.
export function levelDay(date: string, level: Level) {
  const windows = WINDOWS.map(([start, end]) => ({
    start,
    end,
    avg: Math.round(windowStats(date, start, end).avg),
    ok: fits(date, start, end, level),
  }))
  const tally: Record<HourFit, number> = { ok: 0, zayif: 0, sert: 0, tehlike: 0 }
  for (const hour of dayHours(date)) tally[hourFit(hour, level)] += 1
  const issue: HourFit =
    (["tehlike", "sert", "zayif"] as const).filter((key) => tally[key] > 0).sort((a, b) => tally[b] - tally[a])[0] ?? "ok"
  return { windows, ok: windows.some((item) => item.ok), issue }
}

type Slot = { date: string; start: number; end: number; kind: Kind; distance: number }

function candidates(student: Student, placed: Lesson[], closed: Set<string>, schoolDays: number[]) {
  const slots: Slot[] = []
  for (const date of WEEK) {
    if (closed.has(date)) continue
    if (!schoolDays.includes(weekdayId(date))) continue
    if (date < TODAY || date < student.arrive || date > student.leave) continue
    for (const [start, end] of WINDOWS) {
      if (!fits(date, start, end, student.level)) continue
      const used = placed.filter((lesson) => lesson.kind === "kite" && lesson.date === date && lesson.start === start).length
      if (used >= CAP) continue
      const distance = Math.abs(windowStats(date, start, end).avg - RULES[student.level].ideal)
      slots.push({ date, start, end, kind: "kite", distance })
    }
  }
  return slots
}

function pick(student: Student, placed: Lesson[], closed: Set<string>, schoolDays: number[]) {
  const all = candidates(student, placed, closed, schoolDays)
  const preferred = all.filter((slot) => slot.distance <= 4)
  const pool = preferred.length ? preferred : all
  if (pool.length) {
    pool.sort((a, b) => a.date.localeCompare(b.date) || a.distance - b.distance || a.start - b.start)
    const slot = pool[0]
    const skippedEarly = preferred.length > 0 && all.some((item) => item.date < slot.date)
    const reason = skippedEarly ? "Seviye için daha uygun rüzgar" : "Ayrılıştan önceki en erken uygun saat"
    return { slot, reason }
  }
  const light = WEEK.find(
    (date) =>
      !closed.has(date) &&
      schoolDays.includes(weekdayId(date)) &&
      date >= TODAY &&
      date >= student.arrive &&
      date <= student.leave &&
      avgKnot(date) < 12,
  )
  if (light) {
    return {
      slot: { date: light, start: 10, end: 13, kind: "wing" as const, distance: 99 },
      reason: "Kite için rüzgar yok",
    }
  }
  const anchor = student.leave > WEEK[6] ? WEEK[6] : student.leave < WEEK[0] ? WEEK[0] : student.leave
  return {
    slot: { date: anchor, start: 0, end: 0, kind: "kredi" as const, distance: 99 },
    reason: "Kalış bitmeden uygun rüzgar yok",
  }
}

function movedOffBadSlot(prev: Lesson, student: Student, closed: Set<string>) {
  if (prev.saved) return true
  if (prev.kind !== "kite") return true
  if (closed.has(prev.date)) return true
  return !fits(prev.date, prev.start, prev.end, student.level)
}

function makeLesson(student: Student, slot: Slot, prev: Lesson | undefined, reason: string, closed: Set<string>): Lesson {
  const changed = !!prev && (prev.date !== slot.date || prev.start !== slot.start || prev.kind !== slot.kind)
  const sameDay = !!prev && prev.kind === "kite" && prev.date === slot.date && slot.kind === "kite" && prev.start !== slot.start
  let status: Status = "onay"
  if (!prev && slot.kind === "kite") status = "planli"
  else if (sameDay) status = "planli"
  const nextReason = sameDay ? "Aynı gün, uygun saat" : reason
  return {
    id: `lesson-${student.id}`,
    studentId: student.id,
    date: slot.date,
    start: slot.start,
    end: slot.end,
    status,
    kind: slot.kind,
    from: changed && prev ? { date: prev.date, start: prev.start, end: prev.end } : undefined,
    reason: changed || !prev ? nextReason : prev?.reason,
    saved: prev ? movedOffBadSlot(prev, student, closed) : false,
  }
}

function distanceOf(date: string, start: number, end: number, level: Level) {
  return Math.abs(windowStats(date, start, end).avg - RULES[level].ideal)
}

function canKeep(lesson: Lesson, student: Student, closed: Set<string>, schoolDays: number[]) {
  return (
    lesson.kind === "kite" &&
    !closed.has(lesson.date) &&
    schoolDays.includes(weekdayId(lesson.date)) &&
    lesson.date >= TODAY &&
    lesson.date >= student.arrive &&
    lesson.date <= student.leave &&
    fits(lesson.date, lesson.start, lesson.end, student.level) &&
    distanceOf(lesson.date, lesson.start, lesson.end, student.level) <= 4
  )
}

export function reschedule(students: Student[], lessons: Lesson[], closedDays: string[], schoolDays: number[]) {
  const closed = new Set(closedDays)
  const kept: Lesson[] = []
  const redo: { student: Student; prev?: Lesson }[] = []
  const ordered = [...students].sort(
    (a, b) => a.leave.localeCompare(b.leave) || a.name.localeCompare(b.name, "tr"),
  )
  for (const student of ordered) {
    const prev = lessons.find((lesson) => lesson.studentId === student.id)
    if (prev && canKeep(prev, student, closed, schoolDays)) kept.push(prev)
    else redo.push({ student, prev })
  }
  const placed = [...kept]
  const created: Lesson[] = []
  for (const item of redo) {
    const choice = pick(item.student, placed, closed, schoolDays)
    const made = makeLesson(item.student, choice.slot, item.prev, choice.reason, closed)
    const lesson = item.prev && sameSpot(item.prev, made) ? item.prev : made
    placed.push(lesson)
    created.push(lesson)
  }
  return [...kept, ...created].sort(compareLessons)
}

function sameSpot(a: Lesson, b: Lesson) {
  return a.date === b.date && a.start === b.start && a.kind === b.kind
}

function compareLessons(a: Lesson, b: Lesson) {
  return a.date.localeCompare(b.date) || a.start - b.start || a.studentId.localeCompare(b.studentId)
}

export function initialLessons(students: Student[]) {
  return students.map((student) => {
    const seed = SEED[student.id]
    const date = seed?.[0] ?? (student.arrive > WEEK[6] ? WEEK[6] : student.arrive < WEEK[0] ? WEEK[0] : student.arrive)
    const start = seed?.[1] ?? 10
    const end = seed?.[2] ?? 13
    return {
      id: `lesson-${student.id}`,
      studentId: student.id,
      date,
      start,
      end,
      status: "planli" as const,
      kind: "kite" as const,
    }
  })
}

export function confirmPending(lessons: Lesson[]) {
  return lessons.map((lesson) => (lesson.status === "onay" ? { ...lesson, status: "planli" as const } : lesson))
}

export function lessonOk(lesson: Lesson, student: Student, closedDays: string[], schoolDays: number[]) {
  if (lesson.kind !== "kite") return true
  if (closedDays.includes(lesson.date)) return false
  if (!schoolDays.includes(weekdayId(lesson.date))) return false
  return fits(lesson.date, lesson.start, lesson.end, student.level)
}

export function statusLabel(lesson: Lesson, student: Student, closedDays: string[], schoolDays: number[]) {
  if (lesson.kind === "kredi") return lesson.status === "onay" ? "Sezon kredisi · onay bekliyor" : "Sezon kredisi"
  if (lesson.kind === "wing") return lesson.status === "onay" ? "Wing, SUP veya teori · onay bekliyor" : "Wing, SUP veya teori"
  if (!lessonOk(lesson, student, closedDays, schoolDays)) return "Uymuyor"
  if (lesson.status === "onay") return "Onay bekliyor"
  if (lesson.from && lesson.from.date === lesson.date) return "Aynı güne alındı"
  if (lesson.from) return "Onaylandı"
  return "Planlı"
}

export function slotShort(slot: Spot) {
  if (slot.kind === "kredi" || slot.end <= slot.start) return "Sezon kredisi"
  const time = `${weekdayShort(slot.date)} ${hh(slot.start)}:00`
  return slot.kind === "wing" ? `${time} wing/SUP` : time
}

export function slotWind(slot: Spot) {
  if (slot.kind !== "kite" || slot.end <= slot.start) return ""
  return `${Math.round(windowStats(slot.date, slot.start, slot.end).avg)} kn`
}

export function messageFor(student: Student, lesson: Lesson, closedDays: string[] = []) {
  const first = firstName(student)
  if (lesson.kind === "kredi") {
    return `Merhaba ${first}, bu kalışta uygun rüzgar kalmadı. Ders ücretini iade yerine gelecek sezon kredisi olarak tutabiliriz.`
  }
  const time = `${weekdayLong(lesson.date).toLocaleLowerCase("tr-TR")} ${hh(lesson.start)}:00–${hh(lesson.end)}:00`
  if (lesson.kind === "wing") {
    return `Merhaba ${first}, kite için rüzgar zayıf. ${time} arasında wing foil, SUP veya teori öneriyorum. Uygun musun?`
  }
  const stats = windowStats(lesson.date, lesson.start, lesson.end)
  const from = lesson.from && lesson.from.end > lesson.from.start ? lesson.from : undefined
  const oldFit = from ? fits(from.date, from.start, from.end, student.level) : false
  const dayClosed = !!from && closedDays.includes(from.date)
  const moved = !from
    ? ""
    : dayClosed
      ? `${weekdayLong(from.date).toLocaleLowerCase("tr-TR")} kapatıldı. `
      : `${weekdayLong(from.date).toLocaleLowerCase("tr-TR")} ${hh(from.start)}:00 ${oldFit ? "seviyen için zayıf" : "rüzgara uymuyor"}. `
  return `Merhaba ${first}, ${moved}${time} arası ${Math.round(stats.avg)} knot, ${dirPhrase(stats.dir)}. Uygun musun?`
}

export function waLink(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "")
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function moves(students: Student[], before: Lesson[], after: Lesson[], closedDays: string[] = []): Move[] {
  const rows: Move[] = []
  for (const lesson of after) {
    const student = students.find((item) => item.id === lesson.studentId)
    const prev = before.find((item) => item.studentId === lesson.studentId)
    if (!student || !prev || sameSpot(prev, lesson)) continue
    rows.push({ student, from: prev, to: lesson, message: messageFor(student, lesson, closedDays) })
  }
  return rows
}

export function outcome(students: Student[], lessons: Lesson[], closedDays: string[], schoolDays: number[]) {
  let rescued = 0
  let improved = 0
  let pending = 0
  let credits = 0
  let wings = 0
  let mismatched = 0
  for (const lesson of lessons) {
    const student = students.find((item) => item.id === lesson.studentId)
    if (!student) continue
    if (lesson.status === "onay") pending += 1
    if (lesson.kind === "kredi") credits += 1
    if (lesson.kind === "wing") wings += 1
    if (lesson.kind === "kite" && !lessonOk(lesson, student, closedDays, schoolDays)) mismatched += 1
    if (!lesson.from && !lesson.saved) continue
    if (lesson.saved) rescued += 1
    else if (lesson.from) improved += 1
  }
  return { rescued, improved, pending, credits, wings, mismatched, money: rescued * FEE }
}

export function banner(students: Student[], lessons: Lesson[], closedDays: string[], schoolDays: number[]) {
  const today = WEEK[0]
  const tomorrow = WEEK[1]
  const afternoon = fits(today, 14, 17, "baslangic")
  const morning = fits(today, 10, 13, "baslangic")
  const open = (date: string) => !closedDays.includes(date) && schoolDays.includes(weekdayId(date))
  let lead: string
  if (!open(today)) {
    lead = "Bugün kapalı."
  } else if (!morning && afternoon) {
    const stats = windowStats(today, 14, 17)
    lead = `Bugün 10:00–13:00 yetersiz. 14:00–17:00, ${Math.round(stats.avg)} knot, ${dirPhrase(stats.dir)}, başlangıç için uygun.`
  } else if (bestWindow(today, "baslangic")) {
    const slot = bestWindow(today, "baslangic")!
    const stats = windowStats(today, slot.start, slot.end)
    lead = `Bugün ${hh(slot.start)}:00–${hh(slot.end)}:00, ${Math.round(stats.avg)} knot, ${dirPhrase(stats.dir)}, başlangıç için uygun.`
  } else if (avgKnot(today) < 12) {
    lead = `Bugün ${knotRange(today)} knot. Kite için yetersiz.`
  } else {
    lead = "Bugün kite için uygun pencere yok."
  }

  const tomorrowAvg = knotRange(tomorrow)
  const tomorrowText = !open(tomorrow)
    ? "Yarın kapalı."
    : avgKnot(tomorrow) < 12
      ? `Yarın ${tomorrowAvg} knot, kite yok.`
      : bestWindow(tomorrow, "baslangic")
        ? `Yarın başlangıç için uygun.`
        : "Yarın kite için uygun değil."

  const next = WEEK.slice(2)
    .filter(open)
    .map((date) => ({ date, slot: bestWindow(date, "baslangic") }))
    .find((item) => item.slot)
  const nextText = next?.slot
    ? `Sonraki temiz pencere ${weekdayLong(next.date).toLocaleLowerCase("tr-TR")} ${hh(next.slot.start)}:00–${hh(next.slot.end)}:00, ${Math.round(windowStats(next.date, next.slot.start, next.slot.end).avg)} knot.`
    : ""

  const result = outcome(students, lessons, closedDays, schoolDays)
  const done = [
    result.rescued ? `${result.rescued} ders kurtarıldı` : "",
    result.improved ? `${result.improved} ders daha iyi rüzgara alındı` : "",
    result.pending ? `${result.pending} öğrenci onay bekliyor` : result.rescued ? "Hepsi onaylı" : "",
  ].filter(Boolean)
  const tail = result.mismatched > 0
    ? `${result.mismatched} ders bu şartlara uymuyor.`
    : done.length
      ? `${done.join(". ")}.`
      : "Bu haftanın dersleri rüzgara uygun."

  return { lead, rest: [tomorrowText, nextText, tail].filter(Boolean).join(" ") }
}

export function resultSentence(students: Student[], lessons: Lesson[], closedDays: string[], schoolDays: number[]) {
  const result = outcome(students, lessons, closedDays, schoolDays)
  const parts: string[] = []
  if (result.rescued) parts.push(`${result.rescued} ders kurtarıldı, ${tl(result.money)} iade önlendi.`)
  if (result.improved) parts.push(`${result.improved} ders daha iyi rüzgara alındı.`)
  if (result.pending) parts.push(`${result.pending} öğrenci onay bekliyor.`)
  if (result.credits) parts.push(`${result.credits} kişiye sezon kredisi önerildi.`)
  if (result.wings) parts.push(`${result.wings} kişiye wing, SUP veya teori önerildi.`)
  if (!parts.length) return "Yer değiştirecek ders yoktu."
  return parts.join(" ")
}

function firstName(student: Student) {
  return student.name.split(" ")[0]
}

function moveLine(move: Move) {
  const wind = slotWind(move.to)
  return `${firstName(move.student)}: ${slotShort(move.from)} → ${slotShort(move.to)}${wind ? ` · ${wind}` : ""}`
}

export function brief(school: School, students: Student[], lessons: Lesson[], closedDays: string[]): Message {
  const text = banner(students, lessons, closedDays, school.days)
  const next = reschedule(students, lessons, closedDays, school.days)
  const count = moves(students, lessons, next, closedDays).length
  const ask = count
    ? `${count} dersi öğrencilerin ayrılışından önceki uygun saate alabilirim. Onaylarsan onlara ben yazarım. Son karar sende.`
    : ""
  return {
    id: "brief",
    role: "assistant",
    at: "07:00",
    text: [`Günaydın ${school.instructor}. Akyaka tahmini geldi.`, `*${text.lead}*`, text.rest, ask].filter(Boolean).join("\n\n"),
    buttons: count ? ["Planı onayla", "Değişiklikleri gör", "Haftanın rüzgarı"] : ["Haftanın rüzgarı"],
  }
}

export function boot(school: School, students: Student[]): State {
  const lessons = initialLessons(students)
  return { school, students, lessons, closedDays: [], messages: [brief(school, students, lessons, [])] }
}

function norm(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
}

const DAY_KEYS: [string, string][] = [
  ["pazartesi", WEEK[0]],
  ["persembe", WEEK[3]],
  ["carsamba", WEEK[2]],
  ["cumartesi", WEEK[5]],
  ["cuma", WEEK[4]],
  ["sali", WEEK[1]],
  ["pazar", WEEK[6]],
  ["bugun", WEEK[0]],
  ["yarin", WEEK[1]],
  ["pzt", WEEK[0]],
  ["per", WEEK[3]],
  ["car", WEEK[2]],
  ["cmt", WEEK[5]],
  ["sal", WEEK[1]],
]

function findDays(value: string) {
  let rest = norm(value)
  const found: string[] = []
  const keys = [...DAY_KEYS].sort((a, b) => b[0].length - a[0].length)
  for (const [key, date] of keys) {
    if (!rest.includes(key)) continue
    if (!found.includes(date)) found.push(date)
    rest = rest.split(key).join(" ")
  }
  return found.sort()
}

function dayNames(dates: string[]) {
  const names = dates.map(dayTitle)
  if (names.length < 2) return names.join("")
  return `${names.slice(0, -1).join(", ")} ve ${names[names.length - 1]}`
}

// What the assistant would do with the plan as it stands: the moves it proposes, ready to approve.
function proposal(lead: string, state: State, closedDays: string[]): Turn {
  const next = reschedule(state.students, state.lessons, closedDays, state.school.days)
  const diff = moves(state.students, state.lessons, next, closedDays)
  if (!diff.length) return { text: `${lead} Taşınacak ders yok.`.trim() }
  return {
    text: `${lead} ${diff.length} ders taşınmalı. Onaylarsan öğrencilere ben yazarım.`.trim(),
    lines: diff.map(moveLine),
    buttons: ["Planı onayla"],
  }
}

// The assistant's side of the WhatsApp chat: one teacher message in, one reply out.
export function interpret(text: string, state: State): Turn {
  const value = norm(text)
  const days = findDays(value)
  const { students, lessons, closedDays, school } = state
  const waiting = lessons.filter((lesson) => lesson.status === "onay")

  if (value.includes("bekl") || (value.includes("kim") && value.includes("onay"))) {
    if (!waiting.length) return { text: "Onay bekleyen öğrenci yok." }
    return {
      text: `${waiting.length} öğrenci yeni saatini henüz onaylamadı.`,
      lines: waiting.map((lesson) => {
        const student = students.find((item) => item.id === lesson.studentId)
        return `${student?.name ?? "Öğrenci"} · ${slotShort(lesson)}`
      }),
      buttons: ["Hepsi onayladı"],
    }
  }

  if (/(hepsi|herkes|tumu).*onay/.test(value) || value.includes("onaylandi")) {
    if (!waiting.length) return { text: "Onay bekleyen öğrenci yok." }
    return { text: `${waiting.length} onay işlendi. Dersler kesinleşti.`, lessons: confirmPending(lessons) }
  }

  if (days.length && /(^|\s)ac(\s|$)|acik|acalim|kalsin/.test(value)) {
    const reopened = days.filter((date) => closedDays.includes(date))
    if (!reopened.length) return { text: `${dayNames(days)} zaten açık.` }
    const left = closedDays.filter((date) => !reopened.includes(date))
    return { ...proposal(`${dayNames(reopened)} tekrar açık.`, state, left), closedDays: left }
  }

  if (/(kapat|iptal|musait degil|uygun degil|ders yok)/.test(value)) {
    if (!days.length) return { text: "Hangi gün kapansın? Örnek: yarını kapat, salı ve çarşambayı kapat." }
    const closed = [...new Set([...closedDays, ...days])].sort()
    const turn = proposal(`${dayNames(days)} kapatıldı.`, state, closed)
    const undo = days.length === 1 ? [`${weekdayLong(days[0])} kalsın`] : []
    return { ...turn, closedDays: closed, buttons: [...(turn.buttons ?? []), ...undo] }
  }

  if (/(onay|tamam|evet)/.test(value)) {
    const next = reschedule(students, lessons, closedDays, school.days)
    if (!moves(students, lessons, next, closedDays).length) {
      return { text: "Onaylanacak değişiklik yok. Takvim rüzgara uygun." }
    }
    return {
      text: `Plan onaylandı. ${resultSentence(students, next, closedDays, school.days)} Öğrencilere yeni saatlerini yazdım.`,
      lessons: next,
      buttons: next.some((lesson) => lesson.status === "onay") ? ["Kim onay bekliyor?"] : undefined,
    }
  }

  if (/(degisiklik|detay|diz|planla|tasi|oneri)/.test(value)) {
    return proposal("", state, closedDays)
  }

  if (/(iade|risk|kredi)/.test(value) && !value.includes("olmazsa")) {
    const lines = students.flatMap((student) => {
      const lesson = lessons.find((item) => item.studentId === student.id)
      const soon = student.leave <= "2026-12-18"
      const credit = lesson?.kind === "kredi"
      const lastDay = lesson?.kind === "kite" && lesson.date === student.leave
      if (!soon && !credit && !lastDay) return []
      return [`${student.name} · ayrılış ${shortDate(student.leave)} · ${lesson ? slotShort(lesson) : "ders yok"}`]
    })
    return {
      text: lines.length
        ? "Bu öğrencilerin ayrılışı yakın. Ders o tarihten önceye alınmazsa ücret iade edilir. Kalış yetmezse sezon kredisi önerilir."
        : "Bu hafta ayrılışı yaklaşan ve dersi açıkta kalan öğrenci yok.",
      lines,
    }
  }

  if (value.includes("olmazsa") || /(wing|sup|teori|hafif)/.test(value)) {
    return {
      text: "Kite penceresi kalmazsa iki yol var. Hafif günde wing foil, SUP veya teori. Kalış yetmezse gelecek sezon kredisi. İkisi de iadenin yerine geçer.",
      lines: [
        "Salı ve pazar hafif. Wing, SUP veya teori önerilir.",
        "Çarşamba karadan ve sert. Kite yok.",
        "Uygun gün kalmayan öğrenciye sezon kredisi önerilir.",
      ],
    }
  }

  if (/(ruzgar|tahmin|yarin|bugun|hafta|hava)/.test(value)) {
    const summary = banner(students, lessons, closedDays, school.days)
    return {
      text: `${summary.lead} ${summary.rest}`,
      lines: WEEK.map((date) => {
        const info = headline(date)
        const closed = closedDays.includes(date)
        const dot = closed ? "⚪" : info.tone === "good" ? "🟢" : info.tone === "bad" ? "🔴" : "🟡"
        return `${dot} ${weekdayShort(date)} ${parseISO(date).getUTCDate()}: ${closed ? "kapalı" : info.text}`
      }),
    }
  }

  return {
    text: "Rüzgarı okur, saati öneririm. Son karar sende. Şunları yazabilirsin:",
    lines: ["Yarının rüzgarı", "Yarını kapat", "Kim onay bekliyor", "İade riski kimde", "Rüzgar olmazsa ne olur"],
  }
}
