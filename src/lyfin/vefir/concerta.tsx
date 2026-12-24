import { Taugamot } from '../../taugar/Senur'
import { Ferja } from '../Senur'
import type { Senueigindi, Hlutaeigindi } from '../sena'
import { DOP } from '../efni/adhd'
import { X, Klukkuas } from './sameiginlegt/dagur'

/** Taugamótin: boð kemur niður símann og ferjur sækja boðefnið aftur, nema lyfið loki þeim. */
export const Mot = ({ lyf, k }: Senueigindi) => <Taugamot litur={DOP} ahrif={1} brottnam="upptaka" hindrad={lyf} keyrsla={k} />
export const Ferjan = ({ lyf }: Senueigindi) => <Ferja hver="dat" lyf={lyf} litur={DOP} />
/** Hvenær dagsins lyfið virkar. */
export function Dagslina({ gildi: k }: Hlutaeigindi) {
  return <svg viewBox="0 0 340 74" className="ferilgraf" role="img" aria-label="Lyfið virkar frá um 1 til 2 klukkustundum eftir inntöku og í 10 til 12 klukkustundir">
    <rect x={X(0)} y="22" width={X(16) - X(0)} height="18" rx="9" fill="#3a1c28" /><defs><linearGradient id="dl"><stop offset="0" stopColor="#ff9ad0" stopOpacity=".1" /><stop offset=".1" stopColor="#ff9ad0" /><stop offset=".84" stopColor="#ff9ad0" /><stop offset="1" stopColor="#ff9ad0" stopOpacity=".1" /></linearGradient></defs>
    <rect x={X(1)} y="22" width={X(12) - X(1)} height="18" fill="url(#dl)" /><circle cx={X(k)} cy="31" r="8" fill="#fff" /><Klukkuas y={62} /><text x={X(6.5)} y="14" textAnchor="middle">Lyfið virkar</text>
  </svg>
}
