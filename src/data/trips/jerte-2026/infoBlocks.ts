import type { InfoBlock } from '../../types'
import { losChozos, sources } from './activities'

const food = {
  florCerezo: 'https://www.hospederiasdeextremadura.es/es/r-jer',
  florMascotas: 'https://www.hospederiasdeextremadura.es/sites/default/files/documents/pages/POLITICA%20MASCOTAS%202024_0.pdf',
  tentempieWeb: 'https://tentempieplasencia.com/',
  florMenu: 'https://www.hospederiasdeextremadura.es/sites/default/files/documents/pages/2026%20Men%C3%BA%20Vegano.pdf',
  tentempieRepsol: 'https://www.guiarepsol.com/es/fichas/solete/tentempie-334254/',
  tentempieHappyCow: 'https://www.happycow.net/reviews/tentempie-plasencia-119767',
  eclipse: 'https://bocateriaplasencia.es/index.php/para-recoger',
} as const

export const infoBlocks: InfoBlock[] = [
  {
    id: 'comer',
    title: 'Comer veggie con Circe',
    intro: 'Tres niveles: **menú vegano real**, **opción de apaño** y **picnic o para llevar**. Con perro, el cuello de botella no es la carta sino la mesa: si no confirmáis por teléfono que Circe puede estar donde os sirven, el plan por defecto es el picnic.',
    sections: [
      {
        id: 'por-cercania',
        heading: 'Por cercanía desde Los Chozos',
        list: [
          '**Picnic en el alojamiento o en ruta** · 0 min. Los Chozos se anuncia *pet friendly*: comer en vuestro alojamiento es el plan más seguro.',
          '**Flor del Cerezo, Jerte** · en coche, 4 min (3 km). Menú vegetariano/vegano publicado; **perros excluidos del restaurante** según la política de Hospederías.',
          '**Eclipse, Plasencia** · en coche, unos 40 min. Para recoger, así que el perro no entra en juego.',
          '**Tentempié, Plasencia** · en coche, unos 40 min. Guía Repsol confirma opciones veganas y admisión de mascotas; falta saber en qué zona y qué platos hay estos días.',
        ],
        note: 'Tiempos de OSRM sobre OpenStreetMap, sin tráfico, desde el pin del alojamiento. Para Plasencia, medido hasta el Parque de la Isla.',
      },
      {
        id: 'menu-vegano',
        heading: '1 · Menú vegano real',
        cards: [
          {
            id: 'flor-del-cerezo',
            label: 'Restaurante no admite perros',
            title: 'Flor del Cerezo · Hospedería Valle del Jerte',
            mini: ['Jerte, c/ Tenería · 4 min en coche', 'Menú vegetariano/vegano publicado', '927 470 101', 'Perro: solo cafetería según política oficial'],
            body: [
              'Es un menú vegetariano/vegano publicado en la zona. El PDF que enlaza la web (2026) lo titula **«Menú vegetariano/vegano»**, a **22 € IVA incluido**, con agua y una bebida. Si al llamar os dan otro precio, vale el del teléfono.',
              'Ojo: es mixto. Al menos la ensalada con salsa tártara y el carpaccio con queso de Aceuche no son veganos. Preguntad qué platos salen veganos sin tocar.',
              'La política de mascotas de Hospederías excluye restaurante y jardines, y permite cafetería. **No contéis con comer allí con Circe** salvo que confirmen expresamente que pueden servir el menú en una zona permitida y en el horario del puente.',
            ],
            links: [
              { label: 'Cartas y menús', href: food.florCerezo, ghost: true },
              { label: 'PDF del menú', href: food.florMenu, ghost: true },
              { label: 'Política oficial de mascotas', href: food.florMascotas, ghost: true },
            ],
          },
        ],
      },
      {
        id: 'apano',
        heading: '2 · Opción de apaño',
        cards: [
          {
            id: 'tentempie',
            label: 'Opción veggie y pet friendly según Repsol',
            title: 'Tentempié',
            mini: ['Plasencia · ≈40 min en coche', 'Admite mascotas según Repsol', 'Opciones veganas según Repsol', '927 41 73 64'],
            body: [
              'La ficha de Guía Repsol incluye expresamente admisión de mascotas y opciones veganas. Es una alternativa para comer o picar, pero no confirma un menú vegano completo ni si admiten perros en interior o terraza.',
            ],
            note: 'La ficha de Repsol se ha podido consultar; contiene además una descripción geográfica aparentemente errónea. Confirmad por teléfono la zona admitida, disponibilidad de platos y horario del puente.',
            links: [
              { label: 'Guía Repsol', href: food.tentempieRepsol, ghost: true },
              { label: 'HappyCow', href: food.tentempieHappyCow, ghost: true },
              { label: 'Web oficial y contacto', href: food.tentempieWeb, ghost: true },
            ],
          },
        ],
      },
      {
        id: 'picnic',
        heading: '3 · Picnic o para llevar',
        body: [
          '**La alternativa principal** si no hay mesa con perro confirmada, y la más cercana: comer en Los Chozos (que admite mascotas) o en la propia ruta, con Circe al lado y sin depender de lo que diga una terraza en pleno puente.',
        ],
        list: [
          'Montar la comida el día antes: pan, hummus, legumbre de bote, fruta y frutos secos aguantan bien en la mochila.',
          'Termo con algo caliente: en diciembre, a la sombra de una garganta, se agradece más que en agosto.',
          'Agua también para Circe. En la Reserva, ni en Los Pilones ni en las demás zonas de baño puede entrar al agua.',
          'Bolsas para la basura: en la Reserva los residuos vuelven con vosotros.',
        ],
        cards: [
          {
            id: 'eclipse',
            label: 'Para recoger',
            title: 'Eclipse',
            mini: ['Plasencia · Pl. Pintor José Morales Pascual, 24', '≈40 min en coche', '927 42 49 90', 'Ovolacto, vegana sin confirmar'],
            body: [
              'Su web confirma el servicio para recoger: se llama, se encarga y se pasa a por ello. La idea es una **pizza a medida en versión ovolacto**. La web no detalla la carta, así que confirmadlo al encargar. Vegana: no confirmada.',
            ],
            links: [{ label: 'Comida para recoger', href: food.eclipse, ghost: true }],
          },
        ],
      },
    ],
  },
  {
    id: 'circe',
    title: 'Con Circe',
    intro: 'Nada de esta guía exige dejarla fuera: sin rutas guiadas, sin museos y sin planes de interior como requisito. Cada ficha separa tres tipos de aviso.',
    sections: [
      {
        id: 'base',
        heading: 'La base: Los Chozos',
        body: [
          'Todas las fichas miden el acceso desde **Los Chozos Valle del Jerte** (N-110, km 368), que su web presenta como *pet friendly* y «justo a la entrada de la Reserva Natural». Cada ficha dice si se va **a pie**, **en coche** o si está **por confirmar**.',
          'Solo Los Pilones podría salir andando desde la puerta, y queda por confirmar hasta comprobar el cruce de la N-110. El resto es en coche: Jerte pueblo a 4 min, Cabezuela a 5, Navaconcejo a 10, Valdastillas a unos 20, Casas del Castañar a unos 27 y Plasencia a unos 40.',
        ],
        places: [losChozos],
        links: [{ label: 'Web del alojamiento', href: sources.chozos, ghost: true }],
      },
      {
        id: 'avisos',
        heading: 'Cómo leer los avisos',
        list: [
          '**Correa:** una norma publicada o un tramo donde toca llevarla (carretera, casco urbano, gente).',
          '**Sin verificar:** lo que no hemos podido comprobar: si se admiten perros, un acceso o una fuente que no cargaba.',
          '**Puede complicarse:** carreteras (la N-110, tramos del Caozo), terreno (escalones, granito mojado) o ambiente (fiesta, ruido, aglomeración).',
        ],
      },
      {
        id: 'reserva',
        heading: 'Reserva Natural Garganta de los Infiernos',
        body: [
          'En las áreas de uso público no se puede llevar a los animales sueltos: tienen que ir «adecuadamente sujetos y controlados» (§5.7.2).',
          'En las zonas de baño, entre ellas Los Pilones, los animales «deben permanecer sujetos, estando prohibido introducirlos en el agua» (§5.7.4).',
          'Tampoco se puede hacer fuego ni barbacoas, y los residuos se los lleva cada uno.',
        ],
        links: [{ label: 'Plan Rector · DOE', href: sources.doe }],
      },
    ],
  },
  {
    id: 'offline',
    title: 'Offline y tracks',
    intro: 'La guía funciona sin cobertura en cuanto la abras una vez con datos. Los botones de Google Maps y las fichas enlazadas sí la necesitan.',
    sections: [
      {
        id: 'install',
        heading: '1. Instálala como app',
        body: [
          'En Android, menú de Chrome → **Instalar aplicación**. En iPhone, Compartir en Safari → **Añadir a pantalla de inicio**. Ábrela una vez con wifi para que se guarde todo.',
        ],
        widget: 'instalar',
      },
      {
        id: 'points-batch',
        heading: '2. Los {n} puntos, de golpe, en Organic Maps',
        body: [
          'Los pines salen de GPX oficiales o coordenadas publicadas, incluido el edificio del Centro de Interpretación (no su aparcamiento). El resto de fichas explica cómo llegar, pero no inventa un punto.',
        ],
        links: [{ label: 'Instalar Organic Maps', href: 'https://omaps.app/get' }],
        widget: 'puntos',
      },
      {
        id: 'points-detail',
        cards: [
          {
            id: 'uno-a-uno',
            label: 'Punto por punto',
            title: 'Por si quieres solo uno',
            body: [],
            widget: 'puntos-uno-a-uno',
          },
        ],
      },
      {
        id: 'gpx',
        heading: '3. Tracks oficiales',
        body: [
          'Para meterlos en Organic Maps, descargad el .gpx con cobertura y abridlo con la app.',
        ],
        links: [
          { label: 'GPX SL-CC 33 Nogaleas', href: sources.cc33Gpx, ghost: true },
          { label: 'GPX SL-CC 32 Caozo', href: sources.cc32Gpx, ghost: true },
          { label: 'GPX SL-CC 34 Papúos', href: sources.cc34Gpx, ghost: true },
          { label: 'Los Castaños · ficha y track FEXME / REDEX', href: sources.cc35Redex, ghost: true },
        ],
        note: 'REDEX enlaza un track alternativo de Los Castaños; comprobad que descarga antes de salir. Los Pilones son unos 5 km i/v desde el Centro de Interpretación; no importéis la circular de 16 km para ese plan.',
      },
      {
        id: 'checklist',
        heading: 'Checklist de la noche antes',
        list: [
          'Abrir esta guía con wifi y comprobar que se abre en modo avión.',
          'Mapa de la zona descargado en Organic Maps (provincia de Cáceres).',
          'GPX del día importado.',
          'Correa, agua y bolsas para Circe.',
        ],
      },
    ],
  },
  {
    id: 'practical',
    title: 'Fechas y avisos',
    sections: [
      {
        id: 'dates',
        heading: 'El puente: plan del 5 al 7',
        list: [
          'Ninguna ficha obliga a un día. La única con fecha es el **mercado de artesanía: domingo 6, 10:00, Portillo de la Viña** (Casas del Castañar).',
          'Sugerencia para el **lunes 7 por la mañana**: Los Pilones por la variante corta desde la entrada de la Reserva (recortable en el Chorrero de la Virgen), con Cabezuela del Valle como complemento.',
          'Alternativas desde **Jerte pueblo**, a 4 min en coche: Papúos y el paseo del Nogalón a la piscifactoría.',
          'El viernes 4 (ida) y el martes 8 (vuelta) son días de viaje: no tienen plan.',
          'Horarios de restaurantes en puente, solo por teléfono.',
        ],
      },
      {
        id: 'safety',
        heading: 'Seguridad',
        body: [
          'Emergencias **112**. En diciembre las gargantas bajan con fuerza después de lluvia y el granito mojado resbala: si el agua cubre un paso, no se cruza.',
        ],
      },
      {
        id: 'reconfirm',
        heading: 'Por si acaso',
        body: [
          'Fuentes revisadas el 4 de diciembre de 2026. Datos, horarios y accesos pueden cambiar: lo marcado como «sin verificar» es exactamente eso.',
        ],
      },
    ],
  },
]
