import type { Activity, ActivitySection, Link, Place } from '../../types'

/**
 * Fichas del Jerte. Ninguna obliga a un dia: solo el mercado lleva fecha.
 * Fuentes revisadas el 4-12-2026. Los pines salen del primer punto del GPX
 * oficial o de coordenadas publicadas; donde no habia, no hay pin.
 */
export const sources = {
  cc33: 'https://valledeljerte.net/valledeljerte/sendero-cc33.php',
  cc33Gpx: 'https://valledeljerte.net/valledeljerte/gpx/SL-CC-33-Garganta-Nogaleas.gpx',
  cc35: 'https://www.valledeljerte.net/valledeljerte/sendero-cc35.php',
  cc32: 'https://valledeljerte.net/valledeljerte/sendero-cc32.php',
  cc32Gpx: 'https://valledeljerte.net/valledeljerte/gpx/SL-CC-32-Cascada-del-Caozo.gpx',
  caozoEfc: 'https://extremadurafilmcommission.es/portfolio/cascada-del-caozo/',
  otonoCelta: 'https://www.bandomovil.com/casasdelcastanar/1688730/0',
  pilones: 'https://www.spain.info/es/rutas-senderismo/ruta-garganta-de-los-infiernos-senderismo-espana/',
  doe: 'https://doe.juntaex.es/pdfs/doe/2025/2410o/25050175.pdf',
  cabezuela: 'https://www.vallejerterural.es/index.php/actividades/valle-del-jerte/valle-del-jerte/cabezuela-del-valle',
  isla: 'https://plasenciaturismo.es/parque-de-la-isla/',
} as const

const source = (label: string, href: string): Link => ({ label, href, ghost: true })

function startSection(body: string[], links: Link[], place?: Place): ActivitySection {
  return {
    heading: 'Inicio de ruta',
    body,
    places: place ? [{ ...place, kind: 'route-start' }] : undefined,
    links,
  }
}

// Primer punto del GPX oficial (OziExplorer, WGS84), copiado tal cual.
const nogaleasStart: Place = {
  name: 'Navaconcejo · inicio SL-CC 33',
  lat: 40.18321,
  lng: -5.825305,
  note: 'Primer punto del GPX oficial.',
}

const caozoStart: Place = {
  name: 'Valdastillas · inicio SL-CC 32',
  lat: 40.1332693,
  lng: -5.878216,
  note: 'Primer punto del GPX oficial.',
}

// Extremadura Film Commission: 40°07’59.7″N 5°51’09.7″W.
const caozoFall: Place = {
  name: 'Cascada del Caozo',
  lat: 40.13325,
  lng: -5.852694,
  note: 'Coordenadas publicadas por la Extremadura Film Commission.',
}

