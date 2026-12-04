import type { Trip } from '../types'
import { todayIso } from '../../lib/days'
import { jerte2026 } from './jerte-2026'
import { pirineos2026 } from './pirineos-2026'

/** Registro tipado de viajes. En empate de cercania gana el primero. */
export const trips: readonly Trip[] = [pirineos2026, jerte2026]

export const TRIP_PARAM = 'trip'

const bySlug = new Map(trips.map((trip) => [trip.slug, trip]))

const DAY_MS = 86_400_000
const dayNumber = (iso: string): number => {
  const [year = 0, month = 1, day = 1] = iso.split('-').map(Number)
  return Date.UTC(year, month - 1, day) / DAY_MS
}

/** Dias que separan hoy del periodo del viaje; 0 si estamos dentro. */
export function daysFromTrip(trip: Trip, today: string): number {
  const now = dayNumber(today)
  const start = dayNumber(trip.period.start)
  const end = dayNumber(trip.period.end)
  if (now < start) return start - now
  if (now > end) return now - end
  return 0
}

/** El viaje en curso o, si no hay, el mas cercano a hoy (antes o despues). */
export function nearestTripSlug(today = todayIso()): string {
  let best = trips[0] ?? pirineos2026
  for (const trip of trips) {
    if (daysFromTrip(trip, today) < daysFromTrip(best, today)) best = trip
  }
  return best.slug
}

/**
 * `?trip=` valido manda. Sin parametro (URL antigua, icono instalado) o con
 * uno desconocido, se abre el viaje mas proximo a la fecha del dispositivo.
 */
export function resolveTripSlug(search: string, today?: string): string {
  const slug = new URLSearchParams(search).get(TRIP_PARAM)
  return slug && bySlug.has(slug) ? slug : nearestTripSlug(today)
}

export function getTrip(slug: string): Trip {
  return bySlug.get(slug) ?? pirineos2026
}
