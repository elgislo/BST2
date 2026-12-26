/** Tveggja punkta prófið: tvær nálar á húð, nemarnir undir þeim og virknin sem þeir vekja í berkinum.
 * Eigið hnitakerfi: húðin er við y = 0 og barkarröðin við y = 3,1. Breiddin er 8 einingar og
 * mælikvarðinn fer eftir staðnum, svo sama myndin nær bæði yfir millimetra og sentimetra. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../svid/Merki'
import { MJO } from '../lifur/efni'
import { STADIR, virkni, type Stadur } from './skyn'

const BREIDD = 8, BARKUR_Y = 3.1, N_FRUMUR = 61, STUKA_Y = 1.5
/** Hve margir millimetrar rúmast í einni einingu. */
export const SKALI: Record<Stadur, number> = { fingur: 0.5, bak: 14 }
const LITUR = { hud: '#f0b9a8', nemi: '#ffd84a', nal: '#cfd8e8', barkur: '#d8a89c', virk: '#ff7a4a', braut: '#8fd0e8', stuka: '#9ab4e8' }

/** Nemarnir í húðinni: margir á fingurgómi, fáir á baki. */
function nemar(stadur: Stadur) {
  const n = stadur === 'fingur' ? 44 : 9, u: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const s = Math.sin(i * 127.1) * 43758.5453, r = s - Math.floor(s)
    u.push([(i / (n - 1) - 0.5) * BREIDD * 0.96 + (r - 0.5) * (BREIDD / n) * 0.7, (((i * 7) % 5) / 5 - 0.5) * 1.5])
  }
  return u
}

export function Punktasena({ stadur, fjarlaegd, hlidar }: { stadur: Stadur; fjarlaegd: number; hlidar: boolean }) {
  const sk = SKALI[stadur], b = STADIR[stadur].breidd / sk
  const d = Math.min(fjarlaegd / sk, BREIDD * 0.88)
  const nem = useMemo(() => nemar(stadur), [stadur])
  const efni = useMemo(() => ({
    hud: new THREE.MeshPhysicalMaterial({ color: LITUR.hud, roughness: 0.6, clearcoat: 0.2 }),
    nemi: new THREE.MeshPhysicalMaterial({ color: LITUR.nemi, roughness: 0.3, emissive: LITUR.nemi, emissiveIntensity: 0.3 }),
    nal: new THREE.MeshPhysicalMaterial({ color: LITUR.nal, roughness: 0.25, metalness: 0.6 }),
    barkur: new THREE.MeshPhysicalMaterial({ color: LITUR.barkur, roughness: 0.55, transparent: true, opacity: 0.55 }),
    braut: new THREE.MeshPhysicalMaterial({ color: LITUR.braut, roughness: 0.4, transparent: true, opacity: 0.4, emissive: LITUR.braut, emissiveIntensity: 0.25 }),
    stuka: new THREE.MeshPhysicalMaterial({ color: LITUR.stuka, roughness: 0.35, transparent: true, opacity: 0.8, emissive: LITUR.stuka, emissiveIntensity: 0.3 }),
  }), [])
  // Frumurnar í berkinum: hæðin og ljóminn fylgja virkninni.
  const frumur = useRef<THREE.InstancedMesh>(null)
  const o = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => new THREE.Color(), [])
  const grunnur = useMemo(() => new THREE.Color('#5a4048'), []), heitt = useMemo(() => new THREE.Color(LITUR.virk), [])
  useFrame(() => {
    const m = frumur.current
    if (!m) return
    for (let i = 0; i < N_FRUMUR; i++) {
      const x = (i / (N_FRUMUR - 1) - 0.5) * BREIDD
      const v = Math.min(1.6, virkni(x, d, b, hlidar))
      o.position.set(x, BARKUR_Y + (v * 0.6) / 2, 0)
      o.scale.set(1, Math.max(0.04, v * 0.6), 1)
      o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      m.setColorAt(i, c.copy(grunnur).lerp(heitt, Math.min(1, v * 0.9)))
    }
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <group>
    {/* Húðin og nemarnir */}
    <mesh position={[0, -0.3, 0]} material={efni.hud} raycast={() => null}><boxGeometry args={[BREIDD, 0.5, 2.6]} /></mesh>
    {nem.map(([x, z], i) => <mesh key={i} position={[x, -0.06, z]} material={efni.nemi} raycast={() => null}><sphereGeometry args={[0.075, 10, 8]} /></mesh>)}
    {/* Nálarnar tvær */}
    {[-1, 1].map((h) => <group key={h} position={[(h * d) / 2, 0, 0]}>
      <mesh position={[0, 0.75, 0]} material={efni.nal} raycast={() => null}><cylinderGeometry args={[0.035, 0.035, 1.4, 10]} /></mesh>
      <mesh position={[0, 0.0, 0]} material={efni.nal} raycast={() => null}><coneGeometry args={[0.055, 0.3, 10]} /></mesh>
    </group>)}
    {/* Brautin upp: um stúkuna og í börkinn, á sama stað í röðinni */}
    {[-1, 1].map((h) => <group key={`b${h}`} position={[(h * d) / 2, 0, -0.5]}>
      <mesh position={[0, (BARKUR_Y - 0.2) / 2 + 0.2, 0]} material={efni.braut} raycast={() => null}>
        <cylinderGeometry args={[0.022, 0.022, BARKUR_Y - 0.4, 8]} />
      </mesh>
      <mesh position={[0, STUKA_Y, 0]} material={efni.stuka} raycast={() => null}><sphereGeometry args={[0.17, 14, 12]} /></mesh>
    </group>)}
    {/* Barkarröðin */}
    <mesh position={[0, BARKUR_Y - 0.12, 0]} material={efni.barkur} raycast={() => null}><boxGeometry args={[BREIDD + 0.4, 0.14, 0.9]} /></mesh>
    <instancedMesh ref={frumur} args={[undefined, undefined, N_FRUMUR]} raycast={() => null}>
      <boxGeometry args={[BREIDD / N_FRUMUR - 0.02, 1, 0.52]} />
      <meshPhysicalMaterial roughness={0.4} emissiveIntensity={0.5} toneMapped={false} />
    </instancedMesh>
    <Merki position={[-BREIDD / 2 + (MJO ? 1.1 : -0.1), 0.1, 0]} texti="Húðin" hlid={MJO ? 0 : -34} flokkur="daufur" />
    <Merki position={[(-d) / 2, STUKA_Y, -0.5]} texti="Stúkan" hlid={MJO ? -18 : -34} flokkur="lina" />
    <Merki position={[-BREIDD / 2 + (MJO ? 1.1 : -0.1), BARKUR_Y, 0]} texti="Skynbörkurinn" hlid={MJO ? 0 : -34} flokkur="lina" />
  </group>
}
