import { Suspense, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Leiksvid } from '../../svid/Leiksvid'
import { Klukkan } from '../../svid/hradi'
import { Atfruma, Bein, Bfruma, BLEK, Hjalparfruma, Hostarkirtill, LJOS, Motefnahetja, Likfruma, Minnisfruma, Plasmafruma, Synifruma, Tfruma, Veira, type Dsvip, type Svip } from './form'
import { Ljos, Penni } from './penni'
import './saga.css'
import { Mal } from '../../components/Mal'

const ALLIR: Svip[] = ['glott', 'hissa', 'hraedd', 'reid', 'glad', 'slapp', 'daud'], umferd = () => ALLIR[Math.floor(performance.now() / 1600) % ALLIR.length]
const DALLIR: Dsvip[] = ['venju', 'glott', 'leitar', 'oskur', 'sigur', 'fyla'], dumferd = () => DALLIR[Math.floor(performance.now() / 1600) % DALLIR.length]
const PERSONUR: [string, string, ReactNode][] = [
  ['hjalp', 'T-hjálparfruma', <Hjalparfruma />], ['drap', 'T-drápsfruma', <Tfruma g="drap" svip={dumferd} position={[0, -0.2, 0]} scale={1.15} />], ['baeli', 'T-bælifruma', <Tfruma g="baeli" krona={false} scale={1.2} />],
  ['b', 'B-fruma', <Bfruma position={[0, -0.3, 0]} />], ['plasma', 'Plasmafruma', <Plasmafruma position={[0, -0.3, 0]} scale={0.92} beygja={(s) => 0.5 + 0.5 * Math.sin(s * 3.2)} />],
  ['syni', 'Sýnifruma', <Synifruma />], ['sykt', 'Sýkt fruma', <Likfruma svip={umferd} scale={1.2} />], ['veira', 'Sýkillinn', <Veira svip={umferd} scale={0.95} />], ['hetja', 'Mótefni', <Motefnahetja position={[0, 0.4, 0]} scale={0.88} />], ['minni', 'Minnisfruma', <Minnisfruma scale={0.8} opin={() => Math.max(0, Math.min(1, Math.sin(performance.now() / 1300) * 1.5))} />],
  ['bein', 'Beinið', <Bein scale={0.62} />], ['kirtill', 'Hóstarkirtill', <Hostarkirtill />], ['at', 'Átfruma', <Atfruma scale={1.5} />],
]
/** Vinnusíða til að skoða fullgerðar persónur frá öllum hliðum. Ekki hluti af sögunni sjálfri. */
export default function Personur({ heim }: { heim: () => void }) {
  const [v, setV] = useState(0), [, nafn, hlutur] = PERSONUR[v]
  return <div className="saga"><Leiksvid titill="Persónur" heim={heim} ham="p" hamir={[['p', '']]} onHam={() => {}} lykill="p" blad={<><p className="talning">Til yfirferðar</p><h2>{nafn}</h2><Mal>Dragðu til að snúa og skrunaðu til að færa þig nær.</Mal><div className="takkar">{PERSONUR.map(([id, n], i) => <button key={id} type="button" className={i === v ? 'adal' : ''} onClick={() => setV(i)}>{n}</button>)}</div></>}>
    <Canvas flat dpr={[1, 2]} camera={{ fov: 30, near: 0.1, far: 50, position: [0.3, 0.7, 7.6] }} role="img" aria-label={nafn}>
      <Klukkan /><color attach="background" args={['#100a18']} /><Ljos /><Penni blek={BLEK} ljos={LJOS} />
      <Suspense fallback={null}><group key={v}>{hlutur}</group></Suspense><OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={14} />
    </Canvas></Leiksvid></div>
}
