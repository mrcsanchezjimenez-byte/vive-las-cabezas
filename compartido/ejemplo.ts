import { CATEGORIAS } from './categorias.ts'
import type { Categoria, Evento, TipoEscena } from './tipos.ts'

/**
 * AGENDA DE LA DEMOSTRACIÓN: una Navidad de ejemplo en Las Cabezas de San Juan, hecha a partir de
 * lo que se celebra cada año (la Muestra Local de Coros Campanilleros, las zambombás y pestiñás,
 * el Belén Viviente, la llave del Cartero Real, la Cabalgata…). Solo Las Cabezas y sus núcleos.
 *
 * - El programa de 2026 aún no está publicado: fechas y horarios son de ejemplo y se cambian
 *   en el panel en cuanto salga el cartel municipal.
 * - Los lugares sin coordenadas exactas (casas de hermandad, Parque Juan Britto) se ponen en
 *   la plaza de la Constitución hasta corregirlos en el panel.
 *
 * Se usan en dos sitios: la versión de demostración (GitHub Pages, sin servidor) y
 * `npm run sembrar`, que los mete en la base de datos local para probar.
 */
type Sitio = { lugar: string; lat: number; lng: number }
const CONSTITUCION: Sitio = { lugar: 'Plaza de la Constitución', lat: 36.981786, lng: -5.940596 }
const TEATRO: Sitio = { lugar: 'Teatro Municipal «Ciudad de Las Cabezas»', lat: 36.982268, lng: -5.941877 }
const CAMPANILLEROS: Sitio = { lugar: 'Plaza de los Campanilleros', lat: 36.985, lng: -5.93765 }
const AMERICA: Sitio = { lugar: 'Plaza de América', lat: 36.979889, lng: -5.935297 }
const SACRAMENTO: Sitio = { lugar: 'Sacramento', lat: 37.031209, lng: -5.904839 }
const SAN_LEANDRO: Sitio = { lugar: 'San Leandro', lat: 37.031138, lng: -5.994514 }
const enElCentro = (lugar: string): Sitio => ({ ...CONSTITUCION, lugar })
const LAS_CABEZAS = { municipio: 'Las Cabezas de San Juan', zona: 'valverde' as const }

const AYUNTAMIENTO = 'Ayuntamiento de Las Cabezas de San Juan'
const PROGRAMA = 'Navidad en Las Cabezas. Horarios aproximados.'

interface Acto {
  id: string
  inicio: string
  fin: string
  titulo: string
  resumen: string
  donde: Sitio
  categoria: Categoria
  escena?: TipoEscena
  organizador?: string
  descripcion?: string
  publico?: string
  paraNinos?: boolean
  consultarPrecio?: boolean
}

function acto(a: Acto): Evento {
  return {
    id: a.id, titulo: a.titulo, resumen: a.resumen,
    descripcion: a.descripcion ? `${a.descripcion}\n\n${PROGRAMA}` : `${a.resumen}\n\n${PROGRAMA}`,
    inicio: a.inicio, fin: a.fin, ...a.donde, ...LAS_CABEZAS,
    organizador: a.organizador ?? AYUNTAMIENTO, precio: null, publico: a.publico ?? 'Todos los públicos',
    categoria: a.categoria, escena: a.escena ?? CATEGORIAS.find((c) => c.id === a.categoria)!.escena,
    ...(a.paraNinos ? { paraNinos: true } : {}),
    ...(a.consultarPrecio ? { consultarPrecio: true } : {}),
  }
}

