# Escapadas · guías offline

Guías de viaje offline-first, sin backend y sin cuentas. Hoy lleva dos viajes:

- **Pirineos sin bus** (`?trip=pirineos-2026`): cinco días con base en Benasque.
- **Jerte con Circe** (`?trip=jerte-2026`): puente de diciembre (plan del 5 al 7; el 4 y el 8 son de viaje), con
  base en Los Chozos (N-110, km 368).

Sin `?trip=` (URL antigua, icono instalado) o con uno desconocido se abre el
viaje más próximo a la fecha del dispositivo: el que está en curso o, si no hay,
el de menor distancia en días a su `period`. Pirineos usa agosto entero porque
la guía no fija días exactos.

## Desarrollo

```sh
npm install
npm run dev      # servidor de desarrollo
npm run build    # tsc --noEmit + vite build → dist/
npm run preview  # sirve dist/ en local
```

El service worker solo se genera en `build`; para probar el modo avión hay que
usar `preview` (o el Nginx real), no `dev`.

## Cómo está montado

- **Vite + React + TypeScript.** En producción solo entran React y React-DOM: no
  hay router, ni framework de UI, ni utilidades de CSS.
- **`vite-plugin-pwa`** genera el manifest y el service worker con Workbox
  (`generateSW`, `registerType: 'autoUpdate'`). No hay service worker a mano.
- **Las tipografías van en el bundle** vía `@fontsource` (subconjunto latino, solo
  woff2 en la precarga). Desde el CDN de Google caerían a las del sistema en
  cuanto no hubiera cobertura.
- **CSS plano** en `src/styles.css`, con la paleta como variables.

## El contenido

Cada viaje vive en `src/data/trips/<slug>/` y se registra en
`src/data/trips/index.ts`. Aporta días, zonas cercanas, catálogo (con sus
afinidades), bloques de info y claves de almacenamiento, tipado por `Trip` en
`src/data/types.ts`. La UI, el ranking, los helpers de mapas y el service worker
son comunes. Las etiquetas de interfaz están en `src/data/labels.ts`.

- Pirineos: `content.ts` (base editorial), `benasqueRoutes.ts` (rutas locales),
  `extraActivities.ts` e `index.ts`, que lo monta todo.
- Jerte: `activities.ts`, `infoBlocks.ts` y `trip.ts`. Solo el mercado lleva
  `event` (fecha y hora): el ranking nunca lo sugiere fuera de ese día.
  `suggestedDayIds` marca una sugerencia sin obligar. `companion` separa los
  avisos para el perro en correa, sin verificar y puede complicarse.
- Los pines de inicio de ruta del Jerte salen del primer punto del GPX oficial
  o de coordenadas publicadas. Donde no había, no hay pin.
- Con `base`, cada ficha lleva `fromBase` (a pie / en coche / por confirmar) y
  el catálogo va ordenado por cercanía. Los tiempos en coche son de OSRM sobre
  OpenStreetMap, sin tráfico, calculados una vez al preparar la guía: la app
  no llama a ninguna API.

Los párrafos admiten un marcado en línea mínimo — `**negrita**`, `*cursiva*` y
`` `código` `` — que resuelve `src/lib/markup.tsx`. No se interpreta HTML.

Se derivan de los datos, no se escriben a mano:

| Qué | Dónde |
| --- | --- |
| Enlaces de Google Maps (ruta y ficha del punto) | `src/lib/links.ts` |
| Deep link `om://` con todos los puntos del viaje | `src/lib/links.ts` |
| SVG de los perfiles de altitud y su leyenda | `src/lib/elevation.ts` |
| Distancias, desniveles, tiempos y minutos de coche | `src/lib/format.ts` |
| Chips de navegación y número de puntos | `src/components/Nav.tsx`, `src/lib/content.ts` |

Un día sin `elevationProfile` simplemente no pinta perfil; no se inventa una
curva. Un punto nuevo en `trip.ts` entra solo en el deep link, en la lista de
"punto por punto" y en el recuento que aparece en el texto.

## Estado que se guarda

En `localStorage`, una clave por viaje (`viaje:<slug>:estado:v1`): qué hay
planeado cada día, qué está hecho y qué variante se ha elegido. El estado se
valida contra el catálogo de su viaje, así que nada se mezcla.

Migración: si `viaje:pirineos-2026:estado:v1` no existe y sí existe la antigua
`pirineos:estado:v2`, se copia una vez. No se sobrescribe un estado ya guardado
ni se borra la copia antigua. Jerte no lee la clave antigua.

El manifest se llama «Escapadas». `start_url` y `scope` no cambian, así que la
app instalada y su almacenamiento siguen siendo los mismos.

## Despliegue en Nginx

Es un sitio estático: basta con volcar `dist/` en el root. Dos cuidados:

```nginx
location = /sw.js {
    add_header Cache-Control "no-cache";
}
location = /index.html {
    add_header Cache-Control "no-cache";
}
location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
```

Los ficheros de `assets/` llevan hash en el nombre; `sw.js` e `index.html` no
pueden cachearse o la app se queda anclada a una versión vieja.

Tiene que servirse por **HTTPS** (o `localhost`): sin eso no hay service worker
ni instalación.

## Criterio de aceptación

Abrir la guía en el móvil con cobertura, instalarla, activar el modo avión y
reiniciarla: se ve entera, con sus tipografías, y el botón de Organic Maps sigue
abriendo la app con todos los puntos.
