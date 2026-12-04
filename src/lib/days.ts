import { labels } from '../data/labels'
import type { ActivityEvent, TripDay } from '../data/types'

/** "día 1" o el nombre propio del viaje ("lunes 7"). */
export const dayName = (day: TripDay): string => day.name ?? labels.dayName(day.index)

export const dayChip = (day: TripDay): string => day.chip ?? String(day.index)

/** Fecha ISO local del dispositivo, sin pasar por UTC. */
export function todayIso(now = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** "domingo 6 de diciembre · 10:00 · Portillo de la Viña" */
export function eventText(event: ActivityEvent): string {
  const [year, month, day] = event.date.split('-').map(Number)
  const parts: string[] = []
  if (year && month && day) {
    const date = new Date(Date.UTC(year, month - 1, day))
    parts.push(`${labels.activity.weekdays[date.getUTCDay()]} ${day} de ${labels.activity.months[month - 1]}`)
  } else {
    parts.push(event.date)
  }
  if (event.time) parts.push(event.time)
  if (event.where) parts.push(event.where)
  return parts.join(' · ')
}

/** Un evento solo encaja en el dia de su fecha; sin fecha de dia, no encaja. */
export const eventFitsDay = (event: ActivityEvent, day?: TripDay): boolean =>
  Boolean(day?.date && day.date === event.date)