export const EVENTOS: Evento[] = [
  // Sábado 5 de diciembre
  acto({ id: 'pregon-de-navidad', inicio: '2026-12-05T20:30', fin: '2026-12-05T22:00', titulo: 'Pregón de la Navidad',
    resumen: 'Abre la Navidad cabeceña, con la actuación de un coro campanillero.', donde: TEATRO, categoria: 'charlas', escena: 'teatro' }),

  // Domingo 6 de diciembre
  acto({ id: 'zambomba-rociera', inicio: '2026-12-06T12:30', fin: '2026-12-06T16:00', titulo: 'Zambombá rociera solidaria',
    resumen: 'Villancicos, mosto y dulces a beneficio de quien más lo necesita.', donde: enElCentro('Casa Hermandad del Rocío'),
    categoria: 'fiestas', organizador: 'Hermandad del Rocío de Las Cabezas' }),

  // Sábado 12 de diciembre
  acto({ id: 'pestina-sacramento', inicio: '2026-12-12T12:00', fin: '2026-12-12T15:00', titulo: 'Pestiñá en Sacramento',
    resumen: 'Pestiños recién hechos y villancicos en la plaza de Sacramento.', donde: SACRAMENTO, categoria: 'fiestas',
    organizador: 'A. C. Los Pinos de Sacramento', paraNinos: true }),
  acto({ id: 'muestra-coros-campanilleros', inicio: '2026-12-12T19:00', fin: '2026-12-12T22:30', titulo: 'Muestra Local de Coros Campanilleros',
    resumen: 'Los coros del pueblo cantan sus villancicos en el Teatro Municipal.', donde: TEATRO, categoria: 'musica', escena: 'coro',
    consultarPrecio: true,
    descripcion: 'La gran noche de los campanilleros: los coros de las hermandades, las peñas y los barrios suben uno tras otro al escenario con sus guitarras, panderetas y bastones de cascabeles.\n\nCada coro canta sus villancicos de siempre y alguno nuevo, como hacen Los Canasteros desde 1986. Una muestra, no un concurso: aquí no gana nadie, canta todo el pueblo.' }),

  // Domingo 13 de diciembre
  acto({ id: 'un-ano-del-monumento', inicio: '2026-12-13T12:30', fin: '2026-12-13T14:30', titulo: 'Un año del monumento a los Campanilleros',
    resumen: 'Los coros vuelven a cantar juntos junto al grupo de bronce.', donde: CAMPANILLEROS, categoria: 'musica', escena: 'coro',
    descripcion: 'Hace un año más de 300 cantores estrenaron el monumento de la Plaza de los Campanilleros. Los coros vuelven a la plaza para cantarle juntos.' }),

  // Del 19 de diciembre al 2 de enero
  acto({ id: 'belen-viviente', inicio: '2026-12-19T17:00', fin: '2027-01-02T20:00', titulo: 'Belén Viviente',
    resumen: 'Vecinos de todas las edades dan vida al Belén. Varios días.', donde: enElCentro('Parque Juan Britto'),
    categoria: 'patrimonio', escena: 'iglesia', paraNinos: true,
    organizador: 'Hermandad del Cautivo y Asociación Belenista' }),

  // Sábado 19 de diciembre
  acto({ id: 'zambomba-san-isidro', inicio: '2026-12-19T13:00', fin: '2026-12-19T17:00', titulo: 'Zambombá de San Isidro',
    resumen: 'Villancicos de campanilleros y convivencia en la casa hermandad.', donde: enElCentro('Casa Hermandad de San Isidro'),
    categoria: 'fiestas', organizador: 'Hermandad de San Isidro Labrador' }),

  // Domingo 20 de diciembre
  acto({ id: 'pestina-plaza-de-america', inicio: '2026-12-20T12:00', fin: '2026-12-20T15:00', titulo: 'Pestiñá en la Plaza de América',
    resumen: 'El barrio prepara pestiños para todo el que se acerque.', donde: AMERICA, categoria: 'fiestas',
    organizador: 'A. V. Nueva Plaza de América', paraNinos: true }),
  acto({ id: 'zambomba-san-leandro', inicio: '2026-12-20T13:00', fin: '2026-12-20T17:00', titulo: 'Zambombá en San Leandro',
    resumen: 'Villancicos y convivencia en San Leandro.', donde: SAN_LEANDRO, categoria: 'fiestas' }),

  // Jueves 24 de diciembre
  acto({ id: 'campanilleros-nochebuena', inicio: '2026-12-24T12:00', fin: '2026-12-24T14:30', titulo: 'Campanilleros por el centro',
    resumen: 'Los coros cantan por las calles y las plazas en la mañana de Nochebuena.', donde: CAMPANILLEROS, categoria: 'musica',
    escena: 'coro', organizador: 'Coros campanilleros de Las Cabezas' }),

  // Jueves 31 de diciembre
  acto({ id: 'campanadas', inicio: '2026-12-31T23:30', fin: '2027-01-01T00:45', titulo: 'Campanadas de fin de año',
    resumen: 'Para despedir 2026 en la Plaza de la Constitución.', donde: CONSTITUCION, categoria: 'fiestas' }),

  // Viernes 1 de enero
  acto({ id: 'aniversario-riego', inicio: '2027-01-01T12:00', fin: '2027-01-01T13:00', titulo: '1 de enero de 1820: aniversario del Pronunciamiento',
    resumen: 'Lectura de la proclama de Riego junto a su escultura, en la Plaza de la Constitución.', donde: CONSTITUCION,
    categoria: 'patrimonio', escena: 'balcon',
    descripcion: 'El 1 de enero de 1820, desde un balcón de esta plaza, Rafael del Riego proclamó la Constitución de 1812. Una lectura de la proclama junto a su escultura, el mismo día y en la misma plaza.' }),

  // Sábado 2 de enero
  acto({ id: 'cartero-real', inicio: '2027-01-02T12:00', fin: '2027-01-02T14:00', titulo: 'El Cartero Real recibe la llave del pueblo',
    resumen: 'Los niños entregan sus cartas a los Reyes Magos.', donde: CONSTITUCION, categoria: 'ninos', escena: 'fiesta', paraNinos: true }),

  // Martes 5 de enero
  acto({ id: 'cabalgata-de-reyes', inicio: '2027-01-05T17:00', fin: '2027-01-05T21:00', titulo: 'Cabalgata de Reyes Magos',
    resumen: 'Desde las 17:00 por las calles de Las Cabezas.', donde: enElCentro('Recorrido por el pueblo'), categoria: 'fiestas', paraNinos: true }),

  // Miércoles 6 de enero
  acto({ id: 'cabalgata-sacramento', inicio: '2027-01-06T12:00', fin: '2027-01-06T14:00', titulo: 'Cabalgata de Reyes en Sacramento',
    resumen: 'Los Reyes Magos también pasan por Sacramento.', donde: SACRAMENTO, categoria: 'fiestas', paraNinos: true }),
  acto({ id: 'cabalgata-san-leandro', inicio: '2027-01-06T16:30', fin: '2027-01-06T18:30', titulo: 'Cabalgata de Reyes en San Leandro',
    resumen: 'Y por la tarde, en San Leandro.', donde: SAN_LEANDRO, categoria: 'fiestas', paraNinos: true }),
]

