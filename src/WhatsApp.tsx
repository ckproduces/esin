import { useEffect, useRef, useState, type FormEvent } from "react"
import { Mascot } from "./Mascot"
import { clock, type Message } from "./model"

const TRY = ["Planı onayla", "Yarını kapat", "Kim onay bekliyor?", "İade riski kimde?", "Rüzgar olmazsa ne olur?"]

export function WhatsApp({
  messages,
  thinking,
  onSend,
}: {
  messages: Message[]
  thinking: boolean
  onSend: (text: string) => void
}) {
  const [text, setText] = useState("")
  const thread = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = thread.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, thinking])

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!text.trim() || thinking) return
    onSend(text)
    setText("")
  }

  return (
    <div className="wa-stage">
      <section className="wa-copy" aria-labelledby="wa-title">
        <p className="eyebrow">Eğitmen · WhatsApp</p>
        <h1 id="wa-title">
          Eğitmen suda.
          <em>Asistan WhatsApp’ta.</em>
        </h1>
        <p className="lede">
          Sabah tek mesaj gelir. Eğitmen tek dokunuşla onaylar, bir günü kapatır ya da rüzgarı sorar. Plan ekranı aynı anda güncellenir.
        </p>
        <p className="try-label">Dene</p>
        <div className="try">
          {TRY.map((item) => (
            <button key={item} type="button" className="btn btn-sm" disabled={thinking} onClick={() => onSend(item)}>
              {item}
            </button>
          ))}
        </div>
      </section>

      <div className="phone-wrap">
        <Mascot className="phone-peek" mood={thinking ? "blow" : "happy"} size={84} />
        <div className="phone">
        <section className="wa" aria-label="WhatsApp sohbeti: Esin Asistan">
          <div className="wa-status" aria-hidden="true">
            <span>{clock()}</span>
            <svg viewBox="0 0 26 12" width="26" height="12">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.6" />
              <rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor" />
              <rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" opacity="0.6" />
            </svg>
          </div>
          <header className="wa-head">
            <a className="wa-icon" href="#plan" aria-label="Plana dön">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <span className="wa-avatar" aria-hidden="true">
              <Mascot size={30} />
            </span>
            <div className="wa-who">
              <strong>Esin Asistan</strong>
              <span>{thinking ? "yazıyor…" : "çevrimiçi"}</span>
            </div>
            <span className="wa-tools" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="21" height="21">
                <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h8A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 4 16.5zM15 10.5l5-3v9l-5-3z" fill="currentColor" />
              </svg>
              <svg viewBox="0 0 24 24" width="19" height="19">
                <path d="M7 3.5 9.5 4l1 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1 .5 2.5c.2 1.4-.8 2.5-2.2 2.5C10.9 19.5 4.5 13.1 4.5 5.7 4.5 4.3 5.6 3.3 7 3.5z" fill="currentColor" />
              </svg>
              <svg viewBox="0 0 24 24" width="20" height="20">
                <circle cx="12" cy="5.5" r="1.8" fill="currentColor" />
                <circle cx="12" cy="12" r="1.8" fill="currentColor" />
                <circle cx="12" cy="18.5" r="1.8" fill="currentColor" />
              </svg>
            </span>
          </header>

          <div className="wa-thread" ref={thread} role="log" aria-live="polite" aria-label="Mesajlar">
            <p className="wa-day">Bugün</p>
            <p className="wa-note">Esin Asistan bir işletme hesabı.</p>
            {messages.map((message) => {
              const mine = message.role === "user"
              const body = [message.text, ...(message.lines ?? []).map(bullet)].join("\n")
              return (
                <div key={message.id} className={mine ? "wa-row user" : "wa-row bot"}>
                  <div className="wa-bubble">
                    <span className="sr-only">{mine ? "Sen: " : "Esin: "}</span>
                    {rich(body)}
                    <span className="wa-meta">
                      {message.at}
                      {mine && (
                        <svg viewBox="0 0 16 11" width="16" height="11" aria-hidden="true">
                          <path d="M1 6l3 3 6-8M7 8.2l.8.8 6-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                  </div>
                  {message.buttons && message.buttons.length > 0 && (
                    <div className="wa-buttons">
                      {message.buttons.map((label) => (
                        <button key={label} type="button" disabled={thinking} onClick={() => onSend(label)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
            {thinking && (
              <div className="wa-row bot">
                <div className="wa-bubble wa-typing" aria-label="Esin yazıyor">
                  <i /><i /><i />
                </div>
              </div>
            )}
          </div>

          <form className="wa-input" onSubmit={submit}>
            <div className="wa-field">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8.5 14.5c.8 1.2 2 1.8 3.5 1.8s2.7-.6 3.5-1.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="9" cy="10" r="1.1" fill="currentColor" />
                <circle cx="15" cy="10" r="1.1" fill="currentColor" />
              </svg>
              <label className="sr-only" htmlFor="wa-text">Mesaj</label>
              <input
                id="wa-text"
                value={text}
                placeholder="Mesaj"
                autoComplete="off"
                onChange={(event) => setText(event.target.value)}
              />
            </div>
            <button type="submit" className="wa-send" aria-label="Gönder" disabled={thinking || !text.trim()}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 12 20 4l-4 16-4-6z" fill="currentColor" />
              </svg>
            </button>
          </form>
        </section>
        </div>
      </div>
    </div>
  )
}

// Lines that already open with a status dot keep it as their bullet.
function bullet(line: string) {
  return /^\p{Extended_Pictographic}/u.test(line) ? line : `• ${line}`
}

// WhatsApp-style *bold*.
function rich(text: string) {
  return text.split(/(\*[^*\n]+\*)/g).map((part, index) =>
    part.length > 2 && part.startsWith("*") && part.endsWith("*") ? <strong key={index}>{part.slice(1, -1)}</strong> : part,
  )
}
