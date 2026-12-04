import { useCallback, useEffect, useState } from 'react'
import type {
  Activity,
  ActivityId,
  PlannedDayState,
  Trip,
  TripDayId,
  TripState,
} from '../data/types'
import { todayIso } from '../lib/days'

export function emptyDay(): PlannedDayState {
  return { activityIds: [], completedActivityIds: [], selectedVariantIds: {} }
}

/** El dia guardado o uno vacio: los dias los define cada viaje. */
export function dayState(state: TripState, dayId: TripDayId): PlannedDayState {
  return state.days[dayId] ?? emptyDay()
}

/** Primer dia, o el de hoy si el viaje tiene fechas y estamos dentro. */
function defaultDayId(trip: Trip, today = todayIso()): TripDayId {
  return trip.days.find((day) => day.date === today)?.id ?? trip.days[0]?.id ?? ''
}

export function createInitialTripState(trip: Trip, today?: string): TripState {
  return {
    currentDayId: defaultDayId(trip, today),
    days: Object.fromEntries(trip.days.map((day) => [day.id, emptyDay()])),
  }
}

function stringItems(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : []
}

function parsePlannedDay(
  value: unknown,
  activitiesById: ReadonlyMap<ActivityId, Activity>,
): PlannedDayState {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return emptyDay()
  const day = value as Partial<PlannedDayState>
  const activityIds = [...new Set(
    stringItems(day.activityIds).filter((id) => activitiesById.has(id)),
  )]
  const planned = new Set(activityIds)
  const completedActivityIds = [...new Set(
    stringItems(day.completedActivityIds).filter((id) => planned.has(id)),
  )]
  const selectedVariantIds: Record<ActivityId, string> = {}

  if (day.selectedVariantIds && typeof day.selectedVariantIds === 'object' && !Array.isArray(day.selectedVariantIds)) {
    for (const [activityId, variantId] of Object.entries(day.selectedVariantIds)) {
      const activity = planned.has(activityId) ? activitiesById.get(activityId) : undefined
      if (typeof variantId === 'string' && activity?.variants?.some((variant) => variant.id === variantId)) {
        selectedVariantIds[activityId] = variantId
      }
    }
  }

  return { activityIds, completedActivityIds, selectedVariantIds }
}

/**
 * Lee el estado contra el catalogo del viaje: ids de otro viaje, dias que no
 * existen o variantes ajenas se descartan, asi que nada se mezcla.
 */
export function parseTripState(raw: string | null, trip: Trip): TripState {
  if (!raw) return createInitialTripState(trip)

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return createInitialTripState(trip)
    }

    const candidate = parsed as Partial<TripState>
    const days = candidate.days && typeof candidate.days === 'object' && !Array.isArray(candidate.days)
      ? candidate.days as Partial<Record<TripDayId, unknown>>
      : {}
    const activitiesById = new Map(trip.activities.map((activity) => [activity.id, activity]))
    const validDay = trip.days.some((day) => day.id === candidate.currentDayId)

    return {
      currentDayId: validDay && typeof candidate.currentDayId === 'string'
        ? candidate.currentDayId
        : trip.days[0]?.id ?? '',
      days: Object.fromEntries(trip.days.map((day) => [
        day.id,
        parsePlannedDay(days[day.id], activitiesById),
      ])),
    }
  } catch {
    return createInitialTripState(trip)
  }
}

export function selectCurrentDayState(state: TripState, dayId: TripDayId): TripState {
  return state.currentDayId === dayId ? state : { ...state, currentDayId: dayId }
}

export function addActivityState(
  state: TripState,
  dayId: TripDayId,
  activityId: ActivityId,
): TripState {
  const day = dayState(state, dayId)
  if (day.activityIds.includes(activityId)) return state

  return {
    ...state,
    days: {
      ...state.days,
      [dayId]: { ...day, activityIds: [...day.activityIds, activityId] },
    },
  }
}

export function removeActivityState(
  state: TripState,
  dayId: TripDayId,
  activityId: ActivityId,
): TripState {
  const day = dayState(state, dayId)
  if (!day.activityIds.includes(activityId)) return state

  const selectedVariantIds = { ...day.selectedVariantIds }
  delete selectedVariantIds[activityId]

  return {
    ...state,
    days: {
      ...state.days,
      [dayId]: {
        activityIds: day.activityIds.filter((id) => id !== activityId),
        completedActivityIds: day.completedActivityIds.filter((id) => id !== activityId),
        selectedVariantIds,
      },
    },
  }
}

