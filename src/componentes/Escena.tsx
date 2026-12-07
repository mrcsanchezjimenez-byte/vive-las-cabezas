import { useId, type ReactNode } from 'react'
import type { TipoEscena } from '../datos/tipos'

/** Ilustraciones de sustitución, con el estilo del diseño, hasta tener fotos reales. */
const C = { cielo: '#DCEEF8', suelo: '#BEDCC6', fachada: '#FFFFFF', sombra: '#EEE8EA', oscuro: '#3D1A22', madera: '#B34A5B', tejado: '#D4A23C', piedra: '#6F7F78', rojo: '#A8322A', rojoOscuro: '#7E241E', agua: '#8EC6E6' }

function Personas({ xs, y = 128 }: { xs: number[]; y?: number }) {
  return (
    <g fill={C.oscuro}>
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x} cy={y} r="8" />
          <rect x={x - 8} y={y + 8} width="16" height="30" rx="7" />
        </g>
      ))}
    </g>
  )
}

function Guirnalda() {
  const puntos = [40, 90, 140, 190, 240, 290]
  return (
    <g>
      <path d="M0 26 Q 160 66 320 22" fill="none" stroke={C.oscuro} strokeWidth="1.5" />
      {puntos.map((x, i) => {
        const y = 28 + 14 * Math.sin((x / 320) * Math.PI)
        return <path key={x} d={`M${x - 8} ${y}h16l-8 14z`} fill={i % 2 ? C.tejado : C.rojo} />
      })}
    </g>
  )
}

function Edificio({ x, y, an, al, ventanas = 2 }: { x: number; y: number; an: number; al: number; ventanas?: number }) {
  const hueco = an / (ventanas + 1)
  return (
    <g>
      <rect x={x} y={y} width={an} height={al} fill={C.fachada} />
      <rect x={x - 3} y={y - 6} width={an + 6} height="7" fill={C.tejado} />
      {Array.from({ length: ventanas }, (_, i) => (
        <rect key={i} x={x + hueco * (i + 1) - 7} y={y + 14} width="14" height="20" fill={C.madera} />
      ))}
    </g>
  )
}

