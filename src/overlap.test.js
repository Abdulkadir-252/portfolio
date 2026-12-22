import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { compareDays, formatHours, formatMinutes, offsetMinutes } from './overlap.js'
import { profile, projects, workday } from './content.js'

const winter = new Date('2026-12-22T10:00:00Z')
const summer = new Date('2026-07-01T10:00:00Z')

describe('compareDays', () => {
  it('shares the whole day in the same zone', () => {
    expect(compareDays('Europe/Istanbul', workday, winter).sharedMinutes).toBe(540)
  })
  it('follows daylight saving', () => {
    expect(compareDays('Europe/Berlin', workday, winter).shared).toEqual([{ start: 540, end: 960 }])
    expect(compareDays('Europe/Berlin', workday, summer).shared).toEqual([{ start: 540, end: 1020 }])
  })
  it('handles half-hour zones', () => {
    expect(compareDays('Asia/Kolkata', workday, winter).shared).toEqual([{ start: 690, end: 1080 }])
  })
  it('splits a day that crosses midnight and finds no overlap', () => {
    const result = compareDays('America/Los_Angeles', workday, winter)
    expect(result.mine).toEqual([{ start: 0, end: 420 }, { start: 1320, end: 1440 }])
    expect(result.shared).toEqual([])
  })
})

it('reads zone offsets', () => {
  expect(offsetMinutes('Europe/Istanbul', winter)).toBe(180)
  expect(offsetMinutes('America/New_York', winter)).toBe(-300)
})

it('formats times', () => {
  expect(formatMinutes(570)).toBe('09:30')
  expect(formatHours(60)).toBe('1 hour')
  expect(formatHours(390)).toBe('6.5 hours')
})

it('has a picture for every project and only https links', () => {
  projects.forEach((p) => expect(existsSync(`public/${p.image}`)).toBe(true))
  const links = [profile.linkedin, profile.github, ...projects.flatMap((p) => [p.demo, p.code])]
  links.filter(Boolean).forEach((link) => expect(link).toMatch(/^https:\/\//))
})
