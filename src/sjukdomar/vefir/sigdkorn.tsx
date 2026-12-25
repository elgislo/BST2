import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Lag } from './sameiginlegt/pipa'

/** sk: hlutfall korna sem sigðna án súrefnis. ir: korn sem ná ekki aftur fyrri lögun. bl: stífla. ve: súrefnisskortur í vefnum. */
const STIG = [
  { sk: 0, ir: 0, bl: 0, ve: 0, merki: 'Kornin sveigjast í gegn' },
  { sk: 0.75, ir: 0, bl: 0, ve: 0.05, merki: 'Korn sigðna án súrefnis' },
  { sk: 0.9, ir: 0.45, bl: 0.15, ve: 0.25, merki: 'Himnan skemmist' },
  { sk: 1, ir: 0.7, bl: 1, ve: 0.75, merki: 'Háræðin stíflast' },
  { sk: 1, ir: 0.8, bl: 1, ve: 1, merki: 'Vefurinn deyr' },
  { sk: 0.25, ir: 0.12, bl: 0, ve: 0.1, merki: 'Færri korn sigðna' },
]
const X0 = -6.8, X1 = 6.8, NK = 62, NB = 30
/** Geisli æðarinnar: slagæðlingur, þröng háræð og bláæðlingur. */
const RAD = (x: number) => lerp(1.12, 0.42, mjuk(-3.4, -0.9, x) * (1 - mjuk(2.2, 4.8, x)))
/** Sigðarlaga rauðkorn: boginn sívalningur sem mjókkar til endanna. */
const sigd = () => {
  const n = 40, m = 16, P: number[] = [], ix: number[] = []
  for (let i = 0; i <= n; i++) { const u = i / n, w = lerp(-1.25, 1.25, u), r = 0.36 * Math.pow(Math.sin(Math.PI * Math.min(0.995, Math.max(0.005, u))), 0.75), cx = Math.cos(w) * 1.05 - 0.72, cy = Math.sin(w) * 1.25; for (let j = 0; j <= m; j++) { const v = (j / m) * Math.PI * 2; P.push(cx + Math.cos(w) * Math.cos(v) * r, cy + Math.sin(w) * Math.cos(v) * r, Math.sin(v) * r * 0.55) } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; ix.push(a, a + m + 1, a + 1, a + 1, a + m + 1, a + m + 2) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
/** Kornin sem sitja föst raðast þétt framan við þrengslin. */
const ROD = (() => { const u: [number, number, number][] = []; for (let i = 0; i < 900 && u.length < NB; i++) { const x = 1.6 - i * 0.0062, r = RAD(x) * 0.78, y = (slembi(i, 41) * 2 - 1) * r, z = (slembi(i, 42) * 2 - 1) * 0.3 * r; if (u.every((q) => Math.hypot(q[0] - x, (q[1] - y) * 1.1, (q[2] - z) * 0.6) > 0.4)) u.push([x, y, z]) } return u })()
/** Rauðkorn á leið um háræð. Blóðrauði S raðast í stífa þræði þegar súrefnið fer af honum. */
export function Haraedin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), SK = useMjukt(a.sk, 0.7), IR = useMjukt(a.ir, 0.7), BL = useMjukt(a.bl, 0.55), VE = useMjukt(a.ve, 0.5)
  const sg = useMemo(sigd, []), kula = useMemo(() => new THREE.SphereGeometry(1, 24, 16), [])
  const thekja = useVef({ a: '#dc8a80', b: '#a04a4c', tid: 4, hryf: 0.03, gljai: 0.5, tvihlida: true }), kj = useVef({ a: '#8a5aa0', b: '#583070', tid: 4, hryf: 0.03 }), { e: vefur, u: uv } = useBodefni({ a: '#e8a878', b: '#b87048', tid: 3, hryf: 0.03, gljai: 0.4 }, 'sigdvefur', 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.27,.4)*(.6+.7*vs(vO*9.)),kV);', { kV: 0 })
  const e = useMemo(() => ({ korn: new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.5, emissive: '#3a0406', emissiveIntensity: 0.6 }), rautt: new THREE.Color('#e02a30'), dokkt: new THREE.Color('#8a2a52'), hylki: new THREE.MeshPhysicalMaterial({ color: '#e85a52', transparent: true, opacity: 0.2, roughness: 0.1, clearcoat: 1, depthWrite: false }) }), [])
  const T = useMemo(() => ({ f: 0, op: 0 }), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.f += d * (1 - BL.current) * 0.95; T.op += d; uv.kV.value = 0.85 * VE.current })
  /** Staður korns og hve sigðað það er, 0 til 1. */
  const korn = (i: number, t: number, o: THREE.Object3D) => {
    const fastur = i < NB ? mjuk(0.35, 0.95, BL.current) : 0, v = (((slembi(i, 1) * 13.6 + T.f * lerp(0.9, 1.15, slembi(i, 2))) % 13.6) + 13.6) % 13.6; let x = X0 + v
    /* Hratt í þrengslunum, hægar í víðu æðunum */
    x += 0.5 * Math.sin((x / 6.8) * Math.PI)
    if (i >= NB && BL.current > 0.3 && (x > -2.2 && x < 2.4)) return -1
    const r = RAD(x) * 0.62, w = slembi(i, 3) * 6.283, q = Math.sqrt(slembi(i, 4)) * r, p = ROD[i]
    o.position.set(x, Math.sin(w) * q + 0.03 * Math.sin(t * 2 + i), Math.cos(w) * q * 0.6); if (fastur > 0) o.position.set(lerp(o.position.x, p[0], fastur), lerp(o.position.y, p[1], fastur) + 0.012 * Math.sin(t * 5 + i), lerp(o.position.z, p[2], fastur))
    const an = mjuk(-0.6, 1.4, o.position.x), ovirk = slembi(i, 5) < IR.current ? 1 : 0
    return slembi(i, 6) < SK.current ? Math.max(an, ovirk, fastur) : 0
  }
  const enda = (x: number) => Math.min(1, (x - X0) * 1.5, (X1 - x) * 1.5), th = (x: number) => mjuk(-3, -0.9, x) * (1 - mjuk(2.2, 4.5, x))
  return <group position={sima ? [0.1, 0.72, 0] : [0.7, 0.15, 0]} rotation={[0.08, -0.08, 0]} scale={sima ? 0.5 : 0.92}>
    <Lag x0={X0} x1={X1} n={110} inn={(u) => RAD(lerp(X0, X1, u))} ut={(u) => RAD(lerp(X0, X1, u)) + 0.13} efni={thekja} lykill={() => 1} />
    <Eintok n={14} geo={kula} efni={kj} kyrr f={(i, o) => { const x = -6.2 + i * 0.95, m = i % 2 ? 1 : -1; o.position.set(x, m * (RAD(x) + 0.13), -0.12); o.scale.set(0.3, 0.1, 0.16) }} />
    {/* Vefurinn í kring þarf súrefnið */}
    <Blodrur n={34} e={vefur} f={(i, t, o) => { const k = i % 17, x = -5.6 + k * 0.7 + (i > 16 ? 0.35 : 0), nedar = i > 16 ? 1 : 0; o.position.set(x, -RAD(x) - 0.62 - nedar * 0.72, -0.35 - 0.2 * slembi(i, 7)); o.rotation.set(i, i * 2, 0); const h = 1 + 0.015 * Math.sin(t * 1.4 + i) - 0.12 * VE.current; o.scale.set(1.62 * h, 1.45 * h, 1.4 * h) }} />
    {/* Rauðkornin: kringlótt eða sigðlaga */}
    <Eintok n={NK} geo={g.raudkorn_ein} efni={e.korn} lita={(i, c) => { const o = X0 + ((((slembi(i, 1) * 13.6 + T.f * lerp(0.9, 1.15, slembi(i, 2))) % 13.6) + 13.6) % 13.6); c.copy(e.rautt).lerp(e.dokkt, mjuk(-0.8, 2, o)) }} f={(i, o, t) => { const k = korn(i, t, o); if (k < 0 || k > 0.97) return false; const x = o.position.x, b = th(x); o.rotation.set(0.5 * Math.sin(i * 3 + t * 0.4) * (1 - b), lerp(0.7 * Math.sin(i * 7), 1.15, b), i * (1 - b)); o.scale.set(lerp(0.36, 0.42, b), lerp(0.36, 0.27, b), lerp(0.36, 0.5, b)).multiplyScalar((1 - mjuk(0.45, 0.97, k)) * enda(x)) }} />
    <Eintok n={NK} geo={sg} efni={e.korn} lita={(_i, c) => { c.copy(e.dokkt) }} f={(i, o, t) => { const k = korn(i, t, o); if (k < 0.03) return false; const x = o.position.x, b = th(x); o.rotation.set(0.3 * Math.sin(i * 5), 0.4 * Math.sin(i * 3), lerp(i * 1.3 + t * 0.2 * (1 - BL.current), Math.PI / 2 + 0.7 * Math.sin(i * 11), Math.max(b, i < NB ? BL.current * 0.7 : 0))); o.scale.setScalar(0.4 * mjuk(0.03, 0.55, k) * enda(x)) }} />
    {/* Súrefni fer úr blóðinu í vefinn */}
    <Agnir n={110} litur="#bfe8ff" ljos={0.95} r={0.045} f={(i, t, o) => { const kemst = 1 - 0.93 * mjuk(0.2, 0.9, BL.current); if (slembi(i, 8) > kemst) return false; const x = -2.6 + 5.4 * slembi(i, 9), u = (slembi(i, 10) + t * 0.22) % 1; o.position.set(x + 0.2 * Math.sin(t + i), lerp(0, -RAD(x) - 1.3, u), 0.25); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    {/* Leifar korna sem springa */}
    <Agnir n={60} litur="#ffb04a" ljos={0.4} r={0.04} f={(i, t, o) => { if (slembi(i, 11) > IR.current) return false; const x = X0 + ((slembi(i, 12) * 13.6 + t * 0.5) % 13.6), r = RAD(x) * 0.8; o.position.set(x, (slembi(i, 13) * 2 - 1) * r, 0.3); o.scale.setScalar(Math.max(0, enda(x))) }} />
    {/* Stækkuð mynd: blóðrauðinn inni í korninu */}
    <group position={sima ? [2.3, 2.75, 0.4] : [2.55, 2.35, 0.4]} rotation={[0.1, 0.1, 0]} scale={sima ? 1.1 : 1}>
      <mesh material={e.hylki} scale={[1.45, 0.95, 0.55]} renderOrder={5} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>
      <Agnir n={66} litur="#fff" lita={(i, c) => { c.set('#e0444a').lerp(new THREE.Color('#a04a9a'), Math.min(1, SK.current * 1.1) * (0.8 + 0.2 * slembi(i, 14))) }} f={(i, t, o) => { const r = Math.cbrt(slembi(i, 15)) * 0.82, w = slembi(i, 16) * 6.283, y = 2 * slembi(i, 17) - 1, q = Math.sqrt(1 - y * y), lag = i % 6, j = Math.floor(i / 6), k = mjuk(0.1, 0.8, SK.current), L = 1.1 * Math.sqrt(1 - ((lag - 2.5) / 3.6) ** 2); o.position.set(lerp(Math.cos(w) * q * r * 1.35 + 0.05 * Math.sin(t + i), lerp(-L, L, j / 10), k), lerp(y * r * 0.85 + 0.05 * Math.cos(t * 1.2 + i), (lag - 2.5) * 0.235 + 0.03 * Math.sin(j * 2.1), k), lerp(Math.sin(w) * q * r * 0.4, 0.1 * Math.cos(j * 2.1 + lag), k)); o.rotation.set(i * (1 - k), j * 0.6, 0) }}><icosahedronGeometry args={[0.125, 1]} /></Agnir>
      <Merki position={[sima ? -0.4 : 0, sima ? -1.15 : -1.18, 0.3]} texti={a.sk > 0.5 ? 'Blóðrauði S myndar stífa þræði' : a.sk ? 'Þræðirnir verða færri' : 'Blóðrauði leikur laus'} flokkur={a.sk > 0.5 ? 'fremst' : ''} />
    </group>
    <Merki position={[0.3, sima ? -3.2 : -0.75, 0.9]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && <><Merki position={[-3.3, 1.5, 0.3]} texti="Blóð með súrefni" flokkur="daufur" /><Merki position={[4.6, -2.15, 0.3]} texti="Vefjafrumur" flokkur="daufur" /></>}
  </group>
}
