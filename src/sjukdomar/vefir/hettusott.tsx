import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hreint } from './sameiginlegt/gluggi'

/** inn: veirur berast inn um nef og munn. ve: veirur í kirtlinum. bo: þroti. hv: hvít blóðkorn. mu: rennsli munnvatns. mo: mótefni. */
const STIG = [
  { inn: 0, ve: 0, bo: 0, hv: 0.08, mu: 1, mo: 0, merki: 'Munnvatn rennur í munninn', nar: 'Kirtilblöðrur' },
  { inn: 1, ve: 0.15, bo: 0, hv: 0.08, mu: 1, mo: 0, merki: 'Veiran berst inn', nar: 'Fyrstu veirurnar' },
  { inn: 0, ve: 0.7, bo: 0.15, hv: 0.2, mu: 0.9, mo: 0, merki: 'Engin einkenni enn', nar: 'Veiran fjölgar sér' },
  { inn: 0, ve: 1, bo: 1, hv: 1, mu: 0.3, mo: 0.1, merki: 'Vangakirtlarnir bólgna', nar: 'Vökvi og hvít blóðkorn' },
  { inn: 0, ve: 0.12, bo: 0.2, hv: 0.4, mu: 0.8, mo: 1, merki: 'Þrotinn hjaðnar', nar: 'Mótefni grípa veiruna' },
  { inn: 1, ve: 0.08, bo: 0, hv: 0.15, mu: 1, mo: 1, merki: 'Mótefnin eru til taks', nar: 'Mótefni grípa veiruna' },
]
const PI = Math.PI, K = 0.275, MID: P3 = [-5.4, -3.6, 1.6]
const GANGUR = new THREE.CatmullRomCurve3(([[-6.2, -2.9, 2.6], [-6.5, -2.85, 3.7], [-6.2, -2.9, 4.9], [-4.9, -3.0, 6.2], [-3.4, -3.3, 6.9]] as P3[]).map(([x, y, z]) => new THREE.Vector3(x, y, z)))
/** Kirtilblöðrur í stækkuðu myndinni: x, y og fjöldi frumna. */
const BLO: P3[] = [[-0.42, 0.42, 8], [0.1, 0.55, 8], [0.55, 0.3, 7], [-0.6, -0.1, 7], [-0.35, -0.55, 8], [0.18, -0.6, 7], [0.6, -0.3, 8], [0.02, 0.02, 8]]
const FR = BLO.flatMap(([, , n], b) => Array.from({ length: n }, (_, i) => ({ b, w: (i / n) * 2 * PI + b })))
/** Húðin yfir kirtlunum ýtist út þegar þeir þrútna. */
function bolgid(g0: THREE.BufferGeometry, kraftur: number) {
  const g = hreint(g0), P = g.attributes.position, t = new Float32Array(P.count * 3)
  for (let i = 0; i < P.count; i++) for (const m of [1, -1]) { const d = Math.hypot((P.getX(i) - MID[0] * 1.15 * m) / 3.4, (P.getY(i) - MID[1]) / 4.2, (P.getZ(i) - 2.4) / 4.4), q = kraftur * Math.exp(-2.4 * d * d); t[i * 3] -= q * m; t[i * 3 + 1] -= 0.1 * q; t[i * 3 + 2] += 0.35 * q }
  g.morphTargetsRelative = true; g.morphAttributes.position = [new THREE.BufferAttribute(t, 3)]; return g
}
/** Höfuð með gegnsærri húð. Vangakirtlarnir liggja á tyggivöðvanum og bólgna. */
export function Vangar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('utkirtlar'), h = useNet('hofud')
  const INN = useMjukt(a.inn, 1), VE = useMjukt(a.ve, 0.5), BO = useMjukt(a.bo, 0.5), HV = useMjukt(a.hv, 0.6), MU = useMjukt(a.mu, 0.8), MO = useMjukt(a.mo, 0.6), T = useRef(0), k1 = useRef<THREE.Group>(null), k2 = useRef<THREE.Group>(null), hud = useRef<THREE.Mesh | null>(null), v = useMemo(() => new THREE.Vector3(), [])
  const hudE = useVef({ a: '#c89a84', b: '#a06c58', tid: 0.3, hryf: 0, gljai: 0.3, gegn: 0.24 }), eyru = useVef({ a: '#c08c78', b: '#985c4c', tid: 0.6, hryf: 0.004, gegn: 0.5 }), bein = useVef({ a: '#c4b698', b: '#8c7c60', tid: 0.8, hryf: 0.008, gljai: 0.2 }), tonn = useVef({ a: '#d4ccb8', b: '#a89c84', tid: 1, hryf: 0.003 }), vodvi = useVef({ a: '#b04a48', b: '#702428', tid: 1.2, hryf: 0.012 }), kirtill = useVef({ a: '#dc9c68', b: '#a4643c', tid: 1.1, hryf: 0.02, blodrur: 0.6, btid: 1.9 }), minni = useVef({ a: '#c88a60', b: '#905434', tid: 1.4, hryf: 0.02 }), gang = useVef({ a: '#c8b088', b: '#907850', tid: 1.4, hryf: 0.01 })
  const blod = useVef({ a: '#d8a070', b: '#a06840', tid: 5, hryf: 0.02, gljai: 0.5 }), kj = useVef({ a: '#6a3a5c', b: '#40203c', tid: 5, hryf: 0.02 }), hvit = useVef({ a: '#a8a0c4', b: '#706890', tid: 4, hryf: 0.03, gljai: 0.4 }), hkj = useVef({ a: '#4c3a84', b: '#2c2058', tid: 5, hryf: 0.02 }), rodi = useMemo(() => new THREE.Color('#e04030'), [])
  const E = useMemo(() => { hudE.depthWrite = eyru.depthWrite = false; const m = (c: string) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4 }); return { veira: m('#5aa868'), mot: m('#d8b048'), holf: m('#3a5c74') } }, [])
  const G = useMemo(() => {
    const takk = Array.from({ length: 14 }, (_, i) => { const y = 1 - (2 * i + 1) / 14, r = Math.sqrt(1 - y * y), n = new THREE.Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r); return new THREE.CapsuleGeometry(0.1, 0.3, 3, 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)).translate(n.x * 1.1, n.y * 1.1, n.z * 1.1) })
    const c = (x: number, y: number, r: number, l: number) => new THREE.CapsuleGeometry(0.16, l, 4, 8).rotateZ(r).translate(x, y, 0)
    return { hud: bolgid(h.hud, 2.7), veira: mergeGeometries([new THREE.SphereGeometry(1, 18, 14), ...takk]), mot: mergeGeometries([c(0, -0.55, 0, 0.8), c(0.38, 0.32, -0.7, 0.75), c(-0.38, 0.32, 0.7, 0.75)]), kula: new THREE.SphereGeometry(1, 20, 16), fr: new THREE.IcosahedronGeometry(1, 4), gang: new THREE.TubeGeometry(GANGUR, 40, 0.17, 10) }
  }, [h])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const b = BO.current * (1 + 0.02 * Math.sin(T.current * 2.2))
    for (const [r, m] of [[k1, 1], [k2, 0.86]] as const) r.current?.scale.set(1 + 0.8 * b * m, 1 + 0.26 * b * m, 1 + 0.32 * b * m)
    if (hud.current?.morphTargetInfluences) hud.current.morphTargetInfluences[0] = b
    kirtill.emissive.copy(rodi); kirtill.emissiveIntensity = 0.3 * b
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.05, 0] : [4.2, 0.45, 0], IK = sima ? 1.0 : 1.1
  /** Miðja og stærð blöðrunnar. Þrotinn ýtir þeim í sundur. */
  const blm = (b: number) => { const q = 1 + 0.1 * BO.current; return [BLO[b][0] * q, BLO[b][1] * q, 1 - 0.14 * BO.current] as const }
  /** Staður á milli blaðranna. */
  const milli = (i: number, t: number, o: THREE.Object3D, z: number) => { const w = i * 2.399963, r = 0.84 * Math.sqrt(slembi(i, 31)); let x = Math.cos(w) * r, y = Math.sin(w) * r; for (let j = 0; j < 2; j++) for (const [p, q] of BLO) { const dx = x - p * 1.05, dy = y - q * 1.05, d = Math.hypot(dx, dy) || 0.01; if (d < 0.27) { x = p * 1.05 + (dx / d) * 0.27; y = q * 1.05 + (dy / d) * 0.27 } } o.position.set(x + 0.02 * Math.sin(t * 0.8 + i), y + 0.02 * Math.cos(t * 0.7 + i * 2), z); return Math.hypot(x, y) < 0.88 }
  return <group position={sima ? [-0.12, 2.25, 0] : [-0.15, -0.15, 0]} scale={sima ? 0.74 : 1}>
    <group position={sima ? [0, 0.7, 0] : [-0.25, 0.4, 0]} rotation={[0.05, 0.82, 0]} scale={sima ? 0.22 : K}>
      <mesh geometry={g.kupa} material={bein} raycast={() => null} /><mesh geometry={g.kjalki} material={bein} raycast={() => null} /><mesh geometry={g.tennurnedri} material={tonn} raycast={() => null} /><mesh geometry={g.tennurefri} material={tonn} raycast={() => null} />
      {[1, -1].map((m, i) => <group key={m} scale={[m, 1, 1]}><mesh geometry={g.tyggjavodvi} material={vodvi} raycast={() => null} /><group position={MID}><group ref={i ? k2 : k1}><mesh geometry={g.vangakirtill} material={kirtill} position={[-MID[0], -MID[1], -MID[2]]} raycast={() => null} /></group></group></group>)}
      {['kjalkakirtill', 'tungudalskirtill', 'kjalkakirtillv', 'tungudalskirtillv'].map((n) => <mesh key={n} geometry={g[n]} material={minni} raycast={() => null} />)}<mesh geometry={G.gang} material={gang} raycast={() => null} />
      <mesh geometry={h.eyru} material={eyru} renderOrder={4} raycast={() => null} /><mesh ref={(m) => { m?.updateMorphTargets(); hud.current = m }} geometry={G.hud} material={hudE} renderOrder={5} raycast={() => null} />
      <Agnir n={34} litur="#7ac8ff" ljos={0.5} r={0.17} f={(i, t, o) => { if (slembi(i, 1) > MU.current) return false; const q = (slembi(i, 2) + t * 0.16) % 1; GANGUR.getPointAt(q, v); const w = i * 2.4; o.position.set(v.x + Math.cos(w) * 0.16 - 0.2, v.y + Math.sin(w) * 0.16, v.z + 0.14); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 6)) }} />
      <Eintok n={34} geo={G.veira} efni={E.veira} f={(i, o, t) => { if (slembi(i, 3) > INN.current) return false; const q = (slembi(i, 4) + t * 0.1) % 1; o.position.set(lerp(lerp(-2.5, 3.5, slembi(i, 5)), 0, q) + 0.3 * Math.sin(t + i), lerp(-3 + 3 * slembi(i, 6), i % 2 ? -1.7 : -4.8, q), lerp(13, 7.5, q)); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.24 * Math.min(1, q * 8, (1 - q) * 5)) }} />
      <Eintok n={40} geo={G.veira} efni={E.veira} f={(i, o, t) => { if (slembi(i, 7) > VE.current) return false; const m = i % 2 ? 1 : -1, w = i * 2.4 + t * 0.12, r = 1.5 * Math.sqrt(slembi(i, 8)); o.position.set((MID[0] - 1.1 - 1.2 * BO.current) * m, MID[1] + Math.sin(w) * r * 1.5, 1.9 + Math.cos(w) * r); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.17) }} />
    </group>
    <Gluggi p={IP} k={IK} sima={sima} botn="#3a2430">
      <Eintok n={BLO.length} geo={G.kula} efni={E.holf} f={(i, o, t) => { const [x, y, q] = blm(i), k = 0.075 * q * (1 + 0.06 * Math.sin(t * 1.4 + i)); o.position.set(x, y, 0.05); o.scale.set(k, k, 0.05) }} />
      {[0, 1].map((m) => <Eintok key={m} n={FR.length} geo={m ? G.kula : G.fr} efni={m ? kj : blod} f={(i, o) => { const f = FR[i], [x, y, q] = blm(f.b), r = (m ? 0.175 : 0.145) * q; o.position.set(x + Math.cos(f.w) * r, y + Math.sin(f.w) * r, m ? 0.12 : 0.04); if (Math.hypot(o.position.x, o.position.y) > 0.9) return false; o.rotation.z = f.w; if (m) o.scale.set(0.028 * q, 0.028 * q, 0.02); else o.scale.set(0.085 * q, 0.064 * q, 0.07) }} />)}
      {[0, 1].map((m) => <Eintok key={m} n={46} geo={m ? G.kula : G.fr} efni={m ? hkj : hvit} f={(i, o, t) => { if (slembi(i, 9) > HV.current || !milli(i, t, o, 0.12)) return false; if (m) { o.position.z += 0.035; o.scale.set(0.036, 0.036, 0.03) } else o.scale.setScalar(0.05) }} />)}
      <Eintok n={44} geo={G.veira} efni={E.veira} f={(i, o, t) => { if (slembi(i, 10) > VE.current || !milli(i + 90, t, o, 0.2)) return false; o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(0.024) }} />
      {/* Annað hvert mótefni situr á veiru, hin eru á ferð */}
      <Eintok n={44} geo={G.mot} efni={E.mot} f={(i, o, t) => { if (slembi(i, 12) > MO.current) return false; const f = i % 2 === 0; if (f && slembi(i, 10) > VE.current) return false; if (!milli(f ? 90 + i : i + 200, t, o, 0.22)) return false; const w = i * 1.7 + (f ? 0 : t * 0.4); if (f) { o.position.x += Math.sin(w) * 0.062; o.position.y -= Math.cos(w) * 0.062 } o.rotation.z = w; o.scale.setScalar(0.042) }} />
    </Gluggi>
    <Merki position={sima ? [0.1, -1.95, 0.8] : [-0.05, -2.75, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={sima ? [-0.95, -0.72, 1.5] : [-1.35, -0.75, 1.6]} hlid={sima ? 0 : -60} texti="Vangakirtill" flokkur={sima ? 'daufur' : 'lina daufur'} />{!sima && <Merki position={[-0.45, -1.35, 1.7]} texti="Tyggivöðvi" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
