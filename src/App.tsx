import { useEffect, useRef, useState } from "react"
import { Logo } from "./Mascot"
import { Plan } from "./Plan"
import { WhatsApp } from "./WhatsApp"
import {
  SAMPLE_SCHOOL,
  SAMPLE_STUDENTS,
  boot,
  clock,
  dayTitle,
  interpret,
  moves,
  reschedule,
  resultSentence,
  uid,
  type Message,
  type State,
} from "./model"

const KEY = "esinti-v2"
type View = "plan" | "whatsapp"

function load(): State {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null") as State | null
    if (data?.school?.name && Array.isArray(data.students) && Array.isArray(data.lessons) && Array.isArray(data.messages)) {
      return data
    }
  } catch {
    // fall through to a fresh week
  }
  return boot(SAMPLE_SCHOOL, SAMPLE_STUDENTS)
}

function viewFromHash(): View {
  return window.location.hash === "#whatsapp" ? "whatsapp" : "plan"
}

function reply(text: string, buttons?: string[]): Message {
  return { id: uid(), role: "assistant", text, buttons, at: clock() }
}

export function App() {
  const [state, setState] = useState<State>(load)
  const [view, setView] = useState<View>(viewFromHash)
  const [thinking, setThinking] = useState(false)
  const [live, setLive] = useState("")
  const timer = useRef(0)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    const onHash = () => setView(viewFromHash())
    window.addEventListener("hashchange", onHash)
    return () => {
      window.removeEventListener("hashchange", onHash)
      window.clearTimeout(timer.current)
    }
  }, [])

  function approve() {
    setState((current) => {
      const lessons = reschedule(current.students, current.lessons, current.closedDays, current.school.days)
      if (!moves(current.students, current.lessons, lessons, current.closedDays).length) return current
      const result = resultSentence(current.students, lessons, current.closedDays, current.school.days)
      return { ...current, lessons, messages: [...current.messages, reply(`Plan panelden onaylandı. ${result}`)] }
    })
    setLive("Plan onaylandı.")
  }

  function toggleDay(date: string) {
    setState((current) => {
      const wasClosed = current.closedDays.includes(date)
      const closedDays = wasClosed ? current.closedDays.filter((item) => item !== date) : [...current.closedDays, date].sort()
      const next = reschedule(current.students, current.lessons, closedDays, current.school.days)
      const count = moves(current.students, current.lessons, next, closedDays).length
      const text = `${dayTitle(date)} panelden ${wasClosed ? "açıldı" : "kapatıldı"}.${count ? ` ${count} ders taşınmalı.` : ""}`
      return {
        ...current,
        closedDays,
        messages: [...current.messages, reply(text, count ? ["Planı onayla", "Değişiklikleri gör"] : undefined)],
      }
    })
    setLive(`${dayTitle(date)} güncellendi.`)
  }

  function confirm(lessonId: string) {
    setState((current) => ({
      ...current,
      lessons: current.lessons.map((lesson) => (lesson.id === lessonId ? { ...lesson, status: "planli" } : lesson)),
    }))
    setLive("Onay işlendi.")
  }

  function send(text: string) {
    const clean = text.trim()
    if (!clean || thinking) return
    setThinking(true)
    setState((current) => ({
      ...current,
      messages: [...current.messages, { id: uid(), role: "user", text: clean, at: clock() }],
    }))
    timer.current = window.setTimeout(() => {
      setState((current) => {
        const turn = interpret(clean, current)
        return {
          ...current,
          lessons: turn.lessons ?? current.lessons,
          closedDays: turn.closedDays ?? current.closedDays,
          messages: [...current.messages, { ...reply(turn.text, turn.buttons), lines: turn.lines }],
        }
      })
      setThinking(false)
    }, 800)
  }

  function reset() {
    window.clearTimeout(timer.current)
    setThinking(false)
    setState(boot(SAMPLE_SCHOOL, SAMPLE_STUDENTS))
    setLive("Hafta baştan açıldı.")
  }

  return (
    <div className={`app view-${view}`}>
      <a
        className="skip"
        href="#icerik"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById("icerik")?.focus()
        }}
      >
        İçeriğe geç
      </a>
      <div className="sr-only" aria-live="polite">{live}</div>
      <header className="top">
        <a className="brand" href="#plan">
          <Logo height={34} />
          <span className="brand-sub">{state.school.name}</span>
        </a>
        <nav className="tabs" aria-label="Bölümler">
          <a href="#plan" aria-current={view === "plan" ? "page" : undefined}>Plan</a>
          <a href="#whatsapp" aria-current={view === "whatsapp" ? "page" : undefined}>WhatsApp</a>
        </nav>
        <button type="button" className="link" onClick={reset}>Baştan başlat</button>
      </header>
      <main id="icerik" tabIndex={-1}>
        {view === "plan" ? (
          <Plan
            school={state.school}
            students={state.students}
            lessons={state.lessons}
            closedDays={state.closedDays}
            onApprove={approve}
            onToggleDay={toggleDay}
            onConfirm={confirm}
          />
        ) : (
          <WhatsApp messages={state.messages} thinking={thinking} onSend={send} />
        )}
      </main>
    </div>
  )
}
