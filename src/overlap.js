// Works out which office hours two time zones share. Pure functions, unit tested.

const DAY = 24 * 60
const CELL = 15
const CELLS = DAY / CELL

export function offsetMinutes(timeZone, instant) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric',
    }).formatToParts(instant).map((part) => [part.type, Number(part.value)]),
  )
  const local = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute)
  return Math.round((local - instant.getTime()) / 60_000)
}

// Turns [false, true, true, false] into [{ start, end }] in minutes.
function toRanges(cells) {
  const ranges = []
  cells.forEach((on, i) => {
    if (!on) return
    const last = ranges.at(-1)
    if (last?.end === i * CELL) last.end += CELL
    else ranges.push({ start: i * CELL, end: (i + 1) * CELL })
  })
  return ranges
}

// All ranges are in the visitor's local time.
export function compareDays(visitorZone, workday, instant = new Date()) {
  const shift = offsetMinutes(workday.timeZone, instant) - offsetMinutes(visitorZone, instant)
  const isWork = (minute) => {
    const time = ((minute % DAY) + DAY) % DAY
    return time >= workday.start * 60 && time < workday.end * 60
  }
  const minutes = Array.from({ length: CELLS }, (_, i) => i * CELL)
  const yours = minutes.map(isWork)
  const mine = minutes.map((minute) => isWork(minute + shift))
  const shared = toRanges(yours.map((on, i) => on && mine[i]))
  return {
    yours: toRanges(yours),
    mine: toRanges(mine),
    shared,
    sharedMinutes: shared.reduce((sum, r) => sum + r.end - r.start, 0),
  }
}

export function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

export function formatHours(minutes) {
  const hours = minutes / 60
  return `${Number(hours.toFixed(2))} ${hours === 1 ? 'hour' : 'hours'}`
}
