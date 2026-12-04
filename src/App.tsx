import { useEffect, useMemo, useState } from 'react'
import { labels } from './data/labels'
import { getTrip, resolveTripSlug, TRIP_PARAM, trips } from './data/trips'
import type { Trip } from './data/types'
import { ExploreView } from './components/ExploreView'
import { Header } from './components/Header'
import { InfoView } from './components/Blocks'
import { Nav } from './components/Nav'
import { TodayView } from './components/TodayView'
import { Note } from './components/Text'
import { OnlineContext } from './hooks/onlineContext'
import { TripContext } from './hooks/tripContext'
import { useInstallPrompt } from './hooks/useInstallPrompt'
import { useOnline } from './hooks/useOnline'
import { useTheme, type ThemeMode } from './hooks/useTheme'
import { dayState, useTripState } from './hooks/useTripState'
import { tripContent } from './lib/content'
import { dayName } from './lib/days'
import { checkForPwaUpdate, consumeUpdatedFlag } from './lib/pwaUpdate'

type View = 'today' | 'explore' | 'info'

const CONTENT_ID = 'contenido'
const VIEW_KEY = 'pirineos:vista:v1'

function savedView(): View {
  try {
    const value = sessionStorage.getItem(VIEW_KEY)
    return value === 'explore' || value === 'info' ? value : 'today'
  } catch {
    return 'today'
  }
}

function nextTheme(mode: ThemeMode): ThemeMode {
  return mode === 'auto' ? 'light' : mode === 'light' ? 'dark' : 'auto'
}

/**
 * El viaje sale de `?trip=`. Sin parametro o con uno desconocido, Pirineos:
 * asi la URL antigua y el icono ya instalado siguen abriendo lo de siempre.
 */
export function App() {
  const [slug, setSlug] = useState(() => resolveTripSlug(window.location.search))
  // El aviso de actualizacion es para la primera vista, no para cada cambio de viaje.
  const [updated, setUpdated] = useState(consumeUpdatedFlag)

  useEffect(() => {
    const syncWithUrl = () => {
      setUpdated(false)
      setSlug(resolveTripSlug(window.location.search))
    }
    window.addEventListener('popstate', syncWithUrl)
    return () => window.removeEventListener('popstate', syncWithUrl)
  }, [])

  const changeTrip = (next: string) => {
    if (next === slug) return
    const url = new URL(window.location.href)
    url.searchParams.set(TRIP_PARAM, next)
    window.history.pushState(null, '', url)
    setUpdated(false)
    setSlug(next)
  }

  // La key remonta todo al cambiar de viaje: ni estado, ni dialogo abierto,
  // ni anuncio pendiente pasan de un viaje a otro.
  // La instalacion es de la app, no del viaje: el evento beforeinstallprompt
  // solo llega una vez y no debe perderse al remontar el viaje.
  const install = useInstallPrompt()

  return (
    <TripApp
      key={slug}
      trip={getTrip(slug)}
      updated={updated}
      install={install}
      onChangeTrip={changeTrip}
    />
  )
}

function TripApp({
  trip,
  updated,
  install: { canInstall, installed, install },
  onChangeTrip,
}: {
  trip: Trip
  updated: boolean
  install: ReturnType<typeof useInstallPrompt>
  onChangeTrip: (slug: string) => void
}) {
  const content = tripContent(trip)
  const { activities } = trip
  const [showUpdateNotice, setShowUpdateNotice] = useState(updated)
  const [view, setView] = useState<View>(() => updated ? savedView() : 'today')
  const [themeAnnouncement, setThemeAnnouncement] = useState('')
  const {
    state,
    storageOk,
    selectCurrentDay,
    addActivity,
    removeActivity,
    toggleActivityDone,
    selectActivityVariant,
  } = useTripState(trip)
  const online = useOnline()
  const { mode: themeMode, cycleTheme } = useTheme()
  const currentDay = dayState(state, state.currentDayId)
  const plannedDaysByActivity = useMemo(() => {
    const planned: Record<string, string[]> = {}

    for (const day of trip.days) {
      for (const activityId of dayState(state, day.id).activityIds) {
        ;(planned[activityId] ??= []).push(dayName(day))
      }
    }

    return planned
  }, [state, trip])

  useEffect(() => {
    document.title = trip.documentTitle
  }, [trip])

  useEffect(() => {
    if (!showUpdateNotice) return
    const timer = window.setTimeout(() => setShowUpdateNotice(false), 6000)
    return () => window.clearTimeout(timer)
  }, [showUpdateNotice])

  useEffect(() => {
    try {
      sessionStorage.setItem(VIEW_KEY, view)
    } catch {
      // La vista vuelve a Hoy si sessionStorage no esta disponible.
    }
  }, [view])

  useEffect(() => {
    if (!online) return
    checkForPwaUpdate()
    const checkWhenVisible = () => {
      if (document.visibilityState === 'visible') checkForPwaUpdate()
    }
    document.addEventListener('visibilitychange', checkWhenVisible)
    return () => document.removeEventListener('visibilitychange', checkWhenVisible)
  }, [online])

  const changeTheme = () => {
    const selected = nextTheme(themeMode)
    cycleTheme()
    setThemeAnnouncement(labels.theme.changed(labels.theme.modes[selected]))
  }

  return (
    <TripContext.Provider value={content}>
    <OnlineContext.Provider value={online}>
      <a className="skip" href={`#${CONTENT_ID}`}>
        {labels.skipToContent}
      </a>
      <Header
        trip={trip}
        trips={trips}
        onChangeTrip={onChangeTrip}
        title={view === 'today' ? undefined : labels.nav.destinations[view]}
        themeMode={themeMode}
        themeAnnouncement={themeAnnouncement}
        onCycleTheme={changeTheme}
      />

      <main id={CONTENT_ID} tabIndex={-1}>
        {showUpdateNotice && <p className="update-notice" role="status">{labels.update.applied}</p>}
        {!storageOk && <Note text={labels.storage.unavailable} />}

        {view === 'today' ? (
          <TodayView
            activities={activities}
            days={trip.days}
            nearbyAreas={trip.nearbyAreas}
            state={state}
            onSelectDay={selectCurrentDay}
            onAdd={addActivity}
            onRemove={removeActivity}
            onToggleDone={toggleActivityDone}
            onSelectVariant={selectActivityVariant}
            onExplore={() => setView('explore')}
          />
        ) : view === 'explore' ? (
          <ExploreView
            activities={activities}
            days={trip.days}
            currentDayId={state.currentDayId}
            addedActivityIds={currentDay.activityIds}
            plannedDaysByActivity={plannedDaysByActivity}
            selectedVariantIds={currentDay.selectedVariantIds}
            onSelectDay={selectCurrentDay}
            onAdd={(activityId) => addActivity(state.currentDayId, activityId)}
            onRemove={(activityId) => removeActivity(state.currentDayId, activityId)}
            onSelectVariant={(activityId, variantId) => (
              selectActivityVariant(state.currentDayId, activityId, variantId)
            )}
          />
        ) : (
          <InfoView
            blocks={trip.infoBlocks}
            install={{ canInstall, installed, install: () => void install() }}
          />
        )}
      </main>

      <Nav currentView={view} online={online} onChange={setView} />
    </OnlineContext.Provider>
    </TripContext.Provider>
  )
}
