import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { MJO } from './Auga'
import { Framauga } from './Framauga'
import { SPURN } from './spurn'

const HORN: Horn = { fra: [0, 0.6, MJO ? 17 : 14], a: [0, MJO ? -2.6 : 0, 0] }
/** Augað lítur í kringum sig og eltir bendilinn þegar hann hreyfist. */
function Horfandi() {
  const g = useRef<[number, number]>([0, 0]), m = useRef<[number, number]>([0, 0]), t = useRef(0)
  useFrame(({ pointer }, dt) => {
    t.current -= dt; if (t.current < 0) { t.current = 0.9 + Math.random() * 1.8; m.current = pointer.lengthSq() > 0 ? [-pointer.x * 0.5, pointer.y * 0.35] : [(Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.4] }
    const k = Math.min(1, dt * 18); g.current[0] += (m.current[0] - g.current[0]) * k; g.current[1] += (m.current[1] - g.current[1]) * k
  })
  return <Framauga p={() => 2.6} snu={() => g.current} />
}
export default function Profa({ ramma }: { ramma: Rammi }) {
  return <Leiksvid {...ramma} lykill="prof" blad={<Prof spurningar={SPURN} />}><Strigi horn={HORN} hlidrun={0.12} ljomi={0.2} lysing="Auga sem horfir á þig"><Horfandi /></Strigi></Leiksvid>
}
