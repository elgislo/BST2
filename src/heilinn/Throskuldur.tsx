/** Blóð-heilaþröskuldurinn: háræð í heila, þelfrumurnar með þéttitengjum á milli,
 * fætur stjarnfrumnanna utan á og efnin sem reyna að komast út í vefinn.
 * Eigið hnitakerfi: æðin liggur eftir x-ásnum, innra borðið við y = ±0,85. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MJO, ror } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { Merki } from '../svid/Merki'

export type Leid = 'beint' | 'litid' | 'beri' | 'ekki'
export interface Efni { id: string; n: string; leid: Leid; litur: string }

/** Efnin sem hægt er að senda að veggnum. Leiðin er sú sem Guyton lýsir. */
export const EFNI: Efni[] = [
  { id: 'surefni', n: 'Súrefni', leid: 'beint', litur: '#7fd8ff' },
  { id: 'vatn', n: 'Vatn', leid: 'beint', litur: '#9fe8ff' },
  { id: 'alkohol', n: 'Alkóhól', leid: 'beint', litur: '#ffd27a' },
  { id: 'natrium', n: 'Natríum', leid: 'litid', litur: '#c0e070' },
  { id: 'sykur', n: 'Sykur', leid: 'beri', litur: '#ffb45a' },
  { id: 'levodopa', n: 'Levódópa', leid: 'beri', litur: '#f08ad0' },
  { id: 'protein', n: 'Prótein', leid: 'ekki', litur: '#e06a6a' },
]

const VEGGUR = 0.85, YTRA = 1.18, BERI_X = [-1.6, 1.4]
const LITIR = { thel: '#f0b9a8', tengi: '#ffe066', grunn: '#e8d7a8', stjarna: '#7fd0b8', peri: '#c79ae0', taug: '#ffb0a4' }

/** Sléttur hnöttur sem er teygður í sporöskju: notaður fyrir frumur og fætur. */
function Bolur({ p, s, litur, gegn = 1 }: { p: [number, number, number]; s: [number, number, number]; litur: string; gegn?: number }) {
  return <mesh position={p} scale={s} raycast={() => null}>
    <sphereGeometry args={[1, 20, 14]} />
    <meshPhysicalMaterial color={litur} roughness={0.45} clearcoat={0.4} transparent={gegn < 1} opacity={gegn} />
  </mesh>
}

/** Staða einnar agnar á sínum fasa. Skilar false þegar hún á ekki að sjást. */
function stada(i: number, p: number, leid: Leid, o: THREE.Object3D) {
  const s = ((i * 2654435761) % 1000) / 1000, s2 = ((i * 40503) % 997) / 997, s3 = ((i * 7919) % 991) / 991
  const upp = s2 > 0.5 ? 1 : -1
  const kemst = leid === 'beint' ? true : leid === 'beri' ? true : leid === 'litid' ? s3 < 0.18 : false
  const xm = leid === 'beri' ? BERI_X[s2 > 0.5 ? 0 : 1] : -3.4 + s * 6.4
  const y0 = (s3 - 0.5) * 1.3
  if (p < 0.5) { // á leið að veggnum
    const u = p / 0.5
    o.position.set(-4.9 + (xm + 4.9) * u, y0 + (upp * VEGGUR * 0.92 - y0) * u * u, (s - 0.5) * 0.5)
    return
  }
  const u = (p - 0.5) / 0.5
  if (kemst) o.position.set(xm + u * 0.5, upp * (VEGGUR * 0.92 + u * 1.9), (s - 0.5) * 0.5 * (1 - u))
  else o.position.set(xm + u * (4.9 - xm), upp * VEGGUR * 0.92 * (1 - u * u) + y0 * u * u, (s - 0.5) * 0.5)
}