export const activities: Activity[] = [
  {
    id: 'los-pilones',
    title: 'Los Pilones · Garganta de los Infiernos',
    short: 'Los Pilones',
    area: 'garganta-infiernos',
    areaLabel: 'Jerte · Reserva Natural Garganta de los Infiernos',
    category: 'agua',
    effort: 'medio',
    duration: 'media-jornada',
    combinability: 'normal',
    suggestedDayIds: ['lun-07'],
    tags: ['Lunes 7 por la mañana', 'Lineal, ida y vuelta', 'Reserva Natural'],
    stats: {
      distanceKm: 5,
      distanceNote: 'i/v',
      extra: [{ label: 'Recorrido', value: 'Lineal, ida y vuelta' }],
    },
    lede: 'La sugerencia principal para el **lunes 7 por la mañana**: la variante corta y lineal hasta las pozas de granito de Los Pilones. El valle en su versión más espectacular sin meterse en la circular larga.',
    access: [
      'Se sale del **aparcamiento del Centro de Interpretación** de la Reserva Natural. El Plan Rector de la Reserva recomienda pasar por el centro antes de la visita para consultar normas y avisos.',
    ],
    accessNote: 'No guardamos pin del aparcamiento: no hemos encontrado una coordenada publicada que podamos contrastar. Buscadlo en el mapa offline como Centro de Interpretación de la Garganta de los Infiernos.',
    route: [
      'Desde el aparcamiento, seguir la señalización hacia **Los Pilones**.',
      'Llegar a las pozas, mirar desde la orilla y volver por el mismo camino: unos **5 km ida y vuelta** según la ficha de Turespaña.',
    ],
    routeNote: '**No uséis como track la circular de unos 16 km** que aparece en muchas webs: es otro plan, de día entero. Desnivel y tiempo de la variante corta no están en ninguna fuente que hayamos podido comprobar, así que la dejamos en esfuerzo medio por prudencia.',
    sections: [
      {
        heading: 'Fuentes',
        body: [
          'La variante lineal de unos 5 km i/v sale de la ficha de Turespaña. Al preparar la guía esa URL devolvía «página no encontrada», así que confirmad el recorrido en los paneles del Centro de Interpretación.',
          'Las normas de perros y baño son del Plan Rector de Uso y Gestión de la Reserva (Orden de 5-12-2025, DOE n.º 241 del 16-12-2025), apartados 5.7.2 y 5.7.4.',
        ],
        links: [
          source('Turespaña (sin verificar)', sources.pilones),
          source('DOE · normas de la Reserva', sources.doe),
        ],
      },
    ],
    companion: [
      { kind: 'correa', text: 'En las áreas de uso público de la Reserva, los animales tienen que ir «adecuadamente sujetos y controlados» (DOE, §5.7.2).' },
      { kind: 'correa', text: 'Los Pilones es zona de baño: ahí Circe va **sujeta y sin entrar al agua**, que está prohibido introducir animales (DOE, §5.7.4).' },
      { kind: 'sin-verificar', text: 'Recorrido de la variante corta: la ficha de Turespaña no cargaba al preparar la guía.' },
      { kind: 'terreno', text: 'Granito pulido junto al agua: en diciembre y mojado resbala. Puente festivo: contad con más gente en el aparcamiento y en las pozas.' },
    ],
    affinities: [
      { activityId: 'cabezuela-paseo', weight: 3, reason: 'Complemento del lunes: paseo exterior y sin entradas.' },
    ],
  },
  {
    id: 'cabezuela-paseo',
    title: 'Cabezuela del Valle por fuera',
    short: 'Cabezuela',
    area: 'cabezuela',
    areaLabel: 'Cabezuela del Valle',
    category: 'pueblos',
    effort: 'muy-bajo',
    duration: 'corta',
    combinability: 'facil',
    suggestedDayIds: ['lun-07'],
    tags: ['Complemento del lunes', 'Sin entradas', 'Exterior'],
    lede: 'El complemento del lunes: un paseo exterior por la calle principal, paralela al río, mirando fachadas. Sin entradas, sin museo y sin dejar a Circe en ninguna puerta.',
    route: [
      'Entrar por la **calle del Puente**, el primer tramo de la vía paralela al río.',
      'Cruzar la **Plaza**: Casa Consistorial con espadaña y reloj, y soportales amplios en uno de los lados.',
      'Seguir por la **calle del Hondón** hasta el crucero del extremo. Es el tramo con los edificios de más porte: fachadas de sillería, escudos e inscripciones.',
      'Volver por el mismo eje o callejear sin plan.',
    ],
    routeNote: 'Según la fuente, bajo los soportales de la Plaza se monta mercadillo los viernes.',
    sections: [
      {
        heading: 'Fuente',
        links: [source('Valle del Jerte Rural', sources.cabezuela)],
      },
    ],
    companion: [
      { kind: 'correa', text: 'Casco urbano: correa todo el paseo.' },
      { kind: 'terreno', text: 'El viernes 4, si hay mercadillo bajo los soportales, la Plaza va más llena.' },
    ],
    affinities: [
      { activityId: 'los-pilones', weight: 3, reason: 'Los dos son el plan del lunes: ruta por la mañana y paseo después.' },
      { activityId: 'nogaleas-cc33', weight: 1, reason: 'Navaconcejo está en el mismo tramo de valle.' },
    ],
  },
  {
    id: 'nogaleas-cc33',
    title: 'Garganta de las Nogaleas · SL-CC 33',
    short: 'Nogaleas',
    area: 'navaconcejo',
    areaLabel: 'Navaconcejo',
    category: 'agua',
    effort: 'medio',
    duration: 'media-jornada',
    combinability: 'normal',
    tags: ['Circular', 'Cascadas', 'Subida exigente'],
    stats: {
      distanceKm: 4.8,
      ascentM: 330,
      hours: '2 h',
      extra: [
        { label: 'Recorrido', value: 'Circular' },
        { label: 'Dificultad', value: 'Media (oficial)' },
      ],
    },
    lede: 'Para elegirla si queréis **cascadas de verdad en una mañana corta**: la ficha oficial sitúa en la parte alta uno de los saltos de agua más espectaculares del valle. Son pocos kilómetros, pero la subida es de las que se notan.',
    route: [
      'Salir de la **desembocadura de la garganta en el río Jerte**, en Navaconcejo, por un camino cementado paralelo al cauce.',
      'A pocos metros, desviarse a la izquierda por la senda que se pega al torrente y remonta en **zigzag con escalones**, cruzando una carretera vecinal.',
      'Arriba, el salto de agua grande. Tras otra subida breve, empieza el camino de bajada, cómodo, de vuelta al inicio.',
    ],
    routeNote: 'La ficha la llama «atrevida y exigente» aunque no tiene pérdida. No hay alternativa recortable documentada: si la senda del torrente está fea, se da la vuelta por donde se ha subido.',
    sections: [
      startSection(
        ['El pin es el **primer punto del GPX oficial**, en la desembocadura de la garganta, a pie de Navaconcejo.'],
        [source('Ficha oficial', sources.cc33), source('GPX oficial', sources.cc33Gpx)],
        nogaleasStart,
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Correa al salir del pueblo y al cruzar la carretera vecinal.' },
      { kind: 'sin-verificar', text: 'La ficha oficial no dice nada de perros, ni a favor ni en contra.' },
      { kind: 'terreno', text: 'Escalones y zigzag pegados al torrente: con piedra mojada resbala, y en algún escalón Circe puede necesitar ayuda.' },
    ],
    affinities: [
      { activityId: 'cabezuela-paseo', weight: 1, reason: 'Cabezuela queda en el mismo tramo de valle.' },
    ],
  },
  {
    id: 'castanos-cc35',
    title: 'Los Castaños · SL-CC 35',
    short: 'Los Castaños',
    area: 'casas-castanar',
    areaLabel: 'Casas del Castañar',
    category: 'paseo',
    effort: 'bajo',
    duration: 'corta',
    combinability: 'facil',
    tags: ['Circular', 'Castaños centenarios', 'Dificultad baja'],
    stats: {
      distanceKm: 4.5,
      ascentM: 250,
      hours: '1 h 30',
      extra: [
        { label: 'Recorrido', value: 'Circular' },
        { label: 'Dificultad', value: 'Baja (oficial)' },
      ],
    },
    lede: 'La ruta tranquila del lote: hora y media entre castaños centenarios declarados árboles singulares, con bajada final entre cerezos. Buena para un día sin piernas o para juntarla con el mercado del domingo.',
    route: [
      'Arrancar en la **parte alta de Casas del Castañar**, junto a la Casa de Cultura: una calle que se vuelve camino cementado entre fincas.',
      'Dejar el PR-CC 24 y entrar en el castañar: primer castaño centenario en el paraje de **Condelobos**.',
      'Subir entre más castaños hasta un camino entre robles y un claro; desde ahí ya se baja.',
      'En el panel de los castaños de la **Fuente de las Escobachas**, tomar la senda estrecha a la derecha y luego el camino que baja entre cerezos hasta las primeras casas.',
    ],
    sections: [
      startSection(
        [
          'La ficha oficial sitúa el arranque en «la zona más alta de Casas del Castañar».',
          '**Sin pin:** el GPX que enlaza la ficha oficial no descargaba al preparar la guía (devuelve la web, no el track), así que no ponemos una coordenada sacada de otra parte.',
        ],
        [source('Ficha oficial', sources.cc35)],
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Salida y llegada por calles del pueblo y caminos cementados entre fincas: correa ahí.' },
      { kind: 'sin-verificar', text: 'La ficha oficial no dice nada de perros. Sin track oficial descargable.' },
      { kind: 'terreno', text: 'El domingo 6 el pueblo está de fiesta: a las 9:00 sale una ruta guiada del Ayuntamiento, así que puede coincidir gente en los caminos.' },
    ],
    affinities: [
      { activityId: 'mercado-otono-celta', weight: 3, reason: 'El domingo 6 a las 10:00, mercado en el mismo pueblo. Solo si apetece ambiente.' },
    ],
  },
  {
    id: 'mercado-otono-celta',
    title: 'Mercado de artesanía del Otoño Celta',
    short: 'Mercado del domingo',
    area: 'casas-castanar',
    areaLabel: 'Casas del Castañar',
    category: 'pueblos',
    effort: 'muy-bajo',
    duration: 'corta',
    combinability: 'facil',
    event: { date: '2026-12-06', time: '10:00', where: 'Portillo de la Viña' },
    tags: ['Domingo 6', 'Al aire libre', 'Solo si apetece ambiente'],
    lede: 'Mercado de artesanía al aire libre, **domingo 6 a las 10:00 en el Portillo de la Viña**. Un extra para antes o después de Los Castaños, solo si apetece ambiente.',
    sections: [
      {
        heading: 'Qué cogemos y qué no',
        body: [
          'De todo el programa del Otoño Celta solo nos quedamos con el mercado. La ruta guiada, el concurso y la comida no entran en esta guía.',
        ],
        links: [source('Programa en el bando municipal', sources.otonoCelta)],
      },
    ],
    companion: [
      { kind: 'correa', text: 'Calle con puestos y gente: correa corta.' },
      { kind: 'sin-verificar', text: 'El bando no dice nada de perros.' },
      { kind: 'terreno', text: 'A las 12:00 hay un espectáculo de percusión en el mismo Portillo de la Viña. Si a Circe le agobia el ruido, id a primera hora y salid antes.' },
    ],
    affinities: [
      { activityId: 'castanos-cc35', weight: 3, reason: 'La ruta sale del mismo pueblo.' },
    ],
  },
  {
    id: 'caozo-cc32',
    title: 'Cascada del Caozo · SL-CC 32',
    short: 'Caozo',
    area: 'valdastillas',
    areaLabel: 'Valdastillas',
    category: 'agua',
    effort: 'bajo',
    duration: 'media-jornada',
    combinability: 'normal',
    tags: ['Circular', 'Cascada', 'Tramos de carretera'],
    stats: {
      distanceKm: 7,
      ascentM: 265,
      hours: '2 h 15',
      extra: [
        { label: 'Recorrido', value: 'Circular' },
        { label: 'Dificultad', value: 'Baja (oficial)' },
      ],
    },
    lede: 'Para elegirla si queréis **ver una cascada grande con poco esfuerzo**, y además decidir allí cuánto andar: la circular entera o solo la variante de cien metros desde la carretera.',
    route: [
      'Salir de **Valdastillas** por la estrecha carretera de la Agrupación de Cooperativas.',
      'A unos 500 m, pasado un puente sobre la garganta Bonal, coger el camino cementado de la derecha y subir entre olivos y cerezos hasta la **carretera del IRYDA**.',
      'Seguirla a la derecha hasta la garganta Bonal, al pie del **salto del Caozo**.',
      'Volver a la carretera y continuar unos 800 m hasta el cruce con la que sube a Piornal; enseguida, primer camino a la derecha, que se vuelve senda por el robledal y baja junto a la piscina natural de Valdastillas.',
    ],
    routeNote: 'Tiene **tramos por carretera**: el arranque, la del IRYDA y unos 800 m hasta el cruce de Piornal.',
    sections: [
      startSection(
        ['El pin es el **primer punto del GPX oficial**, en Valdastillas, sobre la carretera de la Agrupación de Cooperativas.'],
        [source('Ficha oficial', sources.cc32), source('GPX oficial', sources.cc32Gpx)],
        caozoStart,
      ),
    ],
    variants: [
      {
        id: 'caozo-corto',
        title: 'Solo la cascada, desde la carretera',
        label: 'Variante corta independiente',
        stats: { extra: [{ value: '**≈100 m** a pie' }, { value: 'Acceso Valdastillas–Piornal' }] },
        summary: [
          'Se llega en coche por la carretera de Valdastillas a Piornal; los últimos 750 m son una pista asfaltada estrecha. Desde ahí la cascada queda a unos **100 metros a pie**. Hay cuatro zonas pequeñas de aparcamiento.',
        ],
        note: 'Datos de acceso y pin: Extremadura Film Commission.',
        places: [{ ...caozoFall, kind: 'route-start' }],
      },
    ],
    companion: [
      { kind: 'correa', text: 'En los tramos de carretera de la circular, correa siempre.' },
      { kind: 'sin-verificar', text: 'Ninguna de las dos fuentes dice nada de perros.' },
      { kind: 'terreno', text: 'Junto al salto, el granito está mojado: el agua cae más de 30 m. Pista final estrecha para el coche y aparcamiento escaso.' },
    ],
  },
  {
    id: 'plasencia-isla',
    title: 'Plasencia por libre: Parque de la Isla y paseo fluvial',
    short: 'Parque de la Isla',
    area: 'plasencia',
    areaLabel: 'Plasencia',
    category: 'paseo',
    effort: 'muy-bajo',
    duration: 'corta',
    combinability: 'facil',
    tags: ['Llano', 'Junto al río', 'Alternativa flexible'],
    lede: 'La carta comodín: paseo llano junto al Jerte, tan largo o corto como pida el día. Sirve para un día flojo, para cuando la sierra no acompaña o para juntarlo con comer en Plasencia.',
    sections: [
      {
        heading: 'El plan',
        body: [
          'Unas **10 hectáreas** de parque a orillas del Jerte, con el «río chico» como eje. Plasencia Turismo lo presenta como el primer parque público de España.',
          'Para alargar: por el sur sigue el parque de **Los Cachones** y por el norte el **Paseo del Río Jerte**, que llega hasta la presa, a unos 5 km del final de la Isla. Se puede dar la vuelta en cualquier punto.',
        ],
        links: [source('Plasencia Turismo', sources.isla)],
      },
    ],
    companion: [
      { kind: 'correa', text: 'Plasencia Turismo señala una **zona para perros sueltos** al final del río chico, junto a la fuente de los arcos. Fuera de ella, contad con correa.' },
    ],
  },
]