/**
 * Cuándo enseñar la agenda de ejemplo. La programación se ve en sus fechas reales; cuando ya ha
 * pasado entera, se mueve por semanas enteras para que la demostración siga teniendo planes.
 */
export function desfaseEjemplos(ahora = Date.now()) {
  const primero = Math.min(...EVENTOS.map((e) => Date.parse(`${e.inicio}:00Z`)))
  const ultimo = Math.max(...EVENTOS.map((e) => Date.parse(`${e.fin}:00Z`)))
  if (ultimo > ahora) return 0
  return Math.ceil((ahora + 86400_000 - primero) / (7 * 86400_000)) * 7 * 86400_000
}

/**
 * LUGARES E HISTORIAS DE EJEMPLO para la demostración y `npm run sembrar`.
 * Los lugares y sus datos son reales (las paradas de la yincana); los recuerdos y sus voces son inventados.
 */
export const LUGARES_EJEMPLO = [
  { slug: 'balcon-de-riego', nombre: 'El balcón de Riego', direccion: 'Plaza de la Constitución, frente al Ayuntamiento', lat: 36.98185, lng: -5.9407, anfitrion: 'Ayuntamiento',
    descripcion: 'Desde el balcón principal de esta casa, Rafael del Riego proclamó la Constitución de 1812 el 1 de enero de 1820. Así empezó el Trienio Liberal. Lo recuerda una placa de mármol de 1916.' },
  { slug: 'parroquia-de-san-juan-bautista', nombre: 'Parroquia de San Juan Bautista', direccion: 'En lo alto del pueblo', lat: 36.980681, lng: -5.940376, anfitrion: 'Parroquia',
    descripcion: 'Levantada entre 1762 y 1777 en lo más alto del pueblo, sobre las ruinas del antiguo castillo. Guarda el Cristo de la Vera Cruz, de Juan de Mesa (1624).' },
  { slug: 'plaza-de-los-campanilleros', nombre: 'Plaza de los Campanilleros', direccion: 'Calle Cantarranas con calle Ancha', lat: 36.985, lng: -5.93765, anfitrion: 'Ayuntamiento',
    descripcion: 'Un grupo en bronce recuerda a los coros del pueblo: una mujer con su pandereta, un niño con el bastón de cascabeles y un abuelo con la guitarra. Se estrenó en diciembre de 2025 con más de 300 cantores.' },
  { slug: 'capilla-de-san-roque', nombre: 'Capilla de San Roque', direccion: 'Calle Ancha', lat: 36.985782, lng: -5.937678, anfitrion: 'Parroquia',
    descripcion: 'Antigua ermita de comienzos del siglo XVII, rehecha en el XX. Aquí se venera Jesús Nazareno, cuya hermandad, de 1669, sale la madrugada del Viernes Santo.' },
  { slug: 'plaza-de-los-martires', nombre: 'Plaza de los Mártires del Pueblo', direccion: 'Plaza de los Mártires del Pueblo', lat: 36.985979, lng: -5.938096, anfitrion: 'Ayuntamiento',
    descripcion: 'Aquí está el busto de Rafael del Riego, de Juan Herrera, presentado en 1988: el año en que Las Cabezas se hermanó con Tineo, el concejo asturiano donde nació Riego.' },
]

