import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HALSAED, RADDTAUG, SKJALD } from '../../innkirtlar/hlutar'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ae: stærð hnútsins. ei: krabbameinsfrumur í eitlum. ta: taugin pressuð. to: totur í stað eggbúa í stækkuðu myndinni. ki: kirtillinn er á sínum stað. le: frumur sem urðu eftir. jo: geislavirkt joð. */
const STIG = [
  { ae: 0, ei: 0, ta: 0, to: 0, ki: 1, le: 0, jo: 0, merki: 'Skjaldkirtill', nar: 'Kringlótt eggbú' },
  { ae: 0.3, ei: 0, ta: 0, to: 0.45, ki: 1, le: 0, jo: 0, merki: 'Lítill hnútur', nar: 'Kjarnar stækka og lýsast' },
  { ae: 0.62, ei: 0.12, ta: 0, to: 1, ki: 1, le: 0, jo: 0, merki: 'Hnúturinn finnst', nar: 'Totur með tómum kjörnum' },
  { ae: 0.8, ei: 0.8, ta: 0, to: 1, ki: 1, le: 0, jo: 0, merki: 'Frumur í eitlum', nar: 'Totur með tómum kjörnum' },
  { ae: 1.15, ei: 1, ta: 1, to: 1, ki: 1, le: 0, jo: 0, merki: 'Vex út fyrir kirtilinn', nar: 'Totur með tómum kjörnum' },
  { ae: 0, ei: 0, ta: 0, to: 1, ki: 0, le: 1, jo: 0, merki: 'Kirtillinn er farinn', nar: 'Stakar frumur geta orðið eftir' },
  { ae: 0, ei: 0, ta: 0, to: 1, ki: 0, le: 1, jo: 1, merki: 'Joðið sest í frumurnar', nar: 'Geislunin skemmir frumurnar' },
]
const PI = Math.PI, K = 6, Y0 = 5.25, vek = (p: P3) => new THREE.Vector3(p[0] * K, (p[1] - Y0) * K, p[2] * K)
const feril = (p: P3[]) => new THREE.CatmullRomCurve3(p.map(vek))
/** Eitlar meðfram hálsslagæðinni. Sá fyrsti sýkist fyrst. */
const EITLAR: P3[] = [[-2.2, -0.35, 0.5], [-2.25, 0.75, 0.45], [-2.05, -1.4, 0.35], [-2.2, 1.75, 0.35], [2.2, 0.2, 0.5], [2.1, -1.1, 0.4], [2.2, 1.35, 0.4], [-0.5, -2.05, 0.95]]
/** Leifar kirtilsins eftir aðgerð. */
const LEIF: P3[] = [[-0.85, 0.9, 0.75], [0.8, -0.55, 0.8], [-0.5, -0.95, 0.9], [0.95, 0.85, 0.7], [-1.0, 0.1, 0.65]]
/** Eggbúin í stækkuðu myndinni: x, y og geisli. */
const BU: P3[] = [[-0.4, 0.38, 0.4], [0.42, 0.42, 0.35], [-0.42, -0.42, 0.36], [0.36, -0.36, 0.43]]
/** Totur í stækkuðu myndinni: greinar með frumum báðum megin. */
const TOT = ([[[-0.1, -0.98], [-0.12, -0.5], [-0.3, -0.05], [-0.62, 0.3]], [[-0.15, -0.45], [0.1, -0.05], [0.08, 0.4], [-0.12, 0.78]], [[0.05, -0.12], [0.35, 0.1], [0.62, 0.42]], [[-0.12, -0.6], [0.3, -0.5], [0.72, -0.3]], [[-0.18, -0.4], [-0.5, -0.42], [-0.78, -0.28]]] as [number, number][][]).map((l) => new THREE.CatmullRomCurve3(l.map(([x, y]) => new THREE.Vector3(x, y, 0))))
const TF = TOT.flatMap((c, g) => { const n = Math.round(c.getLength() / 0.135); return Array.from({ length: n * 2 }, (_, i) => { const u = Math.min(1, (Math.floor(i / 2) + 0.35) / (n - 0.6)), p = c.getPointAt(u), t = c.getTangentAt(u), s = i % 2 ? 1 : -1; return { x: p.x - t.y * 0.115 * s, y: p.y + t.x * 0.115 * s, w: Math.atan2(t.x * s, -t.y * s), g } }) }).filter((f, i, l) => Math.hypot(f.x, f.y) < 0.9 && !l.some((q, j) => j < i && Math.hypot(q.x - f.x, q.y - f.y) < 0.105))
const NB = 15
/** Heldur aðeins þríhyrningum sem liggja á milli tveggja hæða svo barkinn nái ekki út af myndinni. */
function sneid(g: THREE.BufferGeometry, y0: number, y1: number) { const q = g.clone(), P = q.attributes.position, ix = q.index!, u: number[] = []; for (let i = 0; i < ix.count; i += 3) { const v = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (v.every((k) => P.getY(k) > y0 && P.getY(k) < y1)) u.push(...v) } q.setIndex(u); q.translate(0, -Y0, 0); q.scale(K, K, K); return q }
/** Skjaldkirtillinn framan á barkanum, eitlar á hálsi og taugin að raddböndunum. */
export function Hnuturinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), k = useNet('kirtlar'), at = useNet('atlas'), l = useNet('loft')
  const AE = useMjukt(a.ae, 0.5), EI = useMjukt(a.ei, 0.4), TA = useMjukt(a.ta, 0.6), TO = useMjukt(a.to, 0.5), KI = useMjukt(a.ki, 1.5), LE = useMjukt(a.le, 0.5), JO = useMjukt(a.jo, 0.6), T = useRef(0), hn = useRef<THREE.Group>(null), kirt = useRef<THREE.Group>(null), kvika = useRef<(THREE.Mesh | null)[]>([]), stilkar = useRef<THREE.Group>(null)
  const kirtill = useVef({ ...SKJALD, tid: 2.7, hryf: 0.009, btid: 7.6 }), brj = useVef({ a: '#a8b4bc', b: '#6e7c88', tid: 2, hryf: 0.006, gljai: 0.4 }), slag = useVef({ a: '#c83438', b: '#8a1a20', tid: 1.5, hryf: 0.01, gljai: 0.6 }), mein = useVef({ a: '#c4a884', b: '#8a6848', tid: 3.5, hryf: 0.05, gljai: 0.5 }), eitill = useVef({ a: '#7aa06c', b: '#4a6c44', tid: 3, hryf: 0.02, gljai: 0.6, gegn: 0.5 }), heil = useVef({ a: '#d08a90', b: '#96505c', tid: 4, hryf: 0.04, gljai: 0.4 }), ill = useVef({ a: '#b888b8', b: '#7a4c80', tid: 4, hryf: 0.04, gljai: 0.4 }), kj = useVef({ a: '#5a2f6e', b: '#341444', tid: 5, hryf: 0.04 }), forn = useVef({ a: '#e0942c', b: '#a8601a', tid: 1.6, hryf: 0.02, gljai: 0.9 }), stilk = useVef({ a: '#c06468', b: '#86383e', tid: 4, hryf: 0.03, gljai: 0.5 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4, ...x }); return { taug: m('#d8b040', { emissive: '#ff5020', emissiveIntensity: 0 }), umgjord: m('#8a96a8', { metalness: 0.3 }), botn: m('#2c2230', { clearcoat: 0, roughness: 0.9 }), tomt: m('#cdbfda', { roughness: 0.3 }), brun: m('#4a2a5c') } }, [])
  const G = useMemo(() => {
    const ki = sneid(k.skjaldkirtill, 0, 9), geisli = new THREE.Raycaster(new THREE.Vector3(-1.15, 0.05, 6), new THREE.Vector3(0, 0, -1)), h = geisli.intersectObject(new THREE.Mesh(ki, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })))[0]
    const hn = new THREE.IcosahedronGeometry(1, 20), P = hn.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = 1 + 0.1 * Math.sin(x * 5 + 1) * Math.cos(y * 4) + 0.06 * Math.sin(z * 9 + y * 6) + 0.03 * Math.sin(x * 15 - y * 12); P.setXYZ(i, x * q, y * q, z * q) } hn.computeVertexNormals()
    const taug = ([1, -1] as const).map((m) => new THREE.TubeGeometry(feril(RADDTAUG(m).slice(1).map(([x, y, z]) => [x * 1.05, Math.max(y, 4.84), z + 0.03])), 60, 0.05, 10))
    const aedar = [1, -1].map((m) => new THREE.TubeGeometry(feril(HALSAED[0].filter(([, y]) => y < 5.8).map(([x, y, z]) => [x * m, Math.max(y, 4.84), z])), 60, 0.165, 20))
    return { ki, stadur: h ? h.point.clone() : new THREE.Vector3(-1.15, 0.05, 1.1), barki: sneid(l.barki, 4.86, 9), kok: sneid(at.barkakyli, 0, 9), hn, taug, aedar, kula: new THREE.SphereGeometry(1, 24, 18), baun: new THREE.SphereGeometry(1, 30, 22).scale(0.72, 1, 0.6), fr: new THREE.IcosahedronGeometry(1, 5), tot: TOT.map((c) => new THREE.TubeGeometry(c, 40, 0.042, 10)) }
  }, [k, at, l])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current
    if (hn.current) { const q = 0.72 * AE.current * KI.current * (1 + 0.008 * Math.sin(t * 1.7)); hn.current.visible = q > 0.01; hn.current.scale.set(q + 0.001, q * 1.08 + 0.001, q * 0.85 + 0.001) }
    if (kirt.current) { const q = KI.current; kirt.current.visible = q > 0.03; kirt.current.scale.setScalar(Math.max(0.001, lerp(0.6, 1, q))); kirt.current.position.z = 3.2 * (1 - q); kirt.current.position.y = -1.2 * (1 - q); kirtill.transparent = q < 0.98; kirtill.opacity = q }
    M.taug.emissiveIntensity = TA.current * (0.35 + 0.3 * Math.sin(t * 5))
    kvika.current.forEach((m, i) => { if (m) m.scale.setScalar(Math.max(0.001, (BU[i][2] - 0.12) * mjuk(0.75, 0.1, TO.current))) }); if (stilkar.current) { const q = mjuk(0.35, 0.9, TO.current); stilkar.current.visible = q > 0.02; stilkar.current.scale.set(1, Math.max(0.01, q), 1); stilkar.current.position.y = -0.98 * (1 - q) }
  })
  const virk = stig || s, IP: P3 = sima ? [-0.75, -3.52, 0] : [4.2, 0.45, 0], IK = sima ? 1.12 : 1.1
  /** Frumur raðast í hring um eggbú og færast yfir á totur þegar þær breytast. */
  const NE = BU.length * NB, buf = (i: number, o: THREE.Object3D, t: number) => { const b = BU[Math.floor(i / NB)], w = ((i % NB) / NB) * 2 * PI + Math.floor(i / NB), q = mjuk(0.6 * slembi(i, 1), 0.6 * slembi(i, 1) + 0.15, TO.current); if (q > 0.97) return 0; const r = b[2] - 0.045; o.position.set(b[0] + Math.cos(w) * r, b[1] + Math.sin(w) * r + 0.004 * Math.sin(t + i), 0.06); if (Math.hypot(o.position.x, o.position.y) > 0.92) return 0; o.rotation.z = w; return 1 - q }
  const totf = (i: number, o: THREE.Object3D, t: number) => { const f = TF[i], dau = a.jo ? 0.4 * JO.current * (0.6 + 0.4 * Math.sin(t * 1.4 + i)) : 0, q = mjuk(0.35 + 0.45 * slembi(i, 2), 0.5 + 0.45 * slembi(i, 2), TO.current) * (1 - dau) * (i % 6 && LE.current > 0.5 ? 1 - 0.99 * mjuk(0.5, 0.9, LE.current) : 1); if (q < 0.04) return 0; o.position.set(f.x + 0.005 * Math.sin(t + i), f.y, 0.08 + 0.04 * (i % 3)); o.rotation.z = f.w; return q }
  return <group position={sima ? [-0.12, 2.2, 0] : [-0.35, -0.3, 0]} scale={sima ? 0.72 : 1}>
    <group rotation={[0.04, 0.1, 0]} position={sima ? [0.1, -0.15, 0] : [0, 0, 0]} scale={sima ? 0.88 : 1.04}>
      <mesh geometry={G.barki} material={brj} raycast={() => null} /><mesh geometry={G.kok} material={brj} raycast={() => null} />
      {G.aedar.map((g, i) => <mesh key={i} geometry={g} material={slag} raycast={() => null} />)}{G.taug.map((g, i) => <mesh key={i} geometry={g} material={M.taug} raycast={() => null} />)}
      <group ref={kirt}><mesh geometry={G.ki} material={kirtill} raycast={() => null} /></group>
      <group ref={hn} position={G.stadur} visible={false}><mesh geometry={G.hn} material={mein} raycast={() => null} /></group>
      <Eintok n={EITLAR.length} geo={G.kula} efni={mein} f={(i, o) => { const q = mjuk(i * 0.1, i * 0.1 + 0.35, EI.current); if (q < 0.03) return false; o.position.set(...EITLAR[i]); o.position.y -= 0.03; o.scale.set(0.15 * q, 0.2 * q, 0.13 * q) }} />
      <Eintok n={EITLAR.length} geo={G.baun} efni={eitill} rod={3} f={(i, o, t) => { const q = mjuk(i * 0.1, i * 0.1 + 0.35, EI.current); o.position.set(...EITLAR[i]); o.rotation.z = 0.25 * Math.sin(i * 2); o.scale.setScalar(0.23 * (1 + 0.45 * q) * (1 + 0.01 * Math.sin(t + i))) }} />
      {/* Frumur á leið úr hnútnum í eitlana */}
      <Agnir n={46} litur="#c08cc8" ljos={0.35} r={0.05} f={(i, t, o) => { if (slembi(i, 3) > EI.current * KI.current) return false; const n = EITLAR[[0, 1, 2, 3, 7][i % 5]], q = (slembi(i, 4) + t * 0.09) % 1, p = G.stadur; o.position.set(lerp(p.x, n[0], q) + 0.09 * Math.sin(q * 9 + i), lerp(p.y, n[1], q) + 0.08 * Math.cos(q * 8 + i), lerp(p.z + 0.45, n[2] + 0.1, q)); o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
      <Eintok n={LEIF.length} geo={G.fr} efni={mein} f={(i, o, t) => { const q = LE.current * (1 - KI.current) * (1 - 0.5 * JO.current); if (q < 0.03) return false; o.position.set(...LEIF[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar((0.09 + 0.05 * slembi(i, 5)) * q * (1 + 0.03 * Math.sin(t + i))) }} />
      {/* Joðið berst með blóði, safnast í skjaldkirtilsfrumur og geislar frá sér */}
      <Agnir n={90} litur="#ffd84a" ljos={0.75} r={0.045} f={(i, t, o) => { if (slembi(i, 6) > JO.current) return false; const n = LEIF[i % 5], q = (slembi(i, 7) + t * 0.11) % 1, m = i % 2 ? 1 : -1, w = i * 2.4; const x0 = 1.88 * m, y0 = lerp(-2.4, n[1], mjuk(0, 0.5, q)), r = mjuk(0.5, 0.85, q); o.position.set(lerp(x0, n[0] + 0.1 * Math.cos(w), r), lerp(y0, n[1] + 0.1 * Math.sin(w), r), lerp(0.25, n[2] + 0.08, r)); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 9)) }} />
      <Agnir n={60} litur="#ffe890" ljos={0.6} gegn={0.8} f={(i, t, o) => { if (slembi(i, 8) > JO.current) return false; const n = LEIF[i % 5], q = (slembi(i, 9) + t * 0.6) % 1, w = i * 2.4; o.position.set(n[0] + Math.cos(w) * 0.42 * q, n[1] + Math.sin(w) * 0.42 * q, n[2] + 0.1); o.rotation.z = w; o.scale.set(1, 1, 1).multiplyScalar(Math.sin(PI * q)) }}><boxGeometry args={[0.13, 0.016, 0.016]} /></Agnir>
    </group>
    {/* Smásjármynd: eggbú verða að totum */}
    <group position={IP} scale={IK} rotation={[0, sima ? 0 : -0.15, 0]}>
      <mesh material={M.botn} position={[0, 0, -0.12]} raycast={() => null}><circleGeometry args={[1, 60]} /></mesh><mesh material={M.umgjord} raycast={() => null}><torusGeometry args={[1.02, 0.045, 14, 80]} /></mesh>
      {BU.map((b, i) => <mesh key={i} ref={(m) => { kvika.current[i] = m }} geometry={G.kula} material={forn} position={[b[0], b[1], -0.02]} raycast={() => null} />)}
      <group ref={stilkar}>{G.tot.map((g, i) => <mesh key={i} geometry={g} material={stilk} raycast={() => null} />)}</group>
      {[0, 1].map((m) => <Eintok key={m} n={NE} geo={m ? G.kula : G.fr} efni={m ? kj : heil} f={(i, o, t) => { const q = buf(i, o, t); if (!q) return false; if (m) { o.position.z += 0.07; o.scale.set(0.03 * q, 0.03 * q, 0.015) } else o.scale.set(0.066 * q, 0.082 * q, 0.07 * q) }} />)}
      {[0, 1, 2].map((m) => <Eintok key={m} n={TF.length} geo={m ? G.kula : G.fr} efni={m === 0 ? ill : m === 1 ? M.brun : M.tomt} f={(i, o, t) => { const q = totf(i, o, t); if (!q) return false; if (m) { o.position.z += m === 1 ? 0.055 : 0.068; const r = (m === 1 ? 0.052 : 0.043) * q; o.scale.set(r, r * 0.86, 0.02) } else o.scale.set(0.082 * q, 0.076 * q, 0.065 * q) }} />)}
      <Agnir n={46} litur="#ffd84a" ljos={0.75} r={0.026} f={(i, t, o) => { if (slembi(i, 10) > JO.current) return false; const f = TF[(i * 7) % TF.length], q = (slembi(i, 11) + t * 0.16) % 1, w = i * 2.4; o.position.set(f.x + Math.cos(w) * 0.5 * (1 - q), f.y + Math.sin(w) * 0.5 * (1 - q), 0.24); if (Math.hypot(o.position.x, o.position.y) > 0.92) return false; o.scale.setScalar(Math.min(1, q * 8, (1 - q) * 8)) }} />
    </group>
    <Merki position={sima ? [-0.95, 1.05, 1.2] : a.ei > 0.5 && !a.ta ? [-2.35, 1.35 + 1.05, 0.6] : [-1.35, 1.3, 1.6]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.ta > 0 && <Merki position={sima ? [0.75, -1.6, 1] : [1.1, -1.95, 1]} texti="Raddbandataug" flokkur="" />}{!sima && <Merki position={[0.15, 2.95, 1.6]} texti="Barkakýli" flokkur="daufur" />}{!sima && <Merki position={[2.55, -0.45, 0.6]} hlid={0} texti="Eitlar" flokkur="daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
