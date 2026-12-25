import { Lungnavefur, type Lunga } from '../Senur'
import type { Senueigindi } from '../sena'

const STIG: Lunga[] = [
  { bakt: 0, veirur: 0, dauf: 0, vokvi: 0, bolga: 0 },
  { bakt: 0.8, veirur: 0, dauf: 0, vokvi: 0, bolga: 0.35 },
  { bakt: 0.9, veirur: 0, dauf: 0.9, vokvi: 0.22, bolga: 1 },
  { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.78, bolga: 1 },
  { bakt: 0, veirur: 0, dauf: 0.35, vokvi: 0.12, bolga: 0.2 },
  { bakt: 0.7, veirur: 0, dauf: 1, vokvi: 0.72, bolga: 1, meiraO2: true },
  { bakt: 0.08, veirur: 0, dauf: 0.25, vokvi: 0, bolga: 0.1 },
]
/** Lungnablöðrur í þversniði. */
export function Blodrur({ s, stig }: Senueigindi) { return <Lungnavefur s={STIG[s === 1 && stig === 1 ? 3 : stig]} /> }
