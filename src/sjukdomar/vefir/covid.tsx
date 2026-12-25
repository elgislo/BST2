import { Lungnavefur, type Lunga } from '../Senur'
import type { Senueigindi } from '../sena'
import { Innras, Tenging, Veiran } from '../Vorn'
import type { Horn } from '../../svid/Leiksvid'
import { Naer } from './sameiginlegt/naer'

const HEILT: Lunga = { bakt: 0, veirur: 0, dauf: 0, vokvi: 0, bolga: 0 }, VEIKT: Lunga = { bakt: 0, veirur: 0.9, dauf: 0.35, vokvi: 0.3, bolga: 1, himna: true, tappar: true }
const G: Horn = { fra: [0.4, 0, 17.5], a: [0.8, -0.75, 0] }, H = { lunga: { fra: [0.8, 0.2, 14.5], a: [0.3, -0.3, 0] }, veira: { fra: [0.6, 0.4, 11.5], a: [0.5, 0, 0] }, festing: { fra: [1.6, 1, 16.5], a: [0.7, -0.4, 0] } } satisfies Record<string, Horn>
export function Lungun({ s }: Senueigindi) { return <Lungnavefur s={s ? VEIKT : HEILT} /> }
/** 0 til 5 er leið veirunnar. 6 er bóluefni, 7 dexametasón og 8 súrefni. */
export function Ferill({ stig: n }: Senueigindi) {
  if (n === 1) return <Naer key="v" g={G} h={H.veira}><Veiran bolusett={false} /></Naer>
  if (n === 2 || n === 6) return <Naer key="f" g={G} h={H.festing}><Tenging bolusett={n === 6} /></Naer>
  if (n === 3 || n === 4) return <Innras skref={n === 3 ? 0 : 1} bolusett={false} />
  return <Naer key="l" g={G} h={H.lunga}><Lungnavefur s={n === 0 ? HEILT : n === 7 ? { ...VEIKT, vokvi: 0.14, bolga: 0.45, dauf: 0.15 } : n === 8 ? { ...VEIKT, meiraO2: true } : VEIKT} /></Naer>
}
