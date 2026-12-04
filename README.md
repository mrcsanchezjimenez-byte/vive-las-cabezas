# Vive Las Cabezas

El sitio donde están todos los eventos de Las Cabezas de San Juan (Sevilla), su memoria y su yincana.
Proyecto independiente que llevan Pilar y Marcos. Nace del mismo código que Valverde Vivo, pero es otra app: cada pueblo, la suya.

- **Agenda**: Ayuntamiento, hermandades, coros campanilleros, asociaciones y clubes envían sus eventos gratis; dirección los revisa antes de publicarlos.
- **Inscripciones** a los eventos que lo piden, con plazas y lista de espera.
- **Fotos de cómo fue** cada evento, aprobadas por dirección.
- **Historias del pueblo**: la gente las cuenta (escritas o grabadas) y se leen en placas con QR (el balcón de Riego, la plaza de los Campanilleros…).
- **Yincana cultural** por el casco urbano: del balcón de Riego a la plaza de los Mártires del Pueblo.
- **Avisos al móvil** que cada persona elige, sin cuenta y nunca de publicidad.
- **Guía de comercios**: ficha básica gratis; quien quiera más visibilidad paga un plan, con publicidad discreta y siempre marcada.

### Demostración para enseñar

- App: https://mrcsanchezjimenez-byte.github.io/vive-las-cabezas/
- Panel: https://mrcsanchezjimenez-byte.github.io/vive-las-cabezas/gestion/
- Presentación para el Ayuntamiento: https://mrcsanchezjimenez-byte.github.io/vive-las-cabezas/presentacion/ (se pasa con las flechas y tiene pantalla completa).

Funciona sin servidor. La agenda es una **Navidad de ejemplo** hecha con lo que se celebra cada año en Las Cabezas
(Muestra Local de Coros Campanilleros, zambombás, pestiñás, Belén Viviente, Cartero Real, cabalgatas) en fechas de 2026
inventadas hasta que salga el programa municipal ([compartido/ejemplo.ts](compartido/ejemplo.ts)). Los lugares y sus datos son
reales; los recuerdos, las voces, los comercios y las asociaciones de la demo son inventados.

**Logo de la institución:** deja el escudo en `navegador/marca/` con el nombre `logo-institucion` (`.png`, `.svg`, `.webp` o `.jpg`).
Mientras no esté, se ve un hueco «Tu logo aquí».

**Pantallazos de la presentación:** con la app de demostración en el puerto 5287 y el panel en el 5286,
`npm i --no-save playwright-core`, `node herramientas/capturas.mjs presentacion/capturas` y
`node herramientas/capturas-interactivas.mjs presentacion/capturas`.

Los documentos de `docs/` vienen de Valverde Vivo y están por adaptar.

## Las tres piezas

| Pieza | Carpeta | En local |
|---|---|---|
| **App** que usa la gente: web instalable y app nativa con Capacitor (`android/`, `ios/`) | `src/` | http://localhost:5173/vive-las-cabezas/ |
| **Panel de gestión**: dirección revisa; las entidades envían eventos y los comercios llevan su ficha | `gestion/` | http://localhost:5274/gestion/ |
| **Servidor**: datos, cuentas y seguridad (Node + SQLite, sin servicios externos) | `servidor/` | http://localhost:8787 |

`compartido/` tiene lo que usan las tres: tipos, categorías y la comprobación del CIF.

## Para trabajar en local

Hace falta Node 24 o superior.

```bash
npm install
npm run dev:servidor     # servidor (la primera vez crea .env con una clave aleatoria)
npm run dev:gestion      # panel de gestión
npm run dev              # app
```

La primera vez:

```bash
npm run sembrar                                              # eventos de ejemplo (solo local)
npm run admin -- crear-direccion correo@ejemplo.es "Nombre"  # cuenta de dirección: da un enlace para poner contraseña
```

En local los correos no se envían: aparecen en la consola del servidor y en `servidor/datos/correos/`.

## Comprobar

```bash
npm test        # pruebas del servidor, incluidas las de seguridad
npm run build   # compila app y panel
npm run lint
```

## Publicación

- Cada cambio en `main` publica en GitHub Pages una **versión de demostración** de la app, con eventos de ejemplo y sin servidor (`VITE_DEMO=1`).
- El servidor y el panel aún no están publicados en ningún sitio: es la fase 5.

## Nunca al repositorio

`.env` (la clave del servidor) y `servidor/datos/` (base de datos, copias y correos) están en `.gitignore`. Si alguna vez se suben por error, hay que cambiar la clave.
