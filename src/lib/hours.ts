import { hhmmToMinutes, minutesToHHMM, WEEKDAYS } from './format'
import type { WorkingHours } from './types'

export const DAY_END = 24 * 60

// El fin se guarda como minutos hasta 1440; en el input "00:00" significa medianoche.
export const endToHHMM = (m: number) => minutesToHHMM(m % DAY_END)
export const hhmmToEnd = (v: string) => hhmmToMinutes(v) || DAY_END

/** Devuelve un mensaje legible si alguna franja es inválida o se solapa con otra del mismo día. */
export function hoursError(hours: WorkingHours[]): string | null {
  for (const d of [1, 2, 3, 4, 5, 6, 0]) {
    const day = hours.filter((h) => h.weekday === d).sort((a, b) => a.start_min - b.start_min)
    for (const [i, h] of day.entries()) {
      const range = `${minutesToHHMM(h.start_min)}–${endToHHMM(h.end_min)}`
      if (h.start_min >= h.end_min) return `${WEEKDAYS[d]}: la franja ${range} termina antes de empezar.`
      const prev = day[i - 1]
      if (prev && h.start_min < prev.end_min) {
        return `${WEEKDAYS[d]}: las franjas ${minutesToHHMM(prev.start_min)}–${endToHHMM(prev.end_min)} y ${range} se solapan.`
      }
    }
  }
  return null
}
