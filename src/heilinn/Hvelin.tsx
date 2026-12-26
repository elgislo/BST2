/** Hvelin tvö, hvelatengslin á milli og leiðin frá sjónsviði inn í hvelið hinum megin.
 * Sama hnitakerfi og í Heilamynd.tsx: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z.
 * Málstöðvarnar eru í vinstra hveli (+x) hjá um 95% fólks. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Braut } from './Heilamynd'

const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad']
const MIDJA: P3 = [0, 7, -0.08]
/** Hvar málstöðvarnar sitja og hvar höndin er stýrt. */
export const STADIR: Record<string, P3> = {
  mal: [0.62, 7.14, 0.3], hlust: [0.66, 7.1, -0.38], hreyfiV: [0.42, 7.5, 0.08], hreyfiH: [-0.42, 7.5, 0.08],
  sjonV: [0.2, 6.95, -0.74], sjonH: [-0.2, 6.95, -0.74], tengsl: [0, 7.2, -0.06],
}
/** Sjónsviðin víxlast: það sem sést vinstra megin fer í hægra hvelið. */
export const SKJAR = { y: 6.98, z: 0.82, x: 0.46 }

/** Hálft hvel: sömu netin tvisvar, skorin við miðlínuna og færð sitt í hvora átt. */
function Hvel({ hlid, sundur, n }: { hlid: 1 | -1; sundur: () => number; n: string }) {
  const g = useNet('heili')
  // Skurðarflöturinn er í heimshnitum, svo hann verður að fylgja hvelinu þegar það færist. Annars étur hann innri brúnina.
  const plan = useMemo(() => new THREE.Plane(new THREE.Vector3(hlid, 0, 0), 0), [hlid])
  const p0 = useMemo(() => new THREE.Plane(new THREE.Vector3(hlid, 0, 0), 0), [hlid])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: hlid > 0 ? '#e5a79a' : '#d9a7b8', roughness: 0.5, clearcoat: 0.4, side: THREE.DoubleSide, transparent: true, opacity: 0.94, clippingPlanes: [plan] }), [hlid, plan])
  const r = useRef<THREE.Group>(null)
  useFrame(() => {
    if (!r.current) return
    r.current.position.x = hlid * sundur() * 0.46
    r.current.updateWorldMatrix(true, false)
    plan.copy(p0).applyMatrix4(r.current.matrixWorld)
  })
  return <group ref={r}>{BORKUR.map((b) => g[b] && <mesh key={b} geometry={g[b]} material={m} raycast={() => null} />)}
    <Merki position={[hlid * 0.8, 6.86, -0.55]} texti={n} flokkur="daufur" /></group>
}

/** Hvelatengslin. Þau dofna og fá skurðarmerki þegar þau eru skorin. */
function Tengsl({ skorid, sundur }: { skorid: boolean; sundur: () => number }) {
  const g = useNet('heili')
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8d6ba', emissive: '#ffe9b0', emissiveIntensity: 0.12, roughness: 0.45 }), [])
  const sk = useRef<THREE.Mesh>(null), sm = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff5a5a', transparent: true, opacity: 0, toneMapped: false }), [])
  useFrame((_, dt) => {
    const k = Math.min(1, Math.min(dt, 0.05) * 6)
    m.emissiveIntensity += ((skorid ? 0.01 : 0.12) - m.emissiveIntensity) * k
    m.color.lerp(new THREE.Color(skorid ? '#7d736b' : '#e8d6ba'), k)
    sm.opacity += ((skorid ? 0.9 : 0) - sm.opacity) * k
    if (sk.current) sk.current.scale.y = 0.4 + 0.6 * sundur()
  })
  return <>{g.hvelatengsl && <mesh geometry={g.hvelatengsl} material={m} raycast={() => null} />}
    {/* Skurðarmerkið situr uppi í miðlínuskorunni svo það sjáist ofan frá. */}
    <mesh ref={sk} position={[0, 7.44, -0.04]} rotation={[0, 0, Math.PI / 2]} material={sm} raycast={() => null} renderOrder={9}><boxGeometry args={[0.02, 0.1, 0.84]} /></mesh></>
}

