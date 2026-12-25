import type { Senueigindi } from '../sena'
import { Slegill, type Astand } from './sameiginlegt/slegill'

const STIG: Astand[] = [
  { hol: 1.3, veggur: 0.55, kraftur: 0.44, slog: 72, merki: 'Eðlilegur veggur' },
  { hol: 1.05, veggur: 0.95, kraftur: 0.42, slog: 76, merki: 'Þykkari veggur' },
  { hol: 1.5, veggur: 0.8, kraftur: 0.33, slog: 96, merki: 'Hraðari sláttur' },
  { hol: 1.72, veggur: 0.6, kraftur: 0.21, slog: 104, merki: 'Holið þenst út' },
  { hol: 1.95, veggur: 0.42, kraftur: 0.11, slog: 108, merki: 'Mikið blóð situr eftir' },
]
/** Rofinn í „Hvað bilar“ sendir s 1 og stig 1. Þar á að sýna bilað hjarta. */
export const Dela = ({ s, stig }: Senueigindi) => <Slegill a={STIG[s === 1 ? 4 : stig]} />
