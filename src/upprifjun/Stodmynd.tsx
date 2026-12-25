import { Suspense } from 'react'
import Stodgrind from '../heim/Stodgrind'
import { Strigi, type Horn } from '../svid/Leiksvid'
import { svaediKafla } from './pottur'

const HORN: Horn = matchMedia('(max-width: 760px)').matches ? { fra: [0, 3.8, 33.5], a: [0, 2.5, 0] } : { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }
/** Beinagrind og vöðvar bak við spurningar úr stoðkerfinu. Svæði kaflans lýsast þegar synt er satt. */
export default function Stodmynd({ kafli, synt }: { kafli: string; synt: boolean }) {
  const S = svaediKafla(kafli)
  return <Strigi horn={HORN} hlidrun={0.07} min={1} max={44} ljomi={0.4} lysing="Beinagrind og vöðvar. Svæðið sem kaflinn fjallar um lýsist upp."><Suspense fallback={null}><Stodgrind synt nofn={false} lag={S.some((x) => x.startsWith('v_')) ? 'baedi' : 'bein'} valid={synt ? S : []} onVelja={() => {}} /></Suspense></Strigi>
}
