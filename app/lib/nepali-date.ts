// Baisakh 1 start dates in AD (as [adYear, adMonthIndex0, adDay])
const BS_YEAR_START: Record<number, [number, number, number]> = {
  2078: [2021, 3, 14],
  2079: [2022, 3, 14],
  2080: [2023, 3, 14],
  2081: [2024, 3, 13],
  2082: [2025, 3, 14],
  2083: [2026, 3, 14],
  2084: [2027, 3, 14],
  2085: [2028, 3, 12],
}

// Days in each BS month (Baisakh through Chaitra), must sum to 365 or 366
const BS_MONTH_DAYS: Record<number, number[]> = {
  2078: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 365
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 365
  2080: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 365
  2081: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 365
  2082: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 365
  2083: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 365
  2084: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 365
  2085: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30], // 365
}

export interface BSDate {
  year: number
  month: number // 0-indexed (0 = Baisakh)
  day: number   // 1-indexed
}

export function adToBS(adDate: Date): BSDate | null {
  const years = Object.keys(BS_YEAR_START).map(Number).sort((a, b) => a - b)

  let bsYear: number | null = null
  for (const y of years) {
    const [ay, am, ad] = BS_YEAR_START[y]
    const start = new Date(ay, am, ad)
    if (adDate >= start) {
      bsYear = y
    } else {
      break
    }
  }

  if (bsYear === null || !BS_MONTH_DAYS[bsYear]) return null

  const [ay, am, ad] = BS_YEAR_START[bsYear]
  const start = new Date(ay, am, ad)
  const msPerDay = 86400000
  const daysElapsed = Math.floor((adDate.getTime() - start.getTime()) / msPerDay)

  const monthDays = BS_MONTH_DAYS[bsYear]
  let remaining = daysElapsed
  let monthIndex = 0
  while (monthIndex < 12 && remaining >= monthDays[monthIndex]) {
    remaining -= monthDays[monthIndex]
    monthIndex++
  }

  return { year: bsYear, month: monthIndex, day: remaining + 1 }
}
