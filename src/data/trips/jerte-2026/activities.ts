import type { Activity, ActivitySection, Link, Place } from '../../types'

/**
 * Fichas del Jerte, ordenadas por tiempo desde Los Chozos (N-110, km 368).
 * Ninguna obliga a un dia: solo el mercado lleva fecha.
 *
 * Fuentes revisadas el 4-12-2026. Los pines salen del primer punto del GPX
 * oficial o de coordenadas publicadas; donde no habia, no hay pin.
 * Tiempos en coche: OSRM sobre OpenStreetMap, sin trafico, hasta el pin de
 * inicio (o el centro del pueblo si la ficha no tiene pin). Orientativos.
 */
export const sources = {
  chozos: 'https://www.loschozosvalledeljerte.com/',
  turismoJerte: 'https://oficinaturismojerte.wixsite.com/turismojerte/rutas',
  cc33: 'https://valledeljerte.net/valledeljerte/sendero-cc33.php',
  cc33Gpx: 'https://valledeljerte.net/valledeljerte/gpx/SL-CC-33-Garganta-Nogaleas.gpx',
  cc34: 'https://valledeljerte.net/valledeljerte/sendero-cc34.php',
  cc34Gpx: 'https://valledeljerte.net/valledeljerte/gpx/SL-CC-34-Puente-los-Papuos.gpx',
  cc35: 'https://www.valledeljerte.net/valledeljerte/sendero-cc35.php',
  cc35Redex: 'https://extremadurarural.es/recurso/11501/',
  cc35Track: 'https://geoportal.redex.org/storage/media/54a367d629152b720749e187b3eaa11b/1981c4ff735c5d797624825a6fa7343919167d51.gpx',
  cc32: 'https://valledeljerte.net/valledeljerte/sendero-cc32.php',
  cc32Gpx: 'https://valledeljerte.net/valledeljerte/gpx/SL-CC-32-Cascada-del-Caozo.gpx',
  caozoEfc: 'https://extremadurafilmcommission.es/portfolio/cascada-del-caozo/',
  otonoCelta: 'https://www.bandomovil.com/casasdelcastanar/1688730/0',
  pilones: 'https://www.spain.info/es/rutas-senderismo/garganta-de-los-infiernos-senderismo-espana/',
  pilonesSenditur: 'https://www.senditur.com/es/ruta/garganta-de-los-infiernos/',
  pilonesCentro: 'https://mapcarta.com/es/W334538487',
  chorreroTrack: 'https://es.wikiloc.com/rutas-senderismo/mirador-del-chorrero-de-la-virgen-y-los-pilones-desde-centro-de-interpretacion-182091690',
  perrosRutas: 'https://assets.destinoanimal.com/blog/senderismo-con-perros/rutas-senderismo-con-perro-valle-del-jerte',
  chorrero: 'https://www.spain.info/es/rutas-senderismo/garganta-de-los-infiernos-senderismo-espana/',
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

/** Pin del mapa de la propia web del alojamiento. */
export const losChozos: Place = {
  name: 'Los Chozos Valle del Jerte · N-110, km 368',
  lat: 40.2100252,
  lng: -5.7746628,
  note: 'Punto del mapa publicado en la web del alojamiento.',
}

// Primeros puntos de los GPX oficiales (OziExplorer, WGS84), copiados tal cual.
const papuosStart: Place = {
  name: 'Jerte · caseta de turismo, inicio SL-CC 34',
  lat: 40.22384,
  lng: -5.74794,
  note: 'Primer punto del GPX oficial.',
}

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

const pilonesCentro: Place = {
  name: 'Centro de Interpretación · Garganta de los Infiernos',
  lat: 40.20584,
  lng: -5.77196,
  note: 'Edificio cartografiado en OpenStreetMap (Mapcarta), no pin del aparcamiento.',
}

const pilonesCrossing =
  'Los Chozos está cerca de la entrada de la Reserva, pero **no está confirmado un acceso peatonal seguro desde el alojamiento**. Preguntad en recepción; si no hay paso seguro, id en coche al aparcamiento señalizado del Centro de Interpretación. El recorrido a pie se mide desde el centro, no desde Los Chozos.'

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
    tags: ['Lunes 7 por la mañana', 'Lineal, ida y vuelta', 'Junto al alojamiento'],
    fromBase: {
      mode: 'por-confirmar',
      time: 'misma entrada de la Reserva',
      note: pilonesCrossing,
    },
    stats: {
      distanceKm: 5,
      distanceNote: 'i/v desde el centro',
      hours: '≈1 h 40–2 h, sin paradas largas',
      extra: [
        { label: 'Recorrido', value: 'Lineal, ida y vuelta' },
        { label: 'Dificultad', value: 'Baja; subida con escalones' },
      ],
    },
    lede: 'La sugerencia principal para el **lunes 7 por la mañana**: la variante corta y lineal, de ida y vuelta, desde la entrada de la Garganta de los Infiernos hasta las pozas de granito de Los Pilones. Es el plan que recomienda el alojamiento; el acceso andando desde Los Chozos sigue por confirmar.',
    access: [
      'Inicio: **entrada de la Reserva / aparcamiento del Centro de Interpretación**, que la Oficina de Turismo de Jerte sitúa a unos 2 km del pueblo en dirección a Plasencia. El Plan Rector de la Reserva recomienda pasar por el centro antes de la visita.',
      pilonesCrossing,
    ],
    accessNote: 'Pin del edificio del Centro de Interpretación; seguir los carteles de aparcamiento, no conducir hasta el pin necesariamente.',
    route: [
      'Desde la entrada, seguir la señalización hacia **Los Pilones**.',
      'Llegar a las pozas, mirar desde la orilla y volver por el mismo camino.',
    ],
    routeNote: '**Confirmado: 2,5 km por sentido (5 km ida y vuelta)** según Turespaña y Senditur, que estima 50 min de ida. Reservad unas 2 h más paradas; el sendero arranca en subida con escalones. Aparcamiento, desvíos y paseos junto a las pozas pueden añadir distancia. **No confundáis esta variante con la circular larga ni con la prolongación a Puente Nuevo.**',
    sections: [
      startSection(
        ['Inicio detrás del Centro de Interpretación; el pin corresponde al edificio, no al aparcamiento.'],
        [source('Mapa del Centro de Interpretación', sources.pilonesCentro), source('Descripción del sendero', sources.pilonesSenditur)],
        pilonesCentro,
      ),
      {
        heading: 'Fuentes',
        body: [
          'Desde Jerte pueblo la oficina de turismo da 4 km solo ida (1 h, moderada), saliendo del puente largo junto al parque El Nogalón. Es otra salida, no la del alojamiento.',
          'El desvío al Chorrero está documentado por Senditur; la distancia orientativa procede de un track de senderistas.',
          'Las normas de perros y baño son del Plan Rector de Uso y Gestión de la Reserva (Orden de 5-12-2025, DOE n.º 241 del 16-12-2025), apartados 5.7.2 y 5.7.4.',
        ],
        links: [
          source('Turespaña · 5 km ida y vuelta', sources.pilones),
          source('Turismo de Jerte', sources.turismoJerte),
          source('Track de referencia del Chorrero', sources.chorreroTrack),
          source('DOE · normas de la Reserva', sources.doe),
        ],
      },
    ],
    variants: [
      {
        id: 'chorrero-virgen',
        title: 'Hasta el mirador del Chorrero de la Virgen',
        label: 'Recortable · misma salida',
        summary: [
          'Mismo inicio que Los Pilones, dando la vuelta en el **mirador del Chorrero de la Virgen**. Sirve para el día en que la ruta completa se hace larga, el suelo está mojado o Circe va cansada.',
        ],
        stats: { distanceKm: 3, distanceNote: 'i/v aproximada' },
        note: 'Senditur describe el desvío en subida antes de Los Pilones. Un track de senderistas sitúa el mirador a unos 1,5 km del centro (unos 3 km i/v); cifra orientativa, no medición oficial. Seguid la señalización y dad la vuelta en el mirador.',
      },
    ],
    companion: [
      { kind: 'correa', text: 'Toda la ruta es Reserva Natural: animales «adecuadamente sujetos y controlados» (DOE, §5.7.2).' },
      { kind: 'correa', text: 'Los Pilones es zona de baño: Circe **sujeta y sin entrar al agua** (DOE, §5.7.4).' },
      { kind: 'sin-verificar', text: 'Acceso peatonal seguro desde Los Chozos; estado del sendero y del mirador estos días.' },
      { kind: 'terreno', text: 'N-110 entre el alojamiento y la entrada: tráfico rápido y sin garantía de paso. Granito pulido y escalones junto al agua, que en diciembre resbalan. Puente festivo: más gente en el aparcamiento y en las pozas.' },
    ],
    affinities: [
      { activityId: 'cabezuela-paseo', weight: 3, reason: 'Complemento del lunes: paseo exterior y sin entradas, a 5 minutos en coche.' },
    ],
  },
  {
    id: 'papuos-cc34',
    title: 'Puente de los Papúos · SL-CC 34',
    short: 'Papúos',
    area: 'jerte',
    areaLabel: 'Jerte pueblo',
    category: 'paseo',
    effort: 'medio',
    duration: 'corta',
    combinability: 'facil',
    tags: ['Desde Jerte pueblo', 'Ida y vuelta', 'Subida constante'],
    fromBase: { mode: 'coche', time: '4 min · 3 km' },
    stats: {
      distanceKm: 4.6,
      distanceNote: 'i/v',
      ascentM: 220,
      hours: '1 h 30',
      driveMin: 4,
      extra: [
        { label: 'Recorrido', value: 'Lineal, ida y vuelta' },
        { label: 'Dificultad', value: 'Baja (oficial)' },
      ],
    },
    lede: 'Alternativa desde **Jerte pueblo**, no desde el alojamiento: hora y media de subida pegada a la garganta de los Papúos hasta un puente de piedra, y vuelta por el mismo sitio. Se puede dar la vuelta en cualquier punto.',
    route: [
      'Salir de **Jerte, junto a la caseta de información turística**, y subir por la **calle de la Tahona** hasta dejar atrás las últimas casas.',
      'Girar a la derecha y pasar a la margen izquierda de la garganta. Se sube por caminos, dejando el depósito de agua a la derecha, al principio entre chopos y alisos y luego junto al robledal y algunos cerezos.',
      'Un tramo corto de senda a la izquierda, junto al cauce, lleva al **puente de los Papúos**, donde termina el sendero. Vuelta por el mismo camino.',
    ],
    routeNote: 'Las cifras no coinciden: la ficha oficial da 4,6 km i/v, 1 h 30, +220 m y dificultad baja, y la Oficina de Turismo de Jerte la llama «moderada» (2,5 km y 45 min solo ida). Es subida constante: contad con esfuerzo medio.',
    sections: [
      startSection(
        ['El pin es el **primer punto del GPX oficial**, junto a la caseta de turismo de Jerte.'],
        [source('Ficha oficial', sources.cc34), source('GPX oficial', sources.cc34Gpx), source('Turismo de Jerte', sources.turismoJerte)],
        papuosStart,
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Calles del pueblo al salir y caminos entre fincas: correa en ese tramo.' },
      { kind: 'sin-verificar', text: 'Ninguna de las dos fuentes dice nada de perros.' },
      { kind: 'terreno', text: 'Subida sostenida y tramo final de senda junto al cauce: con lluvia, piedra mojada.' },
    ],
    affinities: [
      { activityId: 'nogalon-piscifactoria', weight: 2, reason: 'Las dos salen de Jerte pueblo y son fáciles de recortar.' },
    ],
  },
  {
    id: 'nogalon-piscifactoria',
    title: 'Del Nogalón a la piscifactoría',
    short: 'Nogalón → piscifactoría',
    area: 'jerte',
    areaLabel: 'Jerte pueblo',
    category: 'paseo',
    effort: 'muy-bajo',
    duration: 'corta',
    combinability: 'facil',
    tags: ['Desde Jerte pueblo', 'Pista llana', 'Muy fácil de recortar'],
    fromBase: { mode: 'coche', time: '≈4 min', note: 'Tiempo medido hasta el centro de Jerte (inicio de Papúos): el puente largo no tiene pin.' },
    stats: {
      hours: '45 min ida',
      extra: [
        { label: 'Distancia', value: 'Hasta 2 km por sentido' },
        { label: 'Recorrido', value: 'Lineal, ida y vuelta' },
        { label: 'Dificultad', value: 'Baja (turismo Jerte)' },
      ],
    },
    lede: 'El paseo más blando de la lista: pista encementada desde **Jerte pueblo** hacia el Centro de Reproducción de Salmónidos, hasta 2 km por sentido. Se da la vuelta donde apetezca.',
    route: [
      'Salir del **puente largo que está junto al parque El Nogalón**, en Jerte.',
      'Cruzar el puente y girar a la izquierda por la **pista encementada**, siguiendo los carteles del Centro de Reproducción de Salmónidos.',
      'Volver por el mismo camino cuando se quiera: el máximo publicado son 2 km solo ida (unos 45 min).',
    ],
    sections: [
      startSection(
        [
          'Inicio en el **puente largo junto al parque El Nogalón**, según la Oficina de Turismo de Jerte.',
          '**Sin pin:** no hay coordenada publicada del puente y el mapa de OpenStreetMap no respondió al preparar la guía.',
        ],
        [source('Turismo de Jerte', sources.turismoJerte)],
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Pista encementada: puede pasar algún vehículo. Correa.' },
      { kind: 'sin-verificar', text: 'La fuente no dice nada de perros ni de si la pista tiene tráfico.' },
      { kind: 'terreno', text: 'Llano y sin escalones: es la opción para un día de lluvia o de piernas cansadas.' },
    ],
    affinities: [
      { activityId: 'papuos-cc34', weight: 2, reason: 'Las dos salen de Jerte pueblo.' },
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
    fromBase: { mode: 'coche', time: '5 min · 3,8 km', note: 'Medido hasta el centro del pueblo.' },
    stats: { driveMin: 5 },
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
    fromBase: { mode: 'coche', time: '10 min · 7,2 km' },
    stats: {
      distanceKm: 4.8,
      ascentM: 330,
      hours: '2 h',
      driveMin: 10,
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
        [source('Ficha oficial', sources.cc33), source('GPX oficial', sources.cc33Gpx), source('Referencia no oficial con perros', sources.perrosRutas)],
        nogaleasStart,
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Correa al salir del pueblo y al cruzar la carretera vecinal.' },
      { kind: 'sin-verificar', text: 'Destino Animal recoge esta ruta para senderismo con perro; la ficha oficial no confirma normas específicas. Respetad los carteles y llevad correa.' },
      { kind: 'terreno', text: 'Escalones y zigzag pegados al torrente: mojados resbalan, y en algún escalón Circe puede necesitar ayuda. Es la ficha con peor terreno para ella.' },
    ],
    affinities: [
      { activityId: 'cabezuela-paseo', weight: 1, reason: 'Cabezuela queda de camino a la vuelta.' },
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
    fromBase: { mode: 'coche', time: '19 min · 15,6 km', note: 'Hasta el inicio de la circular. A la cascada por la variante corta, unos 24 min.' },
    stats: {
      distanceKm: 7,
      ascentM: 265,
      hours: '2 h 15',
      driveMin: 19,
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
        [source('Ficha oficial', sources.cc32), source('GPX oficial', sources.cc32Gpx), source('Referencia no oficial con perros', sources.perrosRutas)],
        caozoStart,
      ),
    ],
    variants: [
      {
        id: 'caozo-corto',
        title: 'Solo la cascada, desde la carretera',
        label: 'Variante corta independiente',
        stats: { driveMin: 24, extra: [{ value: '**≈100 m** a pie' }, { value: 'Acceso Valdastillas–Piornal' }] },
        summary: [
          'Se llega en coche por la carretera de Valdastillas a Piornal; los últimos 750 m son una pista asfaltada estrecha. Desde ahí la cascada queda a unos **100 metros a pie**. Hay cuatro zonas pequeñas de aparcamiento.',
        ],
        note: 'Datos de acceso y pin: Extremadura Film Commission. Tiempo en coche desde Los Chozos hasta la cascada: OSRM.',
        places: [{ ...caozoFall, kind: 'route-start' }],
      },
    ],
    companion: [
      { kind: 'correa', text: 'En los tramos de carretera de la circular, correa siempre.' },
      { kind: 'sin-verificar', text: 'Destino Animal recoge esta ruta para senderismo con perro; no hay autorización específica publicada en las fichas oficiales. Respetad los carteles.' },
      { kind: 'terreno', text: 'Junto al salto, el granito está mojado: el agua cae más de 30 m. Pista final estrecha para el coche y aparcamiento escaso: en puente puede haber cola.' },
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
    fromBase: { mode: 'coche', time: '≈27 min · 26 km', note: 'Medido hasta el centro del pueblo: el inicio no tiene pin.' },
    stats: {
      distanceKm: 5.2,
      distanceNote: 'FEXME / REDEX',
      ascentM: 250,
      hours: '1 h 30',
      driveMin: 27,
      extra: [
        { label: 'Recorrido', value: 'Circular' },
        { label: 'Dificultad', value: 'Baja (oficial)' },
      ],
    },
    lede: 'La ruta tranquila del lote: hora y media entre castaños centenarios declarados árboles singulares, con bajada final entre cerezos. Queda lejos del alojamiento, así que tiene más sentido el domingo, juntándola con el mercado.',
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
          'REDEX publica una ficha de FEXME con track alternativo y 5,2 km de recorrido circular; la ficha del valle da 4,5 km y 1 h 30. Contad con 5,2 km. No se ha podido leer el GPX para verificar el pin de inicio.',
        ],
        [source('Ficha del valle', sources.cc35), source('Ficha y track FEXME / REDEX', sources.cc35Redex), source('GPX alternativo (descarga sin comprobar)', sources.cc35Track), source('Referencia no oficial con perros', sources.perrosRutas)],
      ),
    ],
    companion: [
      { kind: 'correa', text: 'Salida y llegada por calles del pueblo y caminos cementados entre fincas: correa ahí.' },
      { kind: 'sin-verificar', text: 'Un artículo de Destino Animal recomienda esta ruta con perro, pero no es una autorización oficial. Respetad la señalización y las zonas de raíces protegidas.' },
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
    fromBase: { mode: 'coche', time: '≈27 min · 26 km', note: 'Medido hasta el centro del pueblo.' },
    stats: { driveMin: 27 },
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
      { kind: 'terreno', text: 'Aglomeración de fiesta. A las 12:00 hay percusión en el mismo Portillo de la Viña: si a Circe le agobia el ruido, id a primera hora y salid antes.' },
    ],
    affinities: [
      { activityId: 'castanos-cc35', weight: 3, reason: 'La ruta sale del mismo pueblo.' },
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
    fromBase: { mode: 'coche', time: '≈39 min · 37 km' },
    stats: { driveMin: 39 },
    lede: 'La carta comodín y la más lejana: paseo llano junto al Jerte, tan largo o corto como pida el día. Tiene sentido si además vais a comer o recoger algo en Plasencia.',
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
      { kind: 'terreno', text: 'Llano. En puente y con sol, el parque se llena: mejor a primera hora.' },
    ],
  },
]
