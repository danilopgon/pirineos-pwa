import { labels } from '../data/labels'
import type { InfoBlock, InfoCard, InfoSection } from '../data/types'
import { useTripContent } from '../hooks/tripContext'
import {
  Btns,
  Bullets,
  DriveButton,
  ExternalLinks,
  Mini,
  Note,
  OfflineMapButton,
  Paragraphs,
  PlaceLink,
} from './Text'

export interface InstallState {
  canInstall: boolean
  installed: boolean
  install: () => void
}

export function InfoView({
  blocks,
  install,
}: {
  blocks: readonly InfoBlock[]
  install: InstallState
}) {
  const { trip } = useTripContent()
  return (
    <section className="info-view" aria-labelledby="info-heading">
      <header className="info-view__header">
        <h2 className="visually-hidden" id="info-heading">{labels.info.heading}</h2>
        <p>{trip.infoIntro ?? labels.info.intro}</p>
      </header>
      {blocks.map((block) => (
        <article className="block" key={block.id} aria-labelledby={`info-${block.id}`}>
          <h3 id={`info-${block.id}`}>{block.title}</h3>
          <Note text={block.intro} />
          {block.sections.map((section) => (
            <SectionBody key={section.id} section={section} install={install} />
          ))}
        </article>
      ))}
    </section>
  )
}

function SectionBody({ section, install }: { section: InfoSection; install: InstallState }) {
  const { md, places, pointsLabel } = useTripContent()
  const hasRow = Boolean(section.links?.length || section.places?.length || section.widget === 'puntos')

  return (
    <div className="info-section">
      {section.heading && <h4>{md(section.heading)}</h4>}
      <Paragraphs items={section.body} />
      <Bullets items={section.list} />
      {hasRow && (
        <Btns>
          <ExternalLinks links={section.links} />
          {section.places?.map((place) => (
            <DriveButton key={place.name} place={place} ghost small />
          ))}
          {section.places?.length ? <OfflineMapButton places={section.places} /> : null}
          {section.widget === 'puntos' && (
            <OfflineMapButton places={places} label={pointsLabel} />
          )}
        </Btns>
      )}
      {section.widget === 'instalar' && <Install state={install} />}
      {section.cards?.map((card) => (
        <Card key={card.id} card={card} />
      ))}
      <Note text={section.note} />
    </div>
  )
}

function Install({ state }: { state: InstallState }) {
  if (state.canInstall) {
    return (
      <Btns>
        <button type="button" className="btn" onClick={state.install}>
          {labels.install.button}
        </button>
      </Btns>
    )
  }
  return <Note text={state.installed ? labels.install.done : labels.install.ios} />
}

/** Los grupos evitan una lista de botones sin contexto. */
function PlacesByGroup() {
  const { placeGroups } = useTripContent()
  return (
    <>
      {placeGroups.map((group) => (
        <div className="place-group" key={group.key}>
          <h6>{group.heading}</h6>
          <Btns>
            {group.items.map(({ place, label }) => (
              <OfflineMapButton key={place.name} places={[place]} label={label} />
            ))}
          </Btns>
        </div>
      ))}
    </>
  )
}

function Card({ card }: { card: InfoCard }) {
  return (
    <div className="info-card">
      <span className="info-card__label">{card.label}</span>
      <h5>{card.title}</h5>
      <Mini items={card.mini ?? []} />
      <Paragraphs items={card.body} />
      {card.widget === 'puntos-uno-a-uno' && <PlacesByGroup />}
      {(card.place || card.links?.length) && (
        <Btns>
          {card.place && <PlaceLink place={card.place} />}
          <ExternalLinks links={card.links} small />
          {card.place && <OfflineMapButton places={[card.place]} />}
        </Btns>
      )}
      <Note text={card.note} />
    </div>
  )
}
