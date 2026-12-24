import { Taugamot } from '../../taugar/Senur'
import { Ferja } from '../Senur'
import type { Senueigindi, Hlutaeigindi } from '../sena'

const SER = '#ffc24a'
/** Taugamótin: boð kemur niður símann og ferjur sækja boðefnið aftur, nema lyfið loki þeim. */
export const Mot = ({ lyf, k }: Senueigindi) => <Taugamot litur={SER} ahrif={1} brottnam="upptaka" hindrad={lyf} keyrsla={k} />
export const Ferjan = ({ lyf }: Senueigindi) => <Ferja hver="sert" lyf={lyf} litur={SER} />
/** Bremsan dofnar og boðin styrkjast á nokkrum vikum. */
export function Vikugraf({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 14 + w * 52, Y = (y: number) => 112 - y * 92, br = (w: number) => 0.12 + 0.78 * Math.exp(-((w / 2.4) ** 2)), bod = (w: number) => 0.2 + 0.7 * (1 - br(w)) , d = (f: (w: number) => number, m: number) => Array.from({ length: 61 }, (_, i) => (i / 60) * m).map((w, i) => `${i ? 'L' : 'M'}${X(w).toFixed(1)},${Y(f(w)).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Bremsan dofnar og boðin styrkjast á nokkrum vikum"><path className="as" d="M14 14V112H330" />{[[br, '#8fb8ff'], [bod, '#ffc24a']].map(([f, c]) => <g key={c as string}><path d={d(f as (w: number) => number, 6)} fill="none" stroke={c as string} strokeWidth="2" opacity=".28" /><path d={d(f as (w: number) => number, Math.max(0.05, v))} fill="none" stroke={c as string} strokeWidth="3.5" /><circle cx={X(v)} cy={Y((f as (w: number) => number)(v))} r="5.5" fill={c as string} /></g>)}<text x="252" y="88" style={{ fill: '#8fb8ff' }}>Bremsa</text><text x="200" y="22" style={{ fill: '#ffc24a' }}>Serótónínboð</text><text x="14" y="132">Byrjun</text><text x="326" y="132" textAnchor="end">6 vikur</text></svg>
}
