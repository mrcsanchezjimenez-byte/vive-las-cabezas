import ruta from './ruta.json'
import type { Parada } from './tipos'

/**
 * PARADAS PROPUESTAS Y RELATOS DE EJEMPLO. Los lugares son reales; los relatos y las voces
 * son inventados hasta tener los testimonios de verdad. No son datos históricos.
 */
export const PARADAS: Parada[] = [
  {
    numero: 1, nombre: 'El balcón de Riego', direccion: 'Plaza de la Constitución',
    lat: 36.98185, lng: -5.9407, escena: 'balcon', voz: 'Manuel (voz de ejemplo)',
    relato: 'Mi bisabuelo contaba que aquel primero de año de 1820 la tropa formó en esta plaza a las nueve de la mañana, con un frío que pelaba, y que desde el balcón se leyó la Constitución de 1812. En casa lo decíamos con orgullo: aquí empezó todo.',
    pregunta: '¿Qué se leyó desde el balcón aquel 1 de enero?',
    opciones: ['Un bando del alcalde', 'La Constitución de 1812', 'Una carta del rey'], correcta: 1,
    pistaSiguiente: 'Sube a lo más alto del pueblo: la parroquia de San Juan Bautista está a dos pasos.',
    metrosDesdeAnterior: 0,
  },
  {
    numero: 2, nombre: 'Parroquia de San Juan Bautista', direccion: 'En lo alto del pueblo',
    lat: 36.980681, lng: -5.940376, escena: 'iglesia', voz: 'Carmen (voz de ejemplo)',
    relato: 'Mi abuela decía que la iglesia está donde estuvo el castillo, y que por eso desde la puerta se ve toda la marisma. De chicas subíamos la cuesta corriendo para ver quién llegaba antes.',
    pregunta: 'Según la abuela de Carmen, ¿qué hubo antes donde está la iglesia?',
    opciones: ['Un mercado', 'Una plaza de toros', 'El castillo'], correcta: 2,
    pistaSiguiente: 'Baja hacia la calle Ancha y busca a los campanilleros de bronce, donde empieza la calle Cantarranas.',
    metrosDesdeAnterior: ruta.tramos[0],
  },
  {
    numero: 3, nombre: 'Plaza de los Campanilleros', direccion: 'Calle Cantarranas con calle Ancha',
    lat: 36.985, lng: -5.93765, escena: 'coro', voz: 'Rosario (voz de ejemplo)',
    relato: 'En diciembre la cocina de mi madre se llenaba de gente: guitarras, panderetas y el bastón de cascabeles de mi hermano chico, que no paraba de sonar. Ensayábamos los villancicos del coro hasta las tantas y luego salíamos a cantarlos por las casas.',
    pregunta: '¿Qué no paraba de sonar en la cocina de Rosario?',
    opciones: ['La zambomba del abuelo', 'La pandereta de su madre', 'El bastón de cascabeles'], correcta: 2,
    pistaSiguiente: 'Sigue por la calle Ancha hasta la capilla de San Roque.',
    metrosDesdeAnterior: ruta.tramos[1],
  },
  {
    numero: 4, nombre: 'Capilla de San Roque', direccion: 'Calle Ancha',
    lat: 36.985782, lng: -5.937678, escena: 'ermita', voz: 'José (voz de ejemplo)',
    relato: 'Mi padre me despertaba de madrugada el Viernes Santo para ver salir al Nazareno. Hacía frío y no se oía nada: solo los pasos y alguna saeta. Esa noche no dormía nadie en la calle Ancha.',
    pregunta: '¿Cuándo sale Jesús Nazareno?',
    opciones: ['El Domingo de Ramos', 'La madrugada del Viernes Santo', 'El Sábado Santo'], correcta: 1,
    pistaSiguiente: 'Última parada: la plaza de los Mártires del Pueblo, a la vuelta de la esquina, donde Riego tiene su busto.',
    metrosDesdeAnterior: ruta.tramos[2],
  },
  {
    numero: 5, nombre: 'Plaza de los Mártires del Pueblo', direccion: 'Plaza de los Mártires del Pueblo',
    lat: 36.985979, lng: -5.938096, escena: 'calle', voz: 'Dolores (voz de ejemplo)',
    relato: 'Cuando el pueblo se hermanó con Tineo, la tierra de Riego, vino gente de Asturias y los recibimos en esta plaza. Mi marido se hizo amigo de uno, y durante años nos mandaba queso por Navidad y nosotros le mandábamos pestiños.',
    pregunta: '¿Con qué concejo asturiano, la tierra de Riego, está hermanado el pueblo?',
    opciones: ['Tineo', 'Gijón', 'Cangas de Onís'], correcta: 0,
    pistaSiguiente: '',
    metrosDesdeAnterior: ruta.tramos[3],
  },
]

export const RUTA_PUNTOS = ruta.puntos as [number, number][]
export const RUTA_METROS = ruta.distancia
export const RUTA_MINUTOS = 45

export const obtenerParada = (numero: number) => PARADAS.find((p) => p.numero === numero)
