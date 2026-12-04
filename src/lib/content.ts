import type { ReactNode } from 'react'
import { labels } from '../data/labels'
import type { Place, Trip } from '../data/types'
import { allPlaceEntries, organicMapsUrl } from './links'
import { fill, inline } from './markup'

export interface PlaceGroup {
  key: string
  heading: string
  items: { place: Place; label: string }[]
}

/** Lo que se deriva de los datos de un viaje: puntos, deep link y marcado. */
export interface TripContent {
  trip: Trip
  /** Todos los puntos del viaje, ya con el nombre que lleva el deep link. */
  places: Place[]
  /** Un unico om:// con los puntos concatenados. Abre sin conexion. */
  pointsUrl: string
  pointsLabel: string
  /** El indice explicito evita que un cambio de titulo vacie el mapa offline. */
  placeGroups: PlaceGroup[]
  /** Texto de datos listo para pintar: cuenta de puntos + marcado en linea. */
  md: (text: string) => ReactNode[]
}

const cache = new WeakMap<Trip, TripContent>()

export function tripContent(trip: Trip): TripContent {
  const cached = cache.get(trip)
  if (cached) return cached

  const entries = allPlaceEntries(trip)
  const places = entries.map(({ place }) => place)
  const groups = new Map<string, PlaceGroup>()

  for (const entry of entries) {
    const group = groups.get(entry.groupKey) ?? {
      key: entry.groupKey,
      heading: entry.groupHeading,
      items: [],
    }
    group.items.push({ place: entry.place, label: entry.place.name })
    groups.set(entry.groupKey, group)
  }

  const content: TripContent = {
    trip,
    places,
    pointsUrl: organicMapsUrl(places),
    pointsLabel: fill(labels.points.load, places.length),
    placeGroups: [...groups.values()],
    md: (text: string) => inline(fill(text, places.length)),
  }
  cache.set(trip, content)
  return content
}