export type Svid = 'vinstra' | 'haegra'
/** Spjald sem birtist í öðru sjónsviðinu. */
function Spjald({ svid, t }: { svid: Svid; t: () => number }) {
  const r = useRef<THREE.Mesh>(null)
  const x = svid === 'vinstra' ? SKJAR.x : -SKJAR.x
  useFrame(() => { const k = mjuk(0, 0.5, t()); if (r.current) { r.current.scale.setScalar(k); r.current.position.set(x, SKJAR.y, SKJAR.z) } })
  return <mesh ref={r} raycast={() => null}><boxGeometry args={[0.3, 0.22, 0.02]} /><meshPhysicalMaterial color="#ffe9a8" emissive="#ffd84a" emissiveIntensity={0.42} roughness={0.5} /></mesh>
}

/** Leiðin: frá spjaldinu í sjónbörk hinum megin, þaðan fram í hvelinu og loks yfir tengslin ef þau eru heil. */
export function Hvelasena({ svid, skorid, sundur, t, syna }: { svid: Svid; skorid: boolean; sundur: () => number; t: () => number; syna: boolean }) {
  const gl = useThree((s) => s.gl)
  useEffect(() => { gl.localClippingEnabled = true }, [gl])
  const haegra = svid === 'vinstra'                                  // vinstra sjónsvið fer í hægra hvelið
  const sjon = haegra ? STADIR.sjonH : STADIR.sjonV, hv = haegra ? -1 : 1
  const inn: P3[] = useMemo(() => [[haegra ? SKJAR.x : -SKJAR.x, SKJAR.y, SKJAR.z], [hv * 0.26, 7, 0.5], [hv * 0.3, 6.98, -0.2], sjon], [svid])
  const afram: P3[] = useMemo(() => [sjon, [hv * 0.42, 7.06, -0.4], [hv * 0.56, 7.12, -0.05], [hv * 0.62, 7.14, 0.26]], [svid])
  const yfir: P3[] = useMemo(() => [[hv * 0.6, 7.14, 0.2], [hv * 0.3, 7.22, 0.04], STADIR.tengsl, [-hv * 0.3, 7.22, 0.04], [-hv * 0.58, 7.14, 0.24]], [svid])
  const t1 = () => (syna ? mjuk(0.4, 1.1, t()) : 0), t2 = () => (syna ? mjuk(1.1, 1.8, t()) : 0), t3 = () => (syna && !skorid && haegra ? mjuk(1.8, 2.6, t()) : 0)
  return <group>
    <Hvel hlid={1} sundur={sundur} n="Vinstra hvel" /><Hvel hlid={-1} sundur={sundur} n="Hægra hvel" />
    <Tengsl skorid={skorid} sundur={sundur} />
    {syna && <Spjald svid={svid} t={t} />}
    <Braut p={inn} litur="#7fd8ff" magn={t1} n={9} hradi={1.1} r={0.012} />
    <Braut p={afram} litur="#7fd8ff" magn={t2} n={8} hradi={1} r={0.011} />
    {haegra && <Braut p={yfir} litur={skorid ? '#ff6b6b' : '#8fe0b0'} magn={() => (syna ? mjuk(1.8, 2.3, t()) : 0)} n={9} hradi={1.1} r={0.012} />}
    {/* Boðin stöðvast við skurðinn. */}
    {skorid && haegra && <Agnir n={10} litur="#ff6b6b" ljos={1} r={0.016} f={(i, _tt, o) => {
      if (!syna || t() < 1.9) return false
      o.position.set(hv * (0.07 + 0.025 * (i % 3)), 7.5 + 0.03 * (i % 4), -0.04 + 0.18 * Math.sin(i))
      o.scale.setScalar(0.7 + 0.3 * Math.sin(t() * 6 + i))
    }} />}
    <Merki position={[0.66, 7.26, 0.36]} hlid={-50} texti="Málstöðvar" flokkur="lina" />
    <Merki position={[STADIR.tengsl[0], STADIR.tengsl[1] + 0.16, STADIR.tengsl[2]]} hlid={90} texti={skorid ? 'Hvelatengsl skorin' : 'Hvelatengsl'} flokkur="lina" />
    {syna && <Merki position={[(haegra ? SKJAR.x : -SKJAR.x) + (haegra ? 0.2 : -0.2), SKJAR.y - 0.16, SKJAR.z]} texti={svid === 'vinstra' ? 'Vinstra sjónsvið' : 'Hægra sjónsvið'} flokkur="daufur" />}
    {t3() > 0.5 && <Merki position={[0.5, 7.26, 0.68]} hlid={40} texti="Boðið komst yfir" flokkur="lina fremst" />}
  </group>
}
