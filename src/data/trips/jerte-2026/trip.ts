import type { NearbyAreas, Trip } from '../../types'
import { activities } from './activities'
import { infoBlocks } from './infoBlocks'

/** Orden del valle, de arriba abajo, hasta Plasencia. */
const nearbyAreas: NearbyAreas = {
  'garganta-infiernos': ['cabezuela'],
  cabezuela: ['garganta-infiernos', 'navaconcejo'],
  navaconcejo: ['cabezuela', 'valdastillas'],
  valdastillas: ['navaconcejo', 'casas-castanar'],
  'casas-castanar': ['valdastillas', 'plasencia'],
  plasencia: ['casas-castanar'],
}

export const jerte2026: Trip = {
  slug: 'jerte-2026',
  name: 'Jerte · diciembre',
  documentTitle: 'Jerte con Circe · puente de diciembre',
  storageKey: 'viaje:jerte-2026:estado:v1',
  eyebrow: 'Valle del Jerte · 4–8 diciembre 2026',
  title: 'Jerte',
  titleAccent: 'con Circe',
  intro: 'Fichas sueltas para elegir cada día: rutas cortas con agua, pueblos por fuera y un mercado el domingo. Sin guiadas, sin museos y sin nada que obligue a dejar a Circe en la puerta.',
  days: [
    { id: 'vie-04', index: 1, name: 'viernes 4', chip: 'V 4', date: '2026-12-04' },
    { id: 'sab-05', index: 2, name: 'sábado 5', chip: 'S 5', date: '2026-12-05' },
    { id: 'dom-06', index: 3, name: 'domingo 6', chip: 'D 6', date: '2026-12-06' },
    { id: 'lun-07', index: 4, name: 'lunes 7', chip: 'L 7', date: '2026-12-07' },
    { id: 'mar-08', index: 5, name: 'martes 8', chip: 'M 8', date: '2026-12-08' },
  ],
  activities,
  infoBlocks,
  nearbyAreas,
  infoIntro: 'Comer veggie con Circe, normas para perros en la Reserva, mapas offline y fechas del puente.',
  companionHeading: 'Con Circe',
}
