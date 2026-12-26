import { Bledlar, HUDFITA } from './efni'

/** Fitan undir húðinni á líkamanum í Hormónunum. Sótt sér, því punktarnir eru um 100 kB. */
export default function Hudfita() {
  return <><Bledlar b={HUDFITA.bak} /><Bledlar b={HUDFITA.fram} /></>
}
