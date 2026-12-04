/** Cada viaje define sus propios dias y zonas; el codigo compartido no los fija. */
export type TripDayId = string
export type ActivityId = string
export type AreaId = string

export type ActivityCategory =
  | 'montana' | 'paseo' | 'pueblos' | 'cultura' | 'agua' | 'relax'
export type ActivityEffort = 'muy-bajo' | 'bajo' | 'medio' | 'alto'
export type ActivityDuration = 'corta' | 'media-jornada' | 'dia-completo'
export type ActivityCombinability = 'facil' | 'normal' | 'standalone'

export type Range = [number, number]

export interface Stats {
  distanceKm?: number | Range
  ascentM?: number | Range
  hours?: string // "5-6"
  driveMin?: number
  /** Matiz de la distancia: "i/v", "circular". Solo en las micro-stats. */
  distanceNote?: string
  /** Datos que no encajan en los cuatro campos anteriores. */
  extra?: StatExtra[]
}

export interface StatExtra {
  label?: string
  value: string
}

export interface Place {
  name: string
  lat: number
  lng: number
  googlePlaceId?: string
  note?: string
  /** Los inicios de ruta se abren como pin, no como destino en coche. */
  kind?: 'route-start'
}

export interface Link {
  label: string
  href: string
  ghost?: boolean
  /** Los deep links offline (por ejemplo om://) no necesitan cobertura. */
  needsSignal?: boolean
}

export interface ElevationProfile {
  start: number
  end: number
  startLabel?: string
  endLabel?: string
  /** Si esta, la leyenda pasa a tres tramos: salida → punto alto → llegada. */
  highLabel?: string
  /** [km desde el inicio, altitud en metros] */
  points: [number, number][]
}

export interface TripDay {
  id: TripDayId
  index: number
  /** Nombre en frase: "lunes 7". Sin el, "día N". */
  name?: string
  /** Texto del chip del selector. Sin el, el indice. */
  chip?: string
  /** Fecha ISO (AAAA-MM-DD). Solo los viajes con fechas cerradas. */
  date?: string
}

export interface ActivitySection {
  heading: string
  body?: string[]
  list?: string[]
  note?: string
  places?: Place[]
  links?: Link[]
}

export interface ActivityVariant {
  id: string
  title: string
  label?: string
  stats?: Stats
  summary: string[]
  note?: string
  route?: string[]
  places?: Place[]
}

/** Solo los eventos llevan fecha: el resto de fichas no obliga a ningun dia. */
export interface ActivityEvent {
  date: string
  time?: string
  where?: string
}

export type CompanionNoteKind = 'correa' | 'sin-verificar' | 'terreno'

/** Avisos para ir con perro: separa la norma, lo no comprobado y lo que complica. */
export interface CompanionNote {
  kind: CompanionNoteKind
  text: string
}

export type BaseAccessMode = 'a-pie' | 'coche' | 'por-confirmar'

/** Como se llega desde el alojamiento: modo, tiempo y el porque. */
export interface BaseAccess {
  mode: BaseAccessMode
  /** "10 min · 7,2 km" o lo que se haya podido medir. */
  time?: string
  note?: string
}

export interface ActivityAffinity {
  activityId: ActivityId
  weight?: 1 | 2 | 3
  reason?: string
}

export interface Activity {
  id: ActivityId
  title: string
  short?: string
  area: AreaId
  areaLabel: string
  category: ActivityCategory
  effort: ActivityEffort
  duration: ActivityDuration
  combinability: ActivityCombinability
  tags: string[]
  stats?: Stats
  lede?: string
  accessHeading?: string
  access?: string[]
  accessLinks?: Link[]
  accessNote?: string
  routeHeading?: string
  route?: string[]
  routeNote?: string
  sections?: ActivitySection[]
  places?: Place[]
  elevationProfile?: ElevationProfile
  variants?: ActivityVariant[]
  affinities?: ActivityAffinity[]
  event?: ActivityEvent
  /** Dias para los que la ficha es la sugerencia principal. No obliga. */
  suggestedDayIds?: TripDayId[]
  companion?: CompanionNote[]
  /** Solo en viajes con `base`: como se llega desde el alojamiento. */
  fromBase?: BaseAccess
}

export interface InfoCard {
  id: string
  label: string
  title: string
  mini?: string[]
  body?: string[]
  note?: string
  place?: Place
  links?: Link[]
  widget?: 'puntos-uno-a-uno'
}

export interface InfoSection {
  id: string
  heading?: string
  body?: string[]
  list?: string[]
  note?: string
  links?: Link[]
  places?: Place[]
  cards?: InfoCard[]
  widget?: 'instalar' | 'puntos'
}

export interface InfoBlock {
  id: string
  title: string
  intro?: string
  sections: InfoSection[]
}

export interface PlannedDayState {
  activityIds: ActivityId[]
  completedActivityIds: ActivityId[]
  selectedVariantIds: Record<ActivityId, string>
}

export interface TripState {
  currentDayId: TripDayId
  days: Record<TripDayId, PlannedDayState>
}

export interface RankedSuggestion {
  activity: Activity
  score: number
  reasons: SuggestionReason[]
}

export type SuggestionReason =
  | 'same-area' | 'nearby' | 'explicit-affinity' | 'low-effort'
  | 'short' | 'easy-after' | 'afternoon-fit' | 'suggested-day'

export type NearbyAreas = Readonly<Record<AreaId, readonly AreaId[] | undefined>>

export interface Trip {
  /** Identificador estable en la URL (?trip=) y en la clave de progreso. */
  slug: string
  /** Nombre corto para el selector de la cabecera. */
  name: string
  /**
   * Fechas ISO del viaje, para abrir por defecto el mas proximo a hoy. Si no
   * hay dias exactos, el periodo publicado (p. ej. el mes entero).
   */
  period: { start: string; end: string }
  documentTitle: string
  /** Clave de localStorage aislada por viaje. */
  storageKey: string
  /** Clave antigua que se copia (sin borrarla) si la nueva no existe. */
  legacyStorageKey?: string
  eyebrow: string
  title: string
  titleAccent: string
  intro: string
  /** Origen de las rutas en coche. Sin el, Google parte de la ubicacion actual. */
  origin?: string
  /** Alojamiento desde el que se miden las fichas (`fromBase`). */
  base?: { name: string; place: Place }
  days: TripDay[]
  /** Catalogo completo, incluidas las actividades extra. */
  activities: Activity[]
  infoBlocks: InfoBlock[]
  nearbyAreas: NearbyAreas
  infoIntro?: string
  /** Titulo de la seccion de avisos para el perro: "Con Circe". */
  companionHeading?: string
}