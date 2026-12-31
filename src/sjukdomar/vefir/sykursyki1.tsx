import type { Senueigindi } from '../sena'
import { Briseyjan, type Eyja } from './sameiginlegt/briseyja'

const STIG: Eyja[] = [
  { beta: 1, staerd: 1, insulin: 0.45, sykur: 0.22, mylildi: 0, tfrumur: 0, merki: 'Betafrumur' },
  { beta: 0.85, staerd: 1, insulin: 0.45, sykur: 0.22, mylildi: 0, tfrumur: 0.55, merki: 'T-frumur komnar inn' },
  { beta: 0.45, staerd: 0.96, insulin: 0.32, sykur: 0.3, mylildi: 0, tfrumur: 1, merki: 'Betafrumum fækkar' },
  { beta: 0.09, staerd: 0.88, insulin: 0.14, sykur: 0.9, mylildi: 0, tfrumur: 0.8, merki: 'Barn: flestar horfnar' },
  { beta: 0, staerd: 0.78, insulin: 0, sykur: 1, mylildi: 0, tfrumur: 0.12, merki: 'Alfafrumur eftir' },
]
/** Rofinn í „Hvað bilar“ sendir aðeins 0 og 1 sem stig, og þar á sjúkt að sýna árásina í fullum gangi. */
export const Aras = ({ s, stig }: Senueigindi) => <Briseyjan e={STIG[s === 1 && stig === 1 ? 2 : stig]} />
