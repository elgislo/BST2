import { useThree } from '@react-three/fiber'
import { Lidur } from '../../lyfin/vefir/sameiginlegt/lidur'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../Senur'
import type { Senueigindi } from '../sena'

/** b er bólga og e er skemmd á brjóski og beini. */
const STIG = [{ b: 0, e: 0, m: 'Þunn liðhimna' }, { b: 0.22, e: 0, m: 'Fyrstu ónæmisfrumurnar' }, { b: 0.75, e: 0.06, m: 'Bólgin liðhimna' }, { b: 1, e: 0.5, m: 'Pannus yfir brjóskinu' }, { b: 0.85, e: 1, m: 'Langvinn bólga' }]
/** Rofinn í „Hvað bilar“ sendir s 1 og stig 1. Þar á að sýna fulla bólgu án mikilla skemmda. */
export function Lidurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(a.b, 0.8), e = useMjukt(a.e, 0.6)
  return <group position={sima ? [0.2, 0.9, 0] : [0.7, 0, 0]} scale={sima ? 0.62 : 1}><Lidur b={b} e={e}>
    <Merki position={[-0.4, a.b > 0.5 ? 1.75 : 1.45, 0.3]} hlid={-60} texti={a.m} flokkur="lina fremst" /><Merki position={[0.02, -0.55, 0.2]} hlid={95} texti={a.e > 0.9 ? 'Eytt brjósk' : 'Brjósk'} flokkur="lina" /><Merki position={[-3.6, -0.3, 0.3]} texti="Bein" flokkur="daufur" />
  </Lidur></group>
}
