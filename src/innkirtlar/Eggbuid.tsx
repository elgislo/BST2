import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { HR } from '../svid/hradi'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { geislar } from './eggbu'
import { Vefurinn } from './Eggbuvefur'
import { MJO } from './Likon'

interface Stada { tsh: number; stopp: boolean; dagar: number; forsja: number }
const HORMON = '#ffe07a', DAGAR = 75
function Senan({ s }: { s: React.MutableRefObject<Stada> }) {
  const h = useRef(0.5), magn = useRef(1)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05) * (HR.stopp ? 0 : 1), x = s.current; h.current += (x.tsh - h.current) * Math.min(1, dt0 * 2)
    if (x.stopp) { x.dagar += dt * 9; x.forsja = Math.max(0, x.forsja - (dt * 9 * (0.55 + 0.9 * x.tsh)) / DAGAR) } else { x.dagar = 0; x.forsja += (1 - x.forsja) * Math.min(1, dt * 0.8) }
    magn.current += (x.forsja - magn.current) * Math.min(1, dt0 * 4)
  })
  const ut = () => (s.current.forsja > 0.02 ? h.current : 0)
  return <Vefurinn h={h} magn={magn} hradi={1}>
    {/* Colloiddropar sem frumurnar taka upp og leysa í sundur */}
    <Agnir n={60} litur="#f0a850" ljos={0.2} f={(i, t, o) => { if (slembi(i, 1) > ut() * 1.1) return false; const [r0, r1] = geislar(h.current), w = i * 2.4, u = (slembi(i, 2) + t * 0.12) % 1, r = r0 + (r1 - r0) * u * 0.8; o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.33); o.scale.setScalar(0.085 * Math.min(1, u * 8) * (1 - u)) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Agnir n={130} litur={HORMON} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > ut() * 1.05) return false; const [, r1] = geislar(h.current), w = i * 2.4 + 0.3, u = (slembi(i, 4) + t * 0.1) % 1, r = r1 - 0.3 + u * 1.1; o.position.set(Math.cos(w + u * 0.12) * r, Math.sin(w + u * 0.12) * r, 0.36 + 0.2 * u); o.scale.setScalar(0.055 * Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 12, 10]} /></Agnir>
    <Merki position={[0, 0.2, 0.4]} texti="Colloid" flokkur="daufur" /><Merki position={[2.55, 1.35, 0.4]} hlid={90} texti="Eggbúsfruma" flokkur="lina" />
    {!MJO && <><Merki position={[-3.7, -0.4, 0.7]} hlid={-70} texti="Háræð" flokkur="lina" /><Merki position={[-3.1, 2.05, 0.5]} hlid={-110} texti="C-fruma" flokkur="lina" /><Merki position={[5.9, 2.4, 0]} texti="Annað eggbú" flokkur="daufur" /></>}
  </Vefurinn>
}
export default function Eggbuid({ ramma }: { ramma: Rammi }) {
  const [tsh, setT] = useState(0.5), [stopp, setS] = useState(false), s = useRef<Stada>({ tsh: 0.5, stopp: false, dagar: 0, forsja: 1 }); s.current.tsh = tsh; s.current.stopp = stopp
  const lagt = tsh < 0.3, hatt = tsh > 0.7
  return <Leiksvid {...ramma} lykill={`${lagt}${hatt}${stopp}`} blad={<><h2>{stopp ? 'Hvað ef hormónasmíðin stöðvast?' : lagt ? 'Frumurnar leggjast flatar' : hatt ? 'Frumurnar rísa og éta colloidið' : 'Hormónin eru geymd í miðjunni'}</h2>
    <Mal>{stopp ? <>Fyrst gerist lítið. Fullbúin hormón bíða í colloidinu og endast í tvo til þrjá mánuði. Fólk finnur því ekki fyrir skortinum fyrr en löngu síðar. <H b="Gu 909" /></> : lagt ? <>Án TSH hægir allt á sér. Lítið losnar af hormónum og colloidið situr eftir. <H b="Gu 914" /></> : hatt ? <>TSH fjölgar frumunum, stækkar þær og herðir á öllum skrefum smíðinnar. Hormón losna innan hálftíma. <H b="Gu 914" /></> : <>Kirtillinn er gerður úr örsmáum kúlum, um 0,1 til 0,3 mm í þvermál. Eitt lag af frumum lykur um colloid þar sem T3 og T4 eru geymd. <H b="Gu 907" /></>}</Mal>
    {!stopp && !lagt && !hatt && <Mal className="smatt">Líkaminn þarf stöðugt T3 og T4 til að halda efnaskiptunum gangandi. Heiladingullinn stýrir kirtlinum með TSH. Dragðu sleðann og sjáðu hvernig frumurnar svara. <H b="Gu 907, 914" /></Mal>}
    <Sledi n="TSH" v={tsh} set={setT} gildi={lagt ? 'lítið' : hatt ? 'mikið' : 'venjulegt'} />
    <div className="takkar"><button type="button" className={stopp ? 'adal' : undefined} onClick={() => setS(!stopp)}>{stopp ? 'Hefja smíði aftur' : 'Hvað ef hormónasmíðin stöðvast?'}</button></div>
    <Maelar merki={[['Hæð frumna', '#ff9a8a'], ['Birgðir', '#f0a850'], ['T3 og T4 út', HORMON]]} f={() => [[0.12 + 0.88 * tsh], [s.current.forsja * (tsh > 0.5 ? 1 - (tsh - 0.5) : 1), stopp ? `dagur ${Math.min(999, Math.round(s.current.dagar))}` : ''], [s.current.forsja > 0.02 ? 0.05 + 0.95 * tsh : 0]]} />
    <Mal className="smatt">Á milli eggbúanna sitja C-frumur. Þær búa til kalsítónín, sem hemur beinátsfrumur. <H b="314, 317" /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [-3, 2, 24] : [-4.5, 2.4, 17], a: [0, MJO ? -2.6 : 0, 0] }} hlidrun={0.12} min={4} max={60} ljomi={0.22} lysing="Skorið eggbú í skjaldkirtli með colloidi í miðju og háræðum í kring"><Suspense fallback={null}><Senan s={s} /></Suspense></Strigi>
  </Leiksvid>
}
