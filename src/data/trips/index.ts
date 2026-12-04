import type { Trip } from '../types'
import { jerte2026 } from './jerte-2026'
import { pirineos2026 } from './pirineos-2026'

/** Registro tipado de viajes. El primero es el de la URL antigua. */
export const trips: readonly Trip[] = [pirineos2026, jerte2026]

export const DEFAULT_TRIP_SLUG = pirineos2026.slug
export const TRIP_PARAM = 'trip'

const bySlug = new Map(trips.map((trip) => [trip.slug, trip]))

/** `?trip=` valido o Pirineos: la URL antigua y los slugs raros caen ahi. */
export function resolveTripSlug(search: string): string {
  const slug = new URLSearchParams(search).get(TRIP_PARAM)
  return slug && bySlug.has(slug) ? slug : DEFAULT_TRIP_SLUG
}

export function getTrip(slug: string): Trip {
  return bySlug.get(slug) ?? pirineos2026
}
