import { useEffect, useState } from 'react'
import { workday } from './content.js'
import { compareDays, formatHours, formatMinutes } from './overlap.js'

const ZONES = [
  ['America/Los_Angeles', 'Los Angeles'],
  ['America/New_York', 'New York'],
  ['Europe/London', 'London'],
  ['Europe/Berlin', 'Berlin'],
  ['Europe/Istanbul', 'Istanbul and Ankara'],
  ['Africa/Nairobi', 'Nairobi and Mogadishu'],
  ['Asia/Dubai', 'Dubai'],
  ['Asia/Kolkata', 'Mumbai and Delhi'],
  ['Asia/Singapore', 'Singapore'],
  ['Australia/Sydney', 'Sydney'],
]

const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone
const options = ZONES.some(([id]) => id === visitorZone)
  ? ZONES
  : [[visitorZone, `Your time zone (${visitorZone.split('/').at(-1).replaceAll('_', ' ')})`], ...ZONES]

const place = ({ start, end }) => ({ left: `${start / 14.4}%`, width: `${(end - start) / 14.4}%` })

function useMinuteClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(timer)
  }, [])
  return now
}

export default function WorkingHours() {
  const [zone, setZone] = useState(visitorZone)
  const now = useMinuteClock()
  const { yours, mine, shared, sharedMinutes } = compareDays(zone, workday, now)
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: workday.timeZone, hour: '2-digit', minute: '2-digit' })

  return (
    <section id="hours" className="hours" aria-labelledby="hours-title">
      <h2 id="hours-title">
        {sharedMinutes > 0 ? `We’d share ${formatHours(sharedMinutes)} a day` : 'We’d work at different times'}
      </h2>
      <p className="hours-detail" aria-live="polite">
        {sharedMinutes > 0
          ? `That’s ${shared.map((r) => `${formatMinutes(r.start)}–${formatMinutes(r.end)}`).join(' and ')} on your clock.`
          : 'Our office hours don’t meet, so we’d use messages and agree a time for calls.'}
        {' '}It’s {clock.format(now)} in Ankara now.
      </p>
      <label className="zone">
        Where are you?{' '}
        <select value={zone} onChange={(event) => setZone(event.target.value)}>
          {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>

      <div className="timeline" aria-hidden="true">
        <div className="timeline-hours">
          {[0, 6, 12, 18, 24].map((hour) => (
            <span key={hour} style={{ left: `${(hour / 24) * 100}%` }}>{formatMinutes(hour * 60)}</span>
          ))}
        </div>
        <div className="timeline-body">
          {shared.map((r) => <div key={r.start} className="shared" style={place(r)} />)}
          <Row label="Your day" ranges={yours} />
          <Row label="My day" ranges={mine} />
        </div>
      </div>
    </section>
  )
}

function Row({ label, ranges }) {
  const longest = [...ranges].sort((a, b) => b.end - b.start - (a.end - a.start))[0]
  return (
    <div className="row">
      {ranges.map((r) => <div key={r.start} className="bar" style={place(r)}>{r === longest && label}</div>)}
    </div>
  )
}
