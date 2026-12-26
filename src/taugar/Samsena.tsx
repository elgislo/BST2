/** Senan í flipanum Samlagning: frumubolur með griplum, mótum á þeim og síma niður úr símahólnum.
 *  Mótin sem skjóta lýsa, spennan í bolnum sést á litnum og boðspennan fer niður símann ef
 *  þröskuldi er náð. Hermunin sjálf er í samlagning.ts. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { Merki } from '../svid/Merki'
import { MJO } from '../lifur/efni'
import { HVILD, THROSK, kviknar, spenna, type Lysing } from './samlagning'

type P3 = [number, number, number]
/** Griplurnar: hver er ferill út frá bolnum. */
const GRIPLUR: P3[][] = [
  [[0, 0.8, 0], [-0.5, 2.0, 0.3], [-1.3, 3.1, 0.5], [-2.2, 3.9, 0.2]],
  [[0, 0.9, 0], [0.4, 2.1, -0.2], [0.9, 3.3, -0.5], [1.5, 4.3, -0.3]],
  [[-0.6, 0.6, 0.2], [-1.6, 1.5, 0.6], [-2.6, 2.1, 0.9], [-3.6, 2.5, 0.7]],
  [[0.7, 0.5, 0.1], [1.8, 1.2, 0.4], [2.9, 1.7, 0.2], [3.8, 2.2, -0.2]],
  [[0.1, 0.9, 0.3], [0.2, 2.2, 0.9], [0.1, 3.4, 1.4], [-0.4, 4.4, 1.6]],
]
const N_ORV = 20, N_HAM = 8
const SIMI: P3[] = [[0, -0.9, 0], [0, -1.9, 0], [0.2, -3.2, 0], [0.3, -4.6, -0.2], [0.2, -6.0, -0.3]]

function ferlar(p: P3[][]) { return p.map((q) => new THREE.CatmullRomCurve3(q.map((x) => new THREE.Vector3(...x)), false, 'centripetal')) }

/** Staðir mótanna á griplunum. Örvandi mót dreifast út eftir þeim, hamlandi sitja neðar. */
function motastadir(g: THREE.CatmullRomCurve3[], n: number, fra: number, til: number) {
  return Array.from({ length: n }, (_, i) => {
    const c = g[i % g.length], u = fra + ((Math.floor(i / g.length) + 0.5) / Math.ceil(n / g.length)) * (til - fra)
    const p = c.getPointAt(Math.min(0.98, u)), t = c.getTangentAt(Math.min(0.98, u))
    const hlid = new THREE.Vector3(0, 1, 0).cross(t).normalize().applyAxisAngle(t, i * 2.4)
    return p.clone().addScaledVector(hlid, 0.17)
  })
}

