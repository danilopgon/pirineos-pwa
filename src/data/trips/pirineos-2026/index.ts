import type { NearbyAreas, Trip } from '../../types'
import { trip as base } from './content'
// Extension editorial de las rutas de Benasque: muta `base.activities` antes
// de montar el catalogo, igual que hacia antes desde main.tsx.
import './benasqueRoutes'
import { extraActivities } from './extraActivities'

const nearbyAreas: NearbyAreas = {
  benasque: ['llanos-hospital', 'estos', 'cerler', 'solano'],
  'llanos-hospital': ['benasque'],
  estos: ['benasque'],
  cerler: ['benasque', 'solano'],
  solano: ['benasque', 'cerler', 'ribagorza'],
  ribagorza: ['solano', 'boi'],
  boi: ['ribagorza', 'llauset'],
  ainsa: ['anisclo', 'bielsa-chistau'],
  anisclo: ['ainsa', 'pineta'],
  pineta: ['anisclo', 'bielsa-chistau'],
  'bielsa-chistau': ['ainsa', 'pineta'],
  llauset: ['boi'],
}

export const pirineos2026: Trip = {
  ...base,
  slug: 'pirineos-2026',
  name: 'Pirineos · agosto',
  // La guia solo dice «agosto 2026», sin dias exactos: se usa el mes entero.
  period: { start: '2026-08-01', end: '2026-08-31' },
  documentTitle: 'Pirineos sin bus · 5 días desde Benasque',
  storageKey: 'viaje:pirineos-2026:estado:v1',
  legacyStorageKey: 'pirineos:estado:v2',
  activities: [...base.activities, ...extraActivities],
  nearbyAreas,
}
