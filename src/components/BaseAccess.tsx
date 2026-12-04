import { labels } from '../data/labels'
import type { Activity } from '../data/types'
import { useTripContent } from '../hooks/tripContext'

/** "Desde Los Chozos: En coche · 10 min · 7,2 km". Nada si el viaje no tiene base. */
export function BaseAccessLine({ activity, withNote = false }: { activity: Activity; withNote?: boolean }) {
  const { trip, md } = useTripContent()
  const access = activity.fromBase
  if (!trip.base || !access) return null
  const head = [labels.activity.baseModes[access.mode], access.time].filter(Boolean).join(' · ')

  return (
    <p className="activity-card__base" data-mode={access.mode}>
      <span>{labels.activity.fromBase(trip.base.name)}</span> {head}
      {withNote && access.note ? <> — {md(access.note)}</> : null}
    </p>
  )
}
