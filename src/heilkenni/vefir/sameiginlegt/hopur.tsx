/** Hópar af klæddu fólki fyrir heilkennin. */
import { Barn } from '../../../raskanir/vefir/sameiginlegt/Barn'
import { Svid, type P3 } from '../../../raskanir/vefir/sameiginlegt/Heilanet'
import { slembi } from '../../../svid/Leiksvid'

export const HAR = ['#5a3a28', '#2a1c18', '#a8703a', '#1c1418', '#7a4a2a'], HUD = ['#e2b48c', '#c48a62', '#f0c8a4', '#8a5a40', '#d8a47c']
/** Tíu manns. merkt eru númer þeirra sem eru í litnum. vaxin: 0 ung börn, 1 eldri börn, 2 fullorðin. */
export function Tiu({ merkt, litur, vaxin }: { merkt: number[]; litur: string; vaxin: number }) {
  const full = vaxin === 2
  return <Svid y={0.25}>{Array.from({ length: 10 }, (_, i) => { const aftar = i < 5, k = i % 5; return <Barn key={i + (full ? 'f' : 'b')} fullord={full} s={full ? 1.12 : vaxin ? 1.65 : 1.4} p={[(k - 2) * 1.45 + (aftar ? 0.35 : -0.2), aftar ? 0.15 : -2.35, aftar ? -0.9 : 0.8]} snun={[0, (slembi(i, 3) - 0.5) * 0.7, 0]} bolur={merkt.includes(i) ? litur : '#5a7a88'} buxur={i % 2 ? '#3a4a68' : '#4a4058'} har={HAR[(i * 3) % 5]} hud={HUD[(i * 2) % 5]} stelling={(t) => ({ hofud: 0.06 * Math.sin(t * 1.3 + i), armarF: 0.16 * Math.sin(t * 1.1 + i * 2), armarU: 0.05 })} /> })}</Svid>
}
/** Ein fullorðin manneskja sem talar. */
export const Fullordin = ({ p, y, bolur, i, s = 1.6 }: { p: P3; y: number; bolur: string; i: number; s?: number }) => <Barn fullord s={s} p={p} snun={[0, y, 0]} bolur={bolur} har={HAR[i % 5]} hud={HUD[(i * 2) % 5]} stelling={(t) => ({ hofud: 0.08 * Math.sin(t * 1.7 + i), armarF: 0.25 + 0.2 * Math.sin(t * 1.4 + i * 2), armarU: 0.08 })} />
export const Krakki = ({ p, y, bolur, i, s = 1.6 }: { p: P3; y: number; bolur: string; i: number; s?: number }) => <Barn s={s} p={p} snun={[0, y, 0]} bolur={bolur} har={HAR[i % 5]} hud={HUD[(i * 2) % 5]} stelling={(t) => ({ hofud: 0.09 * Math.sin(t * 1.9 + i), armarF: 0.2 + 0.2 * Math.sin(t * 1.6 + i * 2), armarU: 0.1 })} />
