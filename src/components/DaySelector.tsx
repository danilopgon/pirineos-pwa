import type { CSSProperties } from 'react'
import { labels } from '../data/labels'
import type { TripDay, TripDayId } from '../data/types'
import { dayChip, dayName } from '../lib/days'

interface DaySelectorProps {
  days: readonly TripDay[]
  currentDayId: TripDayId
  onSelectDay: (dayId: TripDayId, day: TripDay) => void
}

export function DaySelector({ days, currentDayId, onSelectDay }: DaySelectorProps) {
  return (
    <fieldset className="day-selector">
      <legend>{labels.today.daySelector}</legend>
      <div className="chips" style={{ '--days': days.length } as CSSProperties}>
        {days.map((tripDay) => (
          <button
            type="button"
            className="chip-pin"
            aria-pressed={tripDay.id === currentDayId}
            aria-label={labels.today.dayButton(dayChip(tripDay), dayName(tripDay))}
            key={tripDay.id}
            onClick={() => onSelectDay(tripDay.id, tripDay)}
          >
            {dayChip(tripDay)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
