import type { NearbyAreas, Trip } from '../../types'
import { activities, losChozos } from './activities'
import { infoBlocks } from './infoBlocks'

/** Orden del valle, de arriba abajo, hasta Plasencia. */
const nearbyAreas: NearbyAreas = {
  jerte: ['garganta-infiernos'],
  'garganta-infiernos': ['jerte', 'cabezuela'],
  cabezuela: ['garganta-infiernos', 'navaconcejo'],
  navaconcejo: ['cabezuela', 'valdastillas'],
  valdastillas: ['navaconcejo', 'casas-castanar'],
  'casas-castanar': ['valdastillas', 'plasencia'],
  plasencia: ['casas-castanar'],
}

export const jerte2026: Trip = {
  slug: 'jerte-2026',
  name: 'Jerte · diciembre',
  period: { start: '2026-12-04', end: '2026-12-08' },
  documentTitle: 'Jerte con Circe · puente de diciembre',
  storageKey: 'viaje:jerte-2026:estado:v1',
  eyebrow: 'Valle del Jerte · 5–7 diciembre 2026',
  title: 'Jerte',
  titleAccent: 'con Circe',
  base: { name: 'Los Chozos', place: losChozos },
  // Las rutas en coche de Google salen del alojamiento, no del centro de Jerte.
  origin: `${losChozos.lat},${losChozos.lng}`,
  intro: 'Fichas sueltas para elegir cada día: rutas cortas con agua, pueblos por fuera y un mercado el domingo. Sin guiadas, sin museos y sin nada que obligue a dejar a Circe en la puerta.',
  days: [
    // El 4 (ida) y el 8 (vuelta) son de viaje: no hay plan que preparar.
    { id: 'sab-05', index: 1, name: 'sábado 5', chip: 'S 5', date: '2026-12-05' },
    { id: 'dom-06', index: 2, name: 'domingo 6', chip: 'D 6', date: '2026-12-06' },
    { id: 'lun-07', index: 3, name: 'lunes 7', chip: 'L 7', date: '2026-12-07' },
  ],
  activities,
  infoBlocks,
  nearbyAreas,
  infoIntro: 'Comer veggie con Circe, normas para perros en la Reserva, mapas offline y fechas del puente.',
  companionHeading: 'Con Circe',
}
