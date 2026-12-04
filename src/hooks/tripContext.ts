import { createContext, useContext } from 'react'
import { getTrip } from '../data/trips'
import { tripContent, type TripContent } from '../lib/content'

/** Viaje activo. Sin proveedor (tests, arranque) cae en el viaje por defecto. */
export const TripContext = createContext<TripContent>(tripContent(getTrip('')))

export const useTripContent = (): TripContent => useContext(TripContext)