const ESCENAS: Record<TipoEscena, ReactNode> = {
  fiesta: (<><Guirnalda /><Personas xs={[60, 115, 170, 225, 270]} y={112} /></>),
  iglesia: (
    <>
      <Edificio x={50} y={92} an={220} al={78} ventanas={4} />
      <rect x="135" y="30" width="50" height="140" fill={C.fachada} />
      <path d="M130 32 L160 8 L190 32z" fill={C.tejado} />
      <circle cx="160" cy="58" r="9" fill={C.madera} />
      <path d="M146 170v-32a14 14 0 0 1 28 0v32z" fill={C.oscuro} />
    </>
  ),
  ermita: (
    <>
      <rect x="85" y="74" width="150" height="96" fill={C.fachada} />
      <path d="M78 76 L160 40 L242 76z" fill={C.tejado} />
      <rect x="148" y="16" width="24" height="30" fill={C.fachada} />
      <path d="M146 18 L160 6 L174 18z" fill={C.tejado} />
      <path d="M142 170v-40a18 18 0 0 1 36 0v40z" fill={C.oscuro} />
    </>
  ),
  calle: (
    <>
      <path d="M0 20 L110 62 V170 H0z" fill={C.sombra} />
      <path d="M320 20 L210 62 V170 H320z" fill={C.fachada} />
      <rect x="110" y="62" width="100" height="108" fill={C.fachada} />
      <rect x="140" y="88" width="40" height="82" fill={C.madera} />
      <rect x="22" y="72" width="34" height="44" fill={C.madera} />
      <rect x="264" y="72" width="34" height="44" fill={C.madera} />
      <circle cx="160" cy="150" r="5" fill={C.oscuro} />
    </>
  ),
  comercio: (
    <>
      <rect x="30" y="34" width="260" height="136" fill={C.fachada} />
      <rect x="30" y="34" width="260" height="20" fill={C.tejado} />
      <rect x="46" y="66" width="110" height="18" fill={C.rojo} />
      <rect x="46" y="84" width="110" height="86" fill={C.madera} />
      <rect x="190" y="72" width="30" height="36" fill={C.oscuro} />
      <rect x="230" y="72" width="30" height="36" fill={C.oscuro} />
    </>
  ),
  laguna: (
    <>
      <path d="M0 118 Q60 96 120 110 T240 104 T320 112 V150 H0z" fill="#9CC79F" />
      <ellipse cx="160" cy="152" rx="150" ry="16" fill={C.agua} />
      <path d="M40 150c4-18 8-18 12 0M58 150c3-14 6-14 9 0M262 150c4-20 8-20 12 0M280 150c3-12 6-12 9 0" stroke={C.madera} strokeWidth="2.5" fill="none" />
      <path d="M150 58c8-6 14-6 20 0c6-6 12-6 20 0" stroke={C.oscuro} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M200 40c6-5 11-5 16 0c5-5 10-5 16 0" stroke={C.oscuro} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M118 128l10-22 6 4-4 18" fill={C.rojo} />
      <circle cx="129" cy="102" r="4" fill={C.rojo} />
    </>
  ),
  balcon: (
    <>
      <rect x="40" y="30" width="240" height="140" fill={C.fachada} />
      <rect x="36" y="24" width="248" height="9" fill={C.tejado} />
      <rect x="132" y="50" width="56" height="62" rx="2" fill={C.madera} />
      <rect x="118" y="108" width="84" height="7" fill={C.oscuro} />
      <path d="M122 115v-24M134 115v-24M146 115v-24M158 115v-24M170 115v-24M182 115v-24M194 115v-24M120 91h80" stroke={C.oscuro} strokeWidth="2" />
      <rect x="62" y="56" width="34" height="46" fill={C.madera} />
      <rect x="224" y="56" width="34" height="46" fill={C.madera} />
      <rect x="140" y="126" width="40" height="44" fill={C.oscuro} />
      <rect x="146" y="38" width="28" height="9" rx="1.5" fill="#EEF1EF" stroke={C.piedra} />
      <path d="M200 46h18v40" stroke={C.oscuro} strokeWidth="2" fill="none" />
      <path d="M218 48h26l-5 8 5 8h-26z" fill={C.rojo} />
    </>
  ),
  coro: (
    <>
      <path d="M40 150 Q160 92 280 150z" fill={C.fachada} />
      <rect x="148" y="112" width="24" height="38" fill={C.piedra} />
      <Personas xs={[78, 118, 202, 242]} y={104} />
      <circle cx="160" cy="88" r="9" fill={C.oscuro} />
      <rect x="151" y="97" width="18" height="18" rx="7" fill={C.oscuro} />
      <circle cx="96" cy="128" r="9" fill="none" stroke={C.tejado} strokeWidth="3" />
      <circle cx="96" cy="119" r="1.8" fill={C.tejado} /><circle cx="104" cy="128" r="1.8" fill={C.tejado} /><circle cx="88" cy="128" r="1.8" fill={C.tejado} />
      <path d="M224 104l14 28" stroke={C.tejado} strokeWidth="3" strokeLinecap="round" />
      <circle cx="223" cy="102" r="3" fill={C.tejado} /><circle cx="229" cy="114" r="2.6" fill={C.tejado} /><circle cx="234" cy="124" r="2.6" fill={C.tejado} />
      <path d="M268 40v30a8 6 0 1 1-4-5V46l24-6v24a8 6 0 1 1-4-5V34z" fill={C.tejado} />
    </>
  ),
  teatro: (
    <>
      <rect x="0" y="0" width="320" height="24" fill={C.rojoOscuro} />
      <path d="M0 0h70c0 60-20 110-70 150zM320 0h-70c0 60 20 110 70 150z" fill={C.rojo} />
      <ellipse cx="160" cy="165" rx="130" ry="18" fill={C.oscuro} />
      <Personas xs={[135, 185]} y={102} />
    </>
  ),
  musica: (
    <>
      <path d="M50 150 Q160 60 270 150z" fill={C.fachada} />
      <Personas xs={[90, 135, 185, 230]} y={106} />
      <path d="M268 40v34a9 7 0 1 1-5-6V48l28-7v28a9 7 0 1 1-5-6V34z" fill={C.tejado} />
    </>
  ),
  libro: (
    <>
      <path d="M160 70 C130 50 80 50 50 62v92c30-12 80-12 110 8z" fill={C.fachada} />
      <path d="M160 70 C190 50 240 50 270 62v92c-30-12-80-12-110 8z" fill="#F3F8F5" />
      <path d="M160 70v92" stroke={C.oscuro} strokeWidth="2" />
      <path d="M72 84c20-5 48-5 68 4M72 102c20-5 48-5 68 4M180 88c20-9 48-9 68-4M180 106c20-9 48-9 68-4" stroke={C.madera} strokeWidth="3" fill="none" />
    </>
  ),
  casa: (
    <>
      <Edificio x={60} y={70} an={200} al={100} ventanas={3} />
      <path d="M50 66 L160 28 L270 66z" fill={C.tejado} />
      <rect x="215" y="26" width="16" height="30" fill={C.madera} />
      <rect x="143" y="122" width="34" height="48" fill={C.oscuro} />
    </>
  ),
}

export function Escena({ tipo, clase = '' }: { tipo: TipoEscena; clase?: string }) {
  const id = useId()
  return (
    <svg className={`escena ${clase}`} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración de sustitución">
      <defs>
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.9" fill={C.madera} opacity="0.16" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill={C.cielo} />
      <rect width="320" height="180" fill={`url(#${id})`} />
      <rect y="150" width="320" height="30" fill={C.suelo} />
      {ESCENAS[tipo]}
    </svg>
  )
}
