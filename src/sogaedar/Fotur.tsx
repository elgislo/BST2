import { useEffect, useState } from 'react'
import { bida } from '../svid/hradi'
import '../auga/auga.css'

/** Það sem maðurinn finnur: fótleggurinn og ökklinn bólgna með bjúgnum. Þumall skilur eftir hola meðan vökvinn er laus í vefnum. */
export function Fotur({ b, thrysta }: { b: number; thrysta: number }) {
  const [hola, setHola] = useState(0)
  // Holan fyllist aftur á nokkrum sekúndum þegar vökvinn rennur til baka úr vefnum í kring.
  useEffect(() => { if (!thrysta) return; setHola(b > 0.08 ? 1 : 0.15); return bida(() => setHola(0), b > 0.08 ? 4200 : 400) }, [thrysta])
  const k = 1 + 0.8 * b, x = (v: number) => 160 + (v - 160) * k
  const legg = `M${x(142)} 6 C${x(140)} 40 ${x(138)} 70 ${x(141)} 96 C${x(142)} 104 ${x(138)} 110 ${x(128)} 118 L${70 - 20 * b} 122 C${52 - 16 * b} 124 ${46 - 14 * b} 134 ${58 - 10 * b} 140 L${x(196)} 140 C${x(200)} 124 ${x(186)} 112 ${x(182)} 98 C${x(184)} 70 ${x(182)} 40 ${x(180)} 6 Z`
  return <figure className="sjonin"><svg viewBox="0 0 320 146" role="img" aria-label={b < 0.05 ? 'Fótleggurinn er eðlilegur' : b < 0.4 ? 'Ökklinn er aðeins bólginn' : 'Fótleggurinn er mjög bólginn'}>
    <rect width="320" height="146" fill="#1b1420" /><path d="M0 141 H320" stroke="#3a2d40" strokeWidth="2" />
    <path d={legg} fill={b > 0.4 ? '#e2a996' : '#d9a28e'} style={{ transition: 'd .5s, fill .5s' }} />
    <path d={`M${x(150)} 20 C${x(149)} 50 ${x(148)} 80 ${x(151)} 100`} stroke="#b07f6e" strokeWidth="1.5" fill="none" opacity={Math.max(0, 0.6 - b)} />
    <circle cx={x(183)} cy="108" r={4 + 2 * b} fill="#c48d7b" opacity={Math.max(0, 0.7 - 1.2 * b)} />
    {hola > 0 && <ellipse cx={x(172)} cy="84" rx={6 + 4 * b} ry={4 + 3 * b} fill="#8e5e52" opacity={0.75 * hola} style={{ transition: 'opacity 3.5s' }} />}
  </svg><figcaption>{b < 0.05 ? 'Fótleggurinn, eðlilegur' : hola > 0.5 ? 'Holan eftir þumalinn situr eftir' : b < 0.4 ? 'Ökklinn bólgnar' : 'Fótleggurinn er þrútinn'}</figcaption></figure>
}
