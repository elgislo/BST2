import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { MJO } from './Likon'
import { nyrAstand, Thver, THVERHORN, tstadur, type Astand } from './Thver'

type Syn = 'hringur' | 'kvef'
/** Skiptin verða á tveggja til þriggja tíma fresti. Hér er heil umferð fimm tímar. */
const TIMAR = 5, sveifla = (t: number) => 0.5 + 0.46 * Math.tanh(2.2 * Math.sin((t / TIMAR) * Math.PI * 2)) / Math.tanh(2.2)
export const hlutur = (a: Astand) => { const [h, v] = a.op.map((x) => x ** 2.4 + 1e-4); return h / (h + v) }
function Stjorn({ A, syn, klst }: { A: React.RefObject<Astand>; syn: Syn; klst: number }) { useFrame((_, dt) => { const a = A.current!, k = Math.min(1, dt * 2.4), s = sveifla(klst), m = syn === 'kvef' ? [0.94, 0.86] : [s, 1 - s]; a.th[0] += (m[0] - a.th[0]) * k; a.th[1] += (m[1] - a.th[1]) * k; a.rodi += ((syn === 'kvef' ? 1 : 0) - a.rodi) * k }); return null }
export default function Skeljar({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hringur', 'kvef'] as const, 'hringur')), [klst, setKlst] = useState(1.2), A = useRef<Astand>(nyrAstand()), s = sveifla(klst), stifl = s > 0.6 ? 'hægri' : s < 0.4 ? 'vinstri' : null
  return <Leiksvid {...ramma} lykill={`${syn}${stifl}`} blad={<><Takkar merki="Sýn" kostir={[['hringur', 'Nasirnar skiptast á'], ['kvef', 'Kvef']]} gildi={syn} velja={setSyn} />
    <h2>{syn === 'kvef' ? 'Báðar stíflast í einu' : stifl ? `Meira loft fer um ${stifl === 'hægri' ? 'vinstri' : 'hægri'} nösina` : 'Skiptin standa yfir'}</h2>{syn === 'hringur' && <p className="latina">Nasal cycle</p>}
    <Mal>{syn === 'kvef' ? <>Æðarnar í skeljunum þenjast út báðum megin og fylla gangana. Stíflan er því mest þrútin slímhúð, ekki hor. <H b="Gr 1082" r={['eccles20']} /></> : <>Slímhúðin þrútnar öðrum megin og hjaðnar hinum megin, og svo skiptir. Hjá flestum fullorðnum gerist þetta allan daginn án þess að þeir taki eftir því. <H r={['pendolino18']} /></>}</Mal>
    <Maelar merki={[['Hægri nös', '#7fc8ff'], ['Vinstri nös', '#7fc8ff']]} f={() => { const h = hlutur(A.current); return syn === 'kvef' ? [[A.current.op[0], 'lítið loft'], [A.current.op[1], 'lítið loft']] : [[h, `${Math.round(h * 100)}% loftsins`], [1 - h, `${100 - Math.round(h * 100)}% loftsins`]] }} />
    {syn === 'hringur' && <Sledi n="Tíminn líður" v={klst} set={setKlst} max={10} step={0.05} gildi={`${Math.floor(klst)} klst.`} />}
    <Mal className="smatt">{syn === 'kvef' ? <>Þegar lítið loft kælir slímhúðina hitnar hún í átt að 37 °C. Margar kvefveirur fjölga sér verr við þann hita, svo stíflan gæti verið vörn. Það er tilgáta. Sjáðu hvernig <a href="#/lyf/xylometazolin">nefúði</a> dregur æðarnar saman. <H r={['eccles20']} /></> : <>Skiptin verða á tveggja til þriggja tíma fresti hjá þeim sem hafa reglulegan takt. Hlutföllin eru reiknuð úr opinu í líkaninu. <H r={['patel14']} /></>}</Mal></>}>
    <Strigi horn={THVERHORN} hlidrun={0.13} min={4} max={70} ljomi={0.2} lysing="Nefið skorið þvert með þrjár nefskeljar hvorum megin"><Suspense fallback={null}>
      <Stjorn A={A} syn={syn} klst={klst} /><Thver A={A} />
      <Merki position={tstadur(-7, -16, 3)} hlid={-150} texti="Neðsta nefskel" flokkur="lina fremst" /><Merki position={tstadur(5.4, -6, 3)} hlid={40} texti="Miðja nefskelin" flokkur="lina" />{!MJO && <><Merki position={tstadur(-4.4, 6, 3)} hlid={-140} texti="Efsta nefskel" flokkur="lina" /><Merki position={tstadur(0, -23, 3)} hlid={150} texti="Miðsnesi" flokkur="lina" /><Merki position={tstadur(27, -16, 0)} texti="Kinnhola" flokkur="daufur" /><Merki position={tstadur(-30, 10, 2)} texti="Auga" flokkur="daufur" /><Merki position={tstadur(-24, 43, 2)} texti="Heili" flokkur="daufur" /><Merki position={tstadur(10.5, 8, 2)} hlid={35} texti="Ethmoidal cells" flokkur="lina daufur" /><Merki position={tstadur(4.6, 18, 2)} hlid={50} texti="Lyktarklumba" flokkur="lina daufur" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}
