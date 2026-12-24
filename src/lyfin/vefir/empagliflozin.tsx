import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Nyrungur, NYRA, type EfniId } from '../../nyru/Nyrungur'
import { type P3, lerp } from './sameiginlegt/grunnur'

/* ---------- Nýrungurinn með stíflaða sykurferju ---------- */
const SYKURVATN: EfniId[] = ['glukosi', 'glukosi', 'natrium']
export function Sykurlykkjan({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), [gildi, setGildi] = useState<boolean | null>(null)
  useEffect(() => { NYRA.syki = false; NYRA.adh = 0.8; NYRA.a = 0.8; NYRA.sykur = lyf ? 1 : 0; setGildi(lyf); return () => { NYRA.sykur = 0; NYRA.adh = 0.5 } }, [lyf])
  return <group position={sima ? [-0.35, 1.75, 0] : [0.75, 0.75, 0]} scale={sima ? 0.4 : 0.57}>
    {gildi !== null && <Nyrungur key={String(gildi)} efni={SYKURVATN} vatnslag />}
    {lyf && <Agnir n={16} litur="#ffc83d" ljos={0.35} r={0.075} f={(i, t, o) => { const a = slembi(i, 330) * 6.283, r = Math.sqrt(slembi(i, 331)) * 0.45; o.position.set(3.75 + Math.cos(a) * r, -6.35 + slembi(i, 332) * 0.9 + 0.04 * Math.sin(t + i), Math.sin(a) * r + 0.1) }} />}
    <Merki position={[-0.9, 3.2, 0.9]} hlid={-140} texti={lyf ? 'Ferjan er stífluð' : 'Allur sykur er sóttur aftur'} flokkur="lina fremst" />
    {lyf && <Merki position={[3.3, -6, 0.3]} hlid={-40} texti="Sykur í þvagi" flokkur="lina" />}
    <Merki position={[-3.7, 5.1, 0.3]} texti="Æðahnoðri" flokkur="daufur" />
  </group>
}
/* ---------- Þrýstingur í æðahnoðra og þéttidíllinn sem stýrir honum ---------- */
const HNM: P3 = [1.35, 0.55, 0], HNL = Array.from({ length: 7 }, (_, j) => {
  const h = (j / 6) * 6.283, st = j < 6 ? new THREE.Vector3(0.12, Math.sin(h) * 0.62, Math.cos(h) * 0.62) : new THREE.Vector3(0.6, 0, 0), as = st.clone().normalize(), e1 = new THREE.Vector3(0.3, 0.9, 0.31).cross(as).normalize(), e2 = as.clone().cross(e1), po = new THREE.Vector3(-1.08, 0.05, 0), l: THREE.Vector3[] = []
  for (let i = 0; i <= 44; i++) { const u = i / 44, f = Math.sin(Math.PI * u) ** 0.55, a = u * 6.283 * 3.6 + j * 1.7, r = 0.32 * f; l.push(po.clone().lerp(st, f).addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r).addScaledVector(as, (u - 0.5) * 0.4 * f)) }
  return new THREE.CatmullRomCurve3(l)
})
const PIP = new THREE.CatmullRomCurve3(([[2.7, 0.35, 0], [3.5, 0.2, 0], [4.3, -0.6, 0], [4.4, -1.9, 0], [3.6, -2.7, 0], [1.8, -2.75, 0], [0.2, -2.45, 0.1], [-0.75, -1.5, 0.15], [-1.3, -0.6, 0.15], [-2.3, -0.42, 0.15], [-3.6, -1.1, 0.1], [-5.6, -1.7, 0]] as P3[]).map((p) => new THREE.Vector3(...p)))
export function Hnodrinn({ lyf }: { lyf: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5), nysta = useRef<THREE.Group>(null), F = useRef(0), bf = useNet('blodfrumur')
  const ae = useVef({ a: '#e0484a', b: '#8c1c24', tid: 2.6, hryf: 0.02, gljai: 0.7 }), vo = useVef({ a: '#c98a6a', b: '#7e4636', tid: 4, hryf: 0.03, gljai: 0.35 }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), md = useVef({ a: '#e8b46a', b: '#a86a34', tid: 3, hryf: 0.02, gljai: 0.4 })
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9b4', transparent: true, opacity: 0.2, roughness: 0.25, clearcoat: 0.8, side: THREE.DoubleSide, depthWrite: false }), []), aeg = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8424a', transparent: true, opacity: 0.36, roughness: 0.25, clearcoat: 0.6, depthWrite: false }), [])
  const hyl = useMemo(() => new THREE.SphereGeometry(1.42, 60, 40), []), pg = useMemo(() => new THREE.TubeGeometry(PIP, 200, 0.36, 28), []), lg = useMemo(() => HNL.map((c) => new THREE.TubeGeometry(c, 130, 0.125, 12)), []), ut = useMemo(() => new THREE.CatmullRomCurve3(([[HNM[0] - 1.05, HNM[1] + 0.2, 0], [-0.1, 1.35, 0], [-0.7, 2.2, 0], [-1.6, 2.8, 0], [-3.4, 3.1, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), []), ug = useMemo(() => new THREE.TubeGeometry(ut, 80, 0.2, 22), [ut])
  // Aðfærsluslagæðlingur sem breytir vídd.
  const X0 = -5.8, X1 = 0.32, NX = 70, NA = 30, ag = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, 1, NA, NX, true); g.rotateZ(Math.PI / 2); return g }, [])
  const vidd = (x: number) => 0.42 - (0.05 + 0.17 * L.current) * mjuk(-4.2, -2.9, x) * (1 - 0.35 * mjuk(-0.6, 0.3, x)), yA = 0.62
  useFrame(({ clock }, dt) => {
    F.current += Math.min(dt, 0.05); const p = ag.attributes.position as THREE.BufferAttribute; let k = 0
    for (let i = 0; i <= NX; i++) for (let j = 0; j <= NA; j++, k++) { const x = lerp(X0, X1, i / NX), a = (j / NA) * 6.2832, r = vidd(x); p.setXYZ(k, x, yA + Math.sin(a) * r, Math.cos(a) * r) } p.needsUpdate = true; ag.computeVertexNormals()
    if (nysta.current) nysta.current.scale.setScalar(lerp(1.12, 0.94, L.current) * (1 + lerp(0.022, 0.009, L.current) * Math.sin(clock.elapsedTime * 5.2)))
  })
  return <group position={sima ? [0.3, 1.0, 0] : [0.9, 0.1, 0]} scale={sima ? 0.6 : 1}>
    <mesh geometry={ag} material={aeg} raycast={() => null} renderOrder={3} frustumCulled={false} />
    {/* Sléttir vöðvar vefjast um æðina og draga hana saman */}
    <Agnir n={11} litur="#c0504a" f={(i, t, o) => { const x = -4 + i * 0.4; o.position.set(x, yA, 0); o.rotation.set(0, Math.PI / 2, 0); o.scale.set(vidd(x) + 0.06, vidd(x) + 0.06, 1 + 0.35 * L.current) }}><torusGeometry args={[1, 0.17, 14, 44]} /></Agnir>
    <mesh geometry={ug} material={ae} raycast={() => null} />
    <group position={HNM}><group ref={nysta}>{lg.map((g, i) => <mesh key={i} geometry={g} material={ae} raycast={() => null} />)}</group><mesh geometry={hyl} material={gler} raycast={() => null} renderOrder={5} /></group>
    <mesh geometry={pg} material={gler} raycast={() => null} renderOrder={5} />
    {/* Þéttidíll: háar frumur í píplunni, upp við slagæðlinginn */}
    {Array.from({ length: 7 }, (_, i) => <group key={i} position={[-2.75 + i * 0.24, -0.2 - 0.02 * Math.abs(i - 2) ** 1.5, 0.12]}><mesh material={md} raycast={() => null}><capsuleGeometry args={[0.105, 0.26, 10, 18]} /></mesh><mesh position={[0, 0.05, 0.075]} material={kj} raycast={() => null}><sphereGeometry args={[0.062, 16, 12]} /></mesh></group>)}
    <Agnir n={26} litur="#c8262c" ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 340) + t * lerp(0.075, 0.05, L.current)) % 1, x = lerp(X0, 0.2, u), r = Math.max(0.02, vidd(x) - 0.16), a = slembi(i, 341) * 6.283; o.position.set(x, yA + Math.sin(a) * r, Math.cos(a) * r); o.rotation.set(t + i, i, i * 2); o.scale.setScalar(0.14 * Math.min(1, u * 12, (1 - u) * 14)) }}><primitive object={bf.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Síuvökvi út í hýðið og niður í pípluna */}
    <Agnir n={90} litur="#6fc8ff" ljos={0.35} r={0.055} f={(i, t, o) => { if (slembi(i, 342) < L.current * 0.4) return false; const u = (slembi(i, 343) + t * 0.1) % 1, a = slembi(i, 344) * 6.283, b = slembi(i, 345) * 2 - 1, q = Math.sqrt(1 - b * b), r = lerp(0.8, 1.3, mjuk(0, 0.3, u)), s = mjuk(0.35, 0.95, u); o.position.set(lerp(HNM[0] + b * r, 2.75, s), lerp(HNM[1] + Math.sin(a) * q * r, 0.35 + Math.sin(a) * 0.2, s), lerp(Math.cos(a) * q * r, Math.cos(a) * 0.2, s)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 12)) }} />
    <Agnir n={54} litur="#6fc8ff" ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 346) < L.current * 0.4) return false; const u = (slembi(i, 347) + t * 0.05) % 1; PIP.getPoint(u, o.position); o.position.y += (slembi(i, 348) - 0.5) * 0.42; o.position.z += (slembi(i, 349) - 0.5) * 0.42; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    <Agnir n={60} litur="#ffa06a" ljos={0.5} r={0.06} f={(i, t, o) => { if (slembi(i, 350) > 0.22 + 0.78 * L.current) return false; const u = (slembi(i, 351) + t * 0.05) % 1; PIP.getPoint(u, o.position); o.position.y += (slembi(i, 352) - 0.5) * 0.42; o.position.z += (slembi(i, 353) - 0.5) * 0.42; o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* Boð frá þéttidílnum til slagæðlingsins */}
    <Agnir n={34} litur="#8ff0c0" ljos={0.8} r={0.042} f={(i, t, o) => { if (slembi(i, 354) > 0.1 + 0.9 * L.current) return false; const u = (slembi(i, 355) + t * 0.45) % 1, x = -2.75 + slembi(i, 356) * 1.45; o.position.set(x + 0.08 * Math.sin(u * 9 + i), lerp(0, yA - 0.1, u), 0.3 + 0.25 * Math.sin(u * 3.1)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki position={[-2.3, yA + 0.85, 0.2]} texti={lyf ? 'Slagæðlingurinn þrengist' : 'Slagæðlingurinn er víður'} flokkur="fremst" />
    <Merki position={[HNM[0] + 0.6, HNM[1] + 1.35, 0.3]} hlid={45} texti={lyf ? 'Lægri þrýstingur' : 'Hár þrýstingur í hnoðranum'} flokkur="lina" />
    <Merki position={[-1.55, -0.45, 0.4]} hlid={130} texti="Þéttidíll mælir saltið" flokkur="lina" />
  </group>
}