export function Samsena({ l, keyrsla, hradi = 0.05 }: { l: Lysing; keyrsla: number; hradi?: number }) {
  const g = useMemo(() => ferlar(GRIPLUR), [])
  const simi = useMemo(() => new THREE.CatmullRomCurve3(SIMI.map((x) => new THREE.Vector3(...x)), false, 'centripetal'), [])
  const rum = useMemo(() => ({
    griplur: g.map((c) => new THREE.TubeGeometry(c, 40, 0.11, 8)),
    simi: new THREE.TubeGeometry(simi, 60, 0.13, 8),
    orv: motastadir(g, N_ORV, 0.25, 0.96),
    ham: motastadir(g, N_HAM, 0.06, 0.3),
  }), [g, simi])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.45, clearcoat: 0.4, emissive: '#ff8a5c', emissiveIntensity: 0 }), [])
  const simefni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.45, clearcoat: 0.4, emissive: '#ffc45a', emissiveIntensity: 0 }), [])
  const kv = useMemo(() => kviknar(l), [l])
  const klukka = useRef(-1), sidast = useRef(keyrsla)
  const bod = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (sidast.current !== keyrsla) { sidast.current = keyrsla; klukka.current = 0 }
    if (klukka.current < 0) { efni.emissiveIntensity = 0; simefni.emissiveIntensity = 0; if (bod.current) bod.current.visible = false; return }
    klukka.current += (dt * 1000) * hradi
    const t = klukka.current, v = spenna(t, l)
    // Liturinn á bolnum fylgir spennunni: því nær þröskuldi, því bjartari.
    const hlut = Math.max(0, Math.min(1, (v - HVILD) / (THROSK - HVILD)))
    efni.emissiveIntensity = hlut * 0.9
    const bil = kv === null ? 0 : (t - kv) * 0.9
    simefni.emissiveIntensity = kv !== null && t >= kv ? Math.max(0, 1 - bil * 0.08) : 0
    if (bod.current) {
      const u = kv === null ? -1 : bil / 26
      bod.current.visible = u >= 0 && u <= 1
      if (u >= 0 && u <= 1) bod.current.position.copy(simi.getPointAt(Math.min(0.999, u)))
    }
    if (t > (l.lotur - 1) * l.bil + 60) klukka.current = -1
  })
  // Hve mörg mót eru að skjóta núna, til að lýsa réttum fjölda.
  const virk = (i: number, n: number) => {
    const t = klukka.current
    if (t < 0 || i >= n) return 0
    let s = 0
    for (let k = 0; k < l.lotur; k++) { const t0 = k * l.bil; if (t >= t0) s = Math.max(s, Math.max(0, 1 - (t - t0) / 6)) }
    return s
  }
  return <group position={[0, 0.6, 0]}>
    <mesh material={efni} raycast={() => null}><sphereGeometry args={[0.95, 32, 24]} /></mesh>
    {rum.griplur.map((x, i) => <mesh key={i} geometry={x} material={efni} raycast={() => null} />)}
    <mesh geometry={rum.simi} material={simefni} raycast={() => null} />
    {/* Símahóllinn: mjókkandi háls þar sem boðspennan kviknar */}
    <mesh position={[0, -1.05, 0]} rotation={[Math.PI, 0, 0]} material={simefni} raycast={() => null}><coneGeometry args={[0.46, 1.0, 20, 1, true]} /></mesh>
    {/* Mótin sjálf. Dauf þegar þau þegja, björt meðan þau skjóta. */}
    <Agnir n={N_ORV} litur="#ff8a5c" r={0.15} ljos={1.4} f={(i, _t, o) => { o.position.copy(rum.orv[i]); const s = virk(i, l.orvandi); o.scale.setScalar(0.55 + s * 0.75); return true }} />
    <Agnir n={N_HAM} litur="#6fb8ff" r={0.15} ljos={1.4} f={(i, _t, o) => { o.position.copy(rum.ham[i]); const s = virk(i, l.hamlandi); o.scale.setScalar(0.55 + s * 0.75); return true }} />
    <mesh ref={bod} visible={false}><sphereGeometry args={[0.22, 16, 12]} /><meshBasicMaterial color="#ffd27a" toneMapped={false} /></mesh>
    <Merki position={[0, 0.3, 0.95]} texti="Frumubolur" hlid={-44} flokkur="lina" />
    {!MJO && <Merki position={[rum.orv[3].x, rum.orv[3].y + 0.2, rum.orv[3].z]} texti="Örvandi mót" hlid={44} flokkur="lina" ord="Taugamót" />}
    {!MJO && <Merki position={[rum.ham[1].x, rum.ham[1].y, rum.ham[1].z]} texti="Hamlandi mót" hlid={-44} flokkur="lina" ord="Taugamót" />}
    <Merki position={[0.1, -1.25, 0.4]} texti="Símahóll" hlid={44} flokkur="lina" />
    <Merki position={[0.2, -5.4, -0.3]} texti="Sími" hlid={-44} flokkur="daufur" />
  </group>
}
