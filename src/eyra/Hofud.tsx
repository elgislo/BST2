import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'
import { AFTARI, FREMRI, HLIDLAEGU, type P3, type Pipa } from './snid'

/** Höfuðið. Miðjan er milli hljóðhimnanna, 1 eining = 10 mm, x til vinstri hjá manneskjunni, y upp og z fram. */
export const EYRAX = 3.85
export function Hofud({ gler, styrkur = 0.5 }: { gler?: boolean; styrkur?: number }) {
  const g = useNet('hofud'), m = useMemo(() => (gler ? glerefni('#ffb9a0', styrkur) : vefjaefni({ a: '#c08e7a', b: '#ae7c69', tid: 0.12, hryf: 0, gljai: 0.3 })), [gler, styrkur])
  useEffect(() => () => m.dispose(), [m])
  return <><mesh geometry={g.hud} material={m} raycast={() => null} renderOrder={gler ? 6 : 0} /><mesh geometry={g.eyru} material={m} raycast={() => null} renderOrder={gler ? 6 : 0} /></>
}
/** Augun. f skilar snúningi þeirra sem vigri í radíönum. */
export function Augu({ f }: { f: () => THREE.Vector3 }) {
  const r = useRef<(THREE.Group | null)[]>([]), q = useMemo(() => new THREE.Quaternion(), []), a = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => { a.copy(f()); const l = a.length(); if (l > 1e-5) q.setFromAxisAngle(a.divideScalar(l), l); else q.identity(); r.current.forEach((x) => x?.quaternion.copy(q)) })
  return <>{[-3.1, 3.1].map((x, i) => <group key={x} ref={(e) => { r.current[i] = e }} position={[x, 1.05, 6.8]}><mesh raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /><meshPhysicalMaterial color="#b8aca6" roughness={0.45} clearcoat={0.4} envMapIntensity={0.3} /></mesh>{([[1.235, 0.5, '#3a7aa8'], [1.25, 0.23, '#0a060a']] as const).map(([r, w, c]) => <mesh key={c} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[r, 40, 12, 0, Math.PI * 2, 0, w]} /><meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>)}</group>)}</>
}

export interface Bogi { id: 'hlidlaeg' | 'fremri' | 'aftari'; nafn: string; pipa: Pipa; ampulla: number; litur: string; ferill: THREE.CatmullRomCurve3; as: THREE.Vector3; sa: number }
const bogi = (id: Bogi['id'], nafn: string, pipa: Pipa, ampulla: number, litur: string): Bogi => {
  const p = pipa.map((x) => new THREE.Vector3(x[0], x[1], x[2])), m = p.reduce((a, b) => a.add(b), new THREE.Vector3()).multiplyScalar(1 / p.length), as = new THREE.Vector3(), ferill = new THREE.CatmullRomCurve3(p.map((x) => x.clone().multiplyScalar(0.1)))
  for (let i = 0; i < p.length - 1; i++) as.add(p[i].clone().sub(m).cross(p[i + 1].clone().sub(m)))
  const l = ferill.getLengths(400); return { id, nafn, pipa, ampulla, litur, ferill, as: as.normalize(), sa: l[Math.round((ampulla / (p.length - 1)) * 400)] / l[400] }
}
/** Ásinn í hverjum hring vísar í þá snúningsátt sem eykur boðin í hægra eyranu. Vinstra eyrað er speglað. */
export const BOGAR = [bogi('hlidlaeg', 'Hliðlægu göngin', HLIDLAEGU, 1, '#58c0f0'), bogi('fremri', 'Fremri göngin', FREMRI, 6, '#ffb24a'), bogi('aftari', 'Aftari göngin', AFTARI, 7, '#c58cff')]
export const speglun = (v: THREE.Vector3) => new THREE.Vector3(v.x, -v.y, -v.z)
export const VM: P3 = [0.75, 0.35, -0.3]
/** Völundarhúsið stækkað á sínum stað í höfðinu. */
export function Voelundur({ hlid = -1, k = 3, birta = 1, kudungur = true, dofna, children }: { hlid?: -1 | 1; k?: number; birta?: number; kudungur?: boolean; dofna?: Bogi['id'][]; children?: ReactNode }) {
  const g = useNet('eyra'), m = useMemo(() => Object.fromEntries([...BOGAR.map((b) => [b.id, glerefni(b.litur, 1.1)]), ['bolur', glerefni('#8ce0d4', 0.8)], ['kud', glerefni('#a896ff', 0.55)]]) as Record<string, THREE.ShaderMaterial>, [])
  useFrame((_, dt) => { for (const b of BOGAR) { const u = m[b.id].uniforms.s; u.value += ((dofna?.includes(b.id) ? 0.28 : 1.1) * birta - u.value) * Math.min(1, dt * 4) } })
  return <group scale={[-hlid, 1, 1]}><group position={[-EYRAX + VM[0], VM[1], VM[2]]} scale={k}><group position={[-VM[0], -VM[1], -VM[2]]}>
    <mesh geometry={g.hlidlaegu} material={m.hlidlaeg} raycast={() => null} renderOrder={4} /><mesh geometry={g.fremri} material={m.fremri} raycast={() => null} renderOrder={4} /><mesh geometry={g.aftari} material={m.aftari} raycast={() => null} renderOrder={4} />
    <mesh geometry={g.skjoda} material={m.bolur} raycast={() => null} renderOrder={4} /><mesh geometry={g.posi} material={m.bolur} raycast={() => null} renderOrder={4} />{kudungur && <mesh geometry={g.kudungur} material={m.kud} raycast={() => null} renderOrder={4} />}
    {children}</group></group></group>
}
/** Cupula í biðunni: hlaupkenndur flipi sem svignar þegar vökvinn þrýstir á hana. c er jákvætt þegar boðin aukast. */
export function Kupa({ b, c }: { b: Bogi; c: () => number }) {
  const r = useRef<THREE.Group>(null), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffe6a0', emissive: '#ffb030', emissiveIntensity: 0.2, transparent: true, opacity: 0.92, roughness: 0.2, clearcoat: 1 }), []), [p, q] = useMemo(() => { const p = b.ferill.getPointAt(b.sa), t = b.ferill.getTangentAt(b.sa), mid = b.ferill.getPointAt((b.sa + 0.5) % 1).sub(p), u = mid.sub(t.clone().multiplyScalar(mid.dot(t))).normalize(), w = new THREE.Matrix4().makeBasis(t, u, t.clone().cross(u)); return [p.addScaledVector(u, -0.085), new THREE.Quaternion().setFromRotationMatrix(w)] as const }, [b])
  useFrame(() => { const v = THREE.MathUtils.clamp(c(), -1.2, 1.2); if (r.current) r.current.rotation.z = 0.75 * v; m.emissiveIntensity = 0.15 + 1.5 * Math.max(0, v); m.color.set('#ffe6a0').lerp(new THREE.Color('#5a6a90'), Math.max(0, -v) * 0.8) })
  return <group position={p} quaternion={q}><group ref={r}><mesh position={[0, 0.085, 0]} scale={[0.026, 0.09, 0.075]} material={m} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh></group></group>
}
