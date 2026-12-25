import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Leiksvid } from '../../svid/Leiksvid'
import { Klukkan } from '../../svid/hradi'
import { Hjalparfruma } from './form'
import './saga.css'

/** Vinnusíða til að skoða fullgerðar persónur frá öllum hliðum. Ekki hluti af sögunni sjálfri. */
export default function Personur({ heim }: { heim: () => void }) {
  return <div className="saga"><Leiksvid titill="Persónur" heim={heim} ham="p" hamir={[['p', '']]} onHam={() => {}} lykill="p" blad={<><p className="talning">Til yfirferðar</p><h2>T-hjálparfruman</h2><p className="meginmal">Dragðu til að snúa henni og skrunaðu til að færa þig nær.</p><div className="takkar"><button type="button" className="adal" onClick={() => { location.hash = '/onaemissaga' }}>Sjá hana í sögunni</button></div></>}>
    <Canvas flat dpr={[1, 2]} camera={{ fov: 30, near: 0.1, far: 50, position: [0.3, 0.7, 7.6] }} role="img" aria-label="T-hjálparfruma með hjálm, sólgleraugu og vindil">
      <Klukkan /><color attach="background" args={['#100a18']} /><ambientLight intensity={1.5} /><directionalLight position={[-5, 9, 10]} intensity={1.9} />
      <Suspense fallback={null}><Hjalparfruma /></Suspense><OrbitControls makeDefault enablePan={false} minDistance={3} maxDistance={14} />
    </Canvas></Leiksvid></div>
}