export const HISTORIAS_EJEMPLO = [
  { lugar: 'balcon-de-riego', titulo: 'Aquí empezó todo', epoca: '1900–1936', autor: 'Manuel (ejemplo)',
    texto: 'Mi bisabuelo contaba lo que a él le contó su abuelo: que aquel primero de año la tropa formó en la plaza a las nueve de la mañana, con un frío que pelaba, y que desde el balcón se leyó la Constitución de 1812.\n\nEn casa lo decíamos con orgullo cada vez que pasábamos por delante: aquí empezó todo.' },
  { lugar: 'parroquia-de-san-juan-bautista', titulo: 'Donde estuvo el castillo', epoca: '1960–1980', autor: 'Carmen (ejemplo)',
    texto: 'Mi abuela decía que la iglesia está donde estuvo el castillo, y que por eso desde la puerta se ve toda la marisma. De chicas subíamos la cuesta corriendo para ver quién llegaba antes.' },
  { lugar: 'plaza-de-los-campanilleros', titulo: 'Ensayos en la cocina', epoca: '1980–2000', autor: '',
    texto: 'En diciembre la cocina de mi madre se llenaba de gente: guitarras, panderetas y el bastón de cascabeles de mi hermano chico, que no paraba de sonar. Ensayábamos los villancicos del coro hasta las tantas y luego salíamos a cantarlos por las casas.' },
  { lugar: 'capilla-de-san-roque', titulo: 'La madrugada del Nazareno', epoca: '1960–1980', autor: 'José (ejemplo)',
    texto: 'Mi padre me despertaba de madrugada el Viernes Santo para ver salir al Nazareno. Hacía frío y no se oía nada: solo los pasos y alguna saeta. Esa noche no dormía nadie en la calle Ancha.' },
  { lugar: 'plaza-de-los-martires', titulo: 'Los asturianos de Tineo', epoca: '1980–2000', autor: 'Dolores (ejemplo)',
    texto: 'Cuando el pueblo se hermanó con Tineo, la tierra de Riego, vino gente de Asturias y los recibimos en esta plaza. Mi marido se hizo amigo de uno, y durante años nos mandaba queso por Navidad y nosotros le mandábamos pestiños.' },
]