export function Throskuldssena({ efni, valid, onVelja }: { efni: Efni; valid: string | null; onVelja: (id: string | null) => void }) {
  const N = 26
  const fas = useRef(0)
  useFrame((_, dt) => { fas.current = (fas.current + Math.min(dt, 0.05) * 0.26) % 1 })
  const fotur = useMemo(() => [-3.2, -1.1, 1.0, 3.1].map((x) => ror([[x - 0.95, YTRA + 0.02, 0], [x - 0.5, YTRA + 0.24, 0], [x + 0.5, YTRA + 0.24, 0], [x + 0.95, YTRA + 0.02, 0]] as [number, number, number][], 0.13, 30, 8)), [])
  const grunn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LITIR.grunn, roughness: 0.6, transparent: true, opacity: 0.5 }), [])
  const blod = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c0352f', roughness: 0.5, transparent: true, opacity: 0.22 }), [])
  const tengiEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LITIR.tengi, roughness: 0.3, emissive: LITIR.tengi, emissiveIntensity: 0.4 }), [])
  const beriEfni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6ad0a0', roughness: 0.3, emissive: '#6ad0a0', emissiveIntensity: 0.25 }), [])
  const FRUMUR = [-3.6, -1.8, 0, 1.8, 3.6], TENGI = [-2.7, -0.9, 0.9, 2.7]
  const smella = (id: string) => (e: { stopPropagation: () => void }) => { e.stopPropagation(); onVelja(valid === id ? null : id) }
  return <group>
    {/* Blóðið inni í æðinni */}
    <mesh position={[0, 0, 0]} material={blod} raycast={() => null}><boxGeometry args={[8.9, VEGGUR * 2, 1.4]} /></mesh>
    {/* Veggurinn: þelfrumur að ofan og neðan með þéttitengjum á milli */}
    {[1, -1].map((h) => <group key={h}>
      {FRUMUR.map((x) => <group key={x} onClick={smella('thel')} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
        <mesh position={[x, h * (VEGGUR + 0.16), 0]} scale={[0.86, 0.17, 0.62]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshPhysicalMaterial color={LITIR.thel} roughness={0.4} clearcoat={0.5} emissive={LITIR.thel} emissiveIntensity={valid === 'thel' ? 0.35 : 0.05} />
        </mesh>
      </group>)}
      {TENGI.map((x) => <mesh key={x} position={[x, h * (VEGGUR + 0.16), 0]} material={tengiEfni} onClick={smella('tengi')} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
        <boxGeometry args={[0.1, 0.3, 0.66]} />
      </mesh>)}
      <mesh position={[0, h * YTRA, 0]} material={grunn} raycast={() => null}><boxGeometry args={[8.9, 0.06, 1.3]} /></mesh>
      {BERI_X.map((x) => <mesh key={x} position={[x, h * (VEGGUR + 0.16), 0.33]} material={beriEfni} onClick={smella('beri')} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
        <cylinderGeometry args={[0.13, 0.13, 0.52, 12]} />
      </mesh>)}
      {fotur.map((g, k) => <mesh key={k} geometry={g} scale={[1, h, 1]} raycast={() => null}>
        <meshPhysicalMaterial color={LITIR.stjarna} roughness={0.4} clearcoat={0.3} transparent opacity={0.85} emissive={LITIR.stjarna} emissiveIntensity={valid === 'stjarna' ? 0.3 : 0.05} />
      </mesh>)}
    </group>)}
    {/* Stjarnfruman sjálf og taugafruman sem hún nærir */}
    <group onClick={smella('stjarna')} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
      <Bolur p={[-2.1, 2.35, 0]} s={[0.42, 0.42, 0.42]} litur={LITIR.stjarna} />
      <mesh geometry={useMemo(() => ror([[-2.1, 2.35, 0], [-2.4, 1.9, 0], [-3.2, 1.6, 0]] as [number, number, number][], 0.08, 20, 7), [])} raycast={() => null}><meshPhysicalMaterial color={LITIR.stjarna} roughness={0.5} /></mesh>
      <mesh geometry={useMemo(() => ror([[-2.1, 2.35, 0], [-1.6, 1.9, 0], [-1.1, 1.62, 0]] as [number, number, number][], 0.08, 20, 7), [])} raycast={() => null}><meshPhysicalMaterial color={LITIR.stjarna} roughness={0.5} /></mesh>
    </group>
    <Bolur p={[2.4, 2.5, 0]} s={[0.46, 0.46, 0.4]} litur={LITIR.taug} />
    {/* Pericyte liggur utan á veggnum undir grunnhimnunni */}
    <group onClick={smella('peri')} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}>
      <Bolur p={[0.2, -(VEGGUR + 0.42), 0]} s={[0.62, 0.17, 0.42]} litur={LITIR.peri} />
    </group>
    <Agnir n={N} litur={efni.litur} ljos={1.2} f={(i, _t, o) => {
      const p = ((i / N + fas.current) % 1 + 1) % 1
      stada(i, p, efni.leid, o)
      o.scale.setScalar(efni.id === 'protein' ? 1.5 : efni.id === 'levodopa' || efni.id === 'sykur' ? 1.15 : 0.85)
    }}><sphereGeometry args={[0.1, 10, 8]} /></Agnir>
    {!MJO && <Merki position={[-3.6, 1.05, 0.4]} texti="Þelfruma" hlid={-40} flokkur="lina" onSmell={() => onVelja(valid === 'thel' ? null : 'thel')} />}
    <Merki position={[-0.9, 1.08, 0.4]} texti="Þéttitengi" hlid={-40} flokkur="lina" onSmell={() => onVelja(valid === 'tengi' ? null : 'tengi')} />
    <Merki position={[-2.1, 2.5, 0]} texti="Stjarnfruma" hlid={-40} flokkur="lina" onSmell={() => onVelja(valid === 'stjarna' ? null : 'stjarna')} />
    <Merki position={[1.4, 1.2, 0.4]} texti="Flutningsprótein" hlid={44} flokkur="lina" onSmell={() => onVelja(valid === 'beri' ? null : 'beri')} />
    <Merki position={[0.2, -1.5, 0]} texti="Pericyte" hlid={-44} flokkur="lina" onSmell={() => onVelja(valid === 'peri' ? null : 'peri')} />
    <Merki position={[-3.4, -0.5, 0]} texti="Blóðið" flokkur="daufur" />
    <Merki position={[2.4, 2.6, 0]} texti="Taugafruma" hlid={40} flokkur="lina" />
  </group>
}