export function toggleActivityDoneState(
  state: TripState,
  dayId: TripDayId,
  activityId: ActivityId,
): TripState {
  const day = dayState(state, dayId)
  if (!day.activityIds.includes(activityId)) return state

  const completedActivityIds = day.completedActivityIds.includes(activityId)
    ? day.completedActivityIds.filter((id) => id !== activityId)
    : [...day.completedActivityIds, activityId]

  return {
    ...state,
    days: {
      ...state.days,
      [dayId]: { ...day, completedActivityIds },
    },
  }
}

export function selectActivityVariantState(
  state: TripState,
  dayId: TripDayId,
  activityId: ActivityId,
  variantId: string,
  activities: readonly Activity[],
): TripState {
  const day = dayState(state, dayId)
  if (!day.activityIds.includes(activityId)) return state

  const activity = activities.find((candidate) => candidate.id === activityId)
  if (!activity?.variants?.some((variant) => variant.id === variantId)) return state
  if (day.selectedVariantIds[activityId] === variantId) return state

  return {
    ...state,
    days: {
      ...state.days,
      [dayId]: {
        ...day,
        selectedVariantIds: { ...day.selectedVariantIds, [activityId]: variantId },
      },
    },
  }
}

interface Loaded {
  state: TripState
  storageOk: boolean
}

/**
 * Migracion de una sola via: si el viaje aun no tiene estado propio y existe
 * su clave antigua en este mismo origen, se copia. Nunca pisa un estado ya
 * guardado ni borra la copia vieja.
 */
export function readTripState(trip: Trip, storage: Storage): Loaded {
  const current = storage.getItem(trip.storageKey)
  if (current !== null || !trip.legacyStorageKey) {
    return { state: parseTripState(current, trip), storageOk: true }
  }

  const legacy = storage.getItem(trip.legacyStorageKey)
  if (legacy === null) return { state: createInitialTripState(trip), storageOk: true }

  const migrated = parseTripState(legacy, trip)
  try {
    storage.setItem(trip.storageKey, JSON.stringify(migrated))
    return { state: migrated, storageOk: true }
  } catch {
    // Almacenamiento lleno o de solo lectura: el plan antiguo se ve igual,
    // solo se avisa de que los cambios no se guardaran.
    return { state: migrated, storageOk: false }
  }
}

function read(trip: Trip): Loaded {
  try {
    return readTripState(trip, localStorage)
  } catch {
    return { state: createInitialTripState(trip), storageOk: false }
  }
}

export function useTripState(trip: Trip) {
  const [loaded] = useState(() => read(trip))
  const [tripState, setTripState] = useState<TripState>(loaded.state)
  const [storageOk, setStorageOk] = useState(loaded.storageOk)
  const key = trip.storageKey

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(tripState))
    } catch {
      setStorageOk(false)
    }
  }, [key, tripState])

  useEffect(() => {
    const adoptStoredState = (event: StorageEvent) => {
      if (event.storageArea === localStorage && event.key === key && event.newValue) {
        setTripState(parseTripState(event.newValue, trip))
      }
    }
    window.addEventListener('storage', adoptStoredState)
    return () => window.removeEventListener('storage', adoptStoredState)
  }, [key, trip])

  const selectCurrentDay = useCallback((dayId: TripDayId) => {
    setTripState((state) => selectCurrentDayState(state, dayId))
  }, [])

  const addActivity = useCallback((dayId: TripDayId, activityId: ActivityId) => {
    setTripState((state) => addActivityState(state, dayId, activityId))
  }, [])

  const removeActivity = useCallback((dayId: TripDayId, activityId: ActivityId) => {
    setTripState((state) => removeActivityState(state, dayId, activityId))
  }, [])

  const toggleActivityDone = useCallback((dayId: TripDayId, activityId: ActivityId) => {
    setTripState((state) => toggleActivityDoneState(state, dayId, activityId))
  }, [])

  const selectActivityVariant = useCallback((
    dayId: TripDayId,
    activityId: ActivityId,
    variantId: string,
  ) => {
    setTripState((state) => selectActivityVariantState(
      state,
      dayId,
      activityId,
      variantId,
      trip.activities,
    ))
  }, [trip])

  return {
    state: tripState,
    storageOk,
    selectCurrentDay,
    addActivity,
    removeActivity,
    toggleActivityDone,
    selectActivityVariant,
  }
}
