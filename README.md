<p align="center">
  <img src="docs/logo.svg" alt="esin" width="220">
</p>

<p align="center">
  <b>The wind-aware lesson assistant for kitesurf schools.</b><br>
  Esin reads the wind, moves every lesson to a slot that works before the student leaves town,<br>
  and writes the WhatsApp messages. The instructor approves with one tap.
</p>

<p align="center">
  <a href="https://ckproduces.github.io/esin/"><b>Open the app →</b></a>
</p>

![Plan screen](docs/plan.jpg)

This repository is the MVP, built around a kite school in Akyaka, Muğla. The interface is in Turkish.

## The problem

Kite lessons depend entirely on the wind. In a small school the owner is also the instructor, and spends the day on the water.

When the wind doesn't come, lessons are cancelled and the instructor has to agree a new day with around 20 students, one WhatsApp chat at a time. Visitors stay in Akyaka for 5 to 7 days. A lesson that can't be moved inside that stay becomes a refund, and often a lost customer.

Large operators have office staff for this. A one-instructor school doesn't. What stands in the way is time: the instructor is in the water and can't look at a phone.

## What Esin does

1. **Reads the hourly forecast**: wind speed, gusts and direction relative to the shore.
2. **Works out which lesson windows are rideable for each level.** A beginner needs steady 12–18 knots that doesn't blow offshore; an advanced rider can take more.
3. **Finds the lessons that no longer fit** and moves each one to the earliest suitable window before that student's departure date.
4. **Offers something better than a refund** when no kite window is left: wing foil, SUP or a theory session on a light-wind day, or lesson credit for next season.
5. **Writes the WhatsApp message for every affected student**, for example *"Merhaba Ayşe, salı 10:00 rüzgara uymuyor. Perşembe 14:00–17:00 arası 16 knot, yandan. Uygun musun?"*
6. **Leaves the last word with the instructor.** They approve the plan with one tap and can close any day they don't trust, because they know the local wind better than a forecast does. The plan recalculates around them.

The instructor's morning goes from an hour of chats to one line: *7 lessons rescued, 14,000 TL in refunds avoided, 6 students still to confirm.*

Esin is not a booking screen or a customer tracker. The student list is only an input. The product is the decision.

## What's in the MVP

### Plan

- Today's wind decision as the headline, with a single **Planı onayla** button.
- Lessons rescued, refunds avoided and confirmations pending.
- A seven-day strip with sky, wind direction, hourly bars and the lessons on each day.
- Every proposed change with the message that goes to the student. Once approved, each message opens in WhatsApp with one click, ready to send.

### Day analysis

Tap any day to see why it does or doesn't work.

![Day analysis](docs/analysis.jpg)

- **Hourly chart** with the wind and gusts for each hour, the wind band for the selected level, and whether each lesson window is rideable. Switch between beginner, intermediate and advanced to see the day through each level's rules.
- **Direction** drawn against the shoreline, so offshore wind is obvious at a glance.
- **Strength** as a windsock that hangs in light wind and stands straight in strong wind.
- **Weather**: sky, air temperature, wave height and sea temperature.

### WhatsApp

The instructor's chat with the assistant, laid out as it appears on their phone.

![WhatsApp screen](docs/whatsapp.jpg)

A morning brief arrives with reply buttons. From there the instructor can:

| They write | Esin does |
|---|---|
| Planı onayla | Applies the proposed moves and reports the result |
| Yarını kapat / Perşembeyi kapat | Closes the day and proposes new slots for its lessons |
| Perşembe kalsın | Reopens the day |
| Kim onay bekliyor? | Lists students who haven't confirmed their new slot |
| İade riski kimde? | Lists students whose departure is close |
| Haftanın rüzgarı | Gives the week's verdict day by day |

The chat and the Plan screen share the same state: a day closed in the chat is closed on the plan.

### Scope

The MVP runs on one built-in week for Akyaka (14–20 December 2026): an hourly forecast and eight students with their levels and stay dates. It is a single-page app with no backend; the plan is kept in the browser.

## The rules

| Level | Wind | Gust above average | Offshore wind |
|---|---|---|---|
| Beginner | 12–18 kn | up to 5 kn | no |
| Intermediate | 14–22 kn | up to 7 kn | no |
| Advanced | 16–28 kn | up to 8 kn | allowed |

- A lesson is three hours, in one of two windows: 10:00–13:00 or 14:00–17:00.
- At most four students share a window.
- A lesson only moves to a day inside the student's stay, on a day the school is open.
- A move within the same day is applied straight away. A move to another day waits for the student's confirmation.
- Students who leave soonest are placed first.
- Refunds avoided are counted at 2,000 TL per rescued lesson.

The scheduling logic lives in [`src/model.ts`](src/model.ts).

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints. `npm run build` type-checks and builds for production.

Every push to `main` is built and published to [ckproduces.github.io/esin](https://ckproduces.github.io/esin/) by the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Built with React 19, TypeScript and Vite.

## Where it goes next

- **Live forecast** from [Open-Meteo](https://open-meteo.com), which needs no API key.
- **WhatsApp Business Platform connection**, so students sign up by message with their level and stay dates, and the assistant sends and receives on its own number.
- **Other weather-dependent businesses.** The same engine fits surf schools in Alaçatı and Gökçeada, paragliding in Ölüdeniz, diving and sailing schools, and balloon operators in Cappadocia.
- **Pricing**: a small fee per lesson, covered many times over by the refunds a school stops paying.

## What we are validating

The riskiest assumption is that schools lose real money to cancellations and are comfortable with an assistant writing to their customers. The questions we are asking school owners:

- How many lessons did you cancel for wind last season?
- How many of those could you not reschedule, and refunded?
- What does your morning look like on a cancellation day?
