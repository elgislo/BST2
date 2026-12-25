import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** lo: hve lokuð kokhlustin er. bu: hljóðhimnan, neikvætt er sog inn á við og jákvætt bungar út. vo: vökvi. gr: gröftur. ba: bakteríur. ro: roði. ga: gat. */
const STIG = [
  { lo: 0, bu: 0, vo: 0, gr: 0, ba: 0, ro: 0, ga: 0, merki: 'Hljóðhimnan sveiflast', hlust: 'Kokhlustin opnast' },
  { lo: 1, bu: -1, vo: 0.06, gr: 0, ba: 0, ro: 0.25, ga: 0, merki: 'Himnan sogast inn', hlust: 'Kokhlustin er bólgin' },
  { lo: 1, bu: -0.3, vo: 0.55, gr: 0.15, ba: 0.25, ro: 0.45, ga: 0, merki: 'Vökvi í miðeyra', hlust: 'Kokhlustin er lokuð' },
  { lo: 1, bu: 1, vo: 0.96, gr: 1, ba: 1, ro: 1, ga: 0, merki: 'Himnan bungar út', hlust: 'Kokhlustin er lokuð' },
  { lo: 0.75, bu: 0.15, vo: 0.45, gr: 1, ba: 0.6, ro: 0.8, ga: 1, merki: 'Gat á himnunni', hlust: 'Kokhlustin er bólgin' },
]
const HX = -0.2, HR = 1, X1 = 1.95, NX = 46
/** Geisli miðeyrans eftir staðnum x. */
const hol = (x: number) => { const u = Math.min(1, Math.max(0, (x - HX) / (X1 - HX))); return lerp(HR, 0.5, u ** 3) + 0.2 * Math.sin(Math.PI * u) }
const kr = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
/** Kokhlustin liggur frá miðeyranu niður í kok. */
const HLUST = kr([[1.15, -0.72, 0], [1.75, -1.2, 0], [2.6, -1.75, 0], [3.5, -2.25, 0], [4.3, -2.6, 0]]), HP = HLUST.getSpacedPoints(80)
const leid = (u: number): [number, number, number, number] => { const i = Math.min(79, Math.floor(u * 80)), a = HP[i], b = HP[i + 1], k = u * 80 - i, dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); return [lerp(a.x, b.x, k), lerp(a.y, b.y, k), -dy / l, dx / l] }
const SNIGILL = kr(Array.from({ length: 46 }, (_, i) => { const u = i / 45, w = -1.9 + u * 15.5, r = 0.86 * (1 - 0.86 * u); return [Math.cos(w) * r, Math.sin(w) * r, u * 0.62] as P3 })), BOGAR: [P3, P3][] = [[[0.02, 0.86, 0], [0, 0, 0]], [[-0.02, 0.78, -0.1], [0, 1.45, 0]], [[0.05, 0.62, 0.05], [1.35, 0, 0.35]]]
export function Midevra({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), LO = useMjukt(a.lo, 0.9), BU = useMjukt(a.bu, 0.8), VO = useMjukt(a.vo, 0.6), GR = useMjukt(a.gr, 0.6), BA = useMjukt(a.ba, 0.6), RO = useMjukt(a.ro, 0.7), GA = useMjukt(a.ga, 1), T = useRef(0), bein = useRef<THREE.Group>(null), istad = useRef<THREE.Group>(null)
  const hud = useVef({ a: '#c88a70', b: '#8a5040', tid: 3, hryf: 0.02, gljai: 0.35, tvihlida: true }), beinv = useVef({ a: '#c4ac88', b: '#8a7050', tid: 4.5, hryf: 0.05, gljai: 0.3, tvihlida: true }), slim = useVef({ a: '#c87068', b: '#8e3c40', tid: 4, hryf: 0.02, gljai: 0.7, tvihlida: true }), snig = useVef({ a: '#a88cc4', b: '#6a4c90', tid: 3, hryf: 0.015, gljai: 0.6 })
  const gat = useMemo(() => ({ value: 0 }), []), haed = useMemo(() => ({ value: -2 }), [])
  const e = useMemo(() => {
    const himna = new THREE.MeshPhysicalMaterial({ color: '#b8b0a4', roughness: 0.3, clearcoat: 0.8, transparent: true, opacity: 0.86, side: THREE.DoubleSide })
    himna.onBeforeCompile = (h) => { h.uniforms.gat = gat; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gp;').replace('#include <begin_vertex>', '#include <begin_vertex>\ngp=position;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gp;uniform float gat;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat gd=length(gp.yz-vec2(-.42,.18))+.035*sin(atan(gp.y+.42,gp.z-.18)*5.);if(gd<gat*.27)discard;') }
    const vokvi = new THREE.MeshPhysicalMaterial({ color: '#c89a48', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })
    vokvi.onBeforeCompile = (h) => { h.uniforms.haed = haed; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying float gy;').replace('#include <begin_vertex>', '#include <begin_vertex>\ngy=position.y;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying float gy;uniform float haed;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(gy>haed)discard;') }
    return { himna, vokvi, bord: new THREE.MeshPhysicalMaterial({ color: '#d8ac58', roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }), bein: new THREE.MeshPhysicalMaterial({ color: '#d8c8a8', roughness: 0.45, clearcoat: 0.5 }), hvit: new THREE.MeshPhysicalMaterial({ color: '#b8a8e0', emissive: '#4a3a88', emissiveIntensity: 0.25, roughness: 0.5, clearcoat: 0.4 }), bakt: new THREE.MeshPhysicalMaterial({ color: '#4cb088', emissive: '#135a40', emissiveIntensity: 0.5, roughness: 0.4, clearcoat: 0.6 }) }
  }, [gat, haed])
  const LIT = useMemo(() => ({ perla: new THREE.Color('#b8b0a4'), raudur: new THREE.Color('#c0382e'), glaer: new THREE.Color('#c0a468'), gulur: new THREE.Color('#c0a040'), heil: new THREE.Color('#ffffff'), bolga: new THREE.Color('#ff9a90') }), [])
  const form = useMemo(() => {
    const R = 18, W = 60, p: number[] = [], ix: number[] = []; for (let j = 0; j <= R; j++) for (let i = 0; i <= W; i++) { const r = (j / R) * HR, w = (i / W) * Math.PI * 2; p.push(0, Math.sin(w) * r, Math.cos(w) * r) } for (let j = 0; j < R; j++) for (let i = 0; i < W; i++) { const q = j * (W + 1) + i; ix.push(q, q + 1, q + W + 1, q + 1, q + W + 2, q + W + 1) }
    const himna = new THREE.BufferGeometry(); himna.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); himna.setIndex(ix); himna.computeVertexNormals()
    const L = 44, vp: number[] = [], vi: number[] = []; for (let j = 0; j <= NX; j++) for (let i = 0; i <= L; i++) { const x = lerp(HX + 0.02, X1 - 0.02, j / NX), r = hol(x) - 0.03, w = (i / L) * Math.PI * 2; vp.push(x, Math.sin(w) * r, Math.min(0.34, Math.cos(w) * r)) } for (let j = 0; j < NX; j++) for (let i = 0; i < L; i++) { const q = j * (L + 1) + i; vi.push(q, q + 1, q + L + 1, q + 1, q + L + 2, q + L + 1) }
    const vokvi = new THREE.BufferGeometry(); vokvi.setAttribute('position', new THREE.Float32BufferAttribute(vp, 3)); vokvi.setIndex(vi); vokvi.computeVertexNormals()
    const bord = new THREE.BufferGeometry(), bi: number[] = []; for (let j = 0; j < NX; j++) { const q = j * 2; bi.push(q, q + 1, q + 2, q + 1, q + 3, q + 2) } bord.setAttribute('position', new THREE.BufferAttribute(new Float32Array((NX + 1) * 6), 3)); bord.setIndex(bi)
    return { himna, vokvi, bord, hamar: new THREE.TubeGeometry(kr([[0.12, -0.08, 0.05], [0.16, 0.3, 0.03], [0.26, 0.62, 0], [0.36, 0.86, 0]]), 40, 0.075, 12), stedi: new THREE.TubeGeometry(kr([[0.66, 0.84, -0.02], [0.8, 0.5, 0], [0.92, 0.16, 0], [1.1, 0.08, 0]]), 40, 0.065, 12), istad: new THREE.TubeGeometry(kr([[1.12, 0.08, 0], [1.3, 0.24, 0], [1.72, 0.27, 0]]), 30, 0.045, 10), istad2: new THREE.TubeGeometry(kr([[1.12, 0.08, 0], [1.3, -0.08, 0], [1.72, -0.11, 0]]), 30, 0.045, 10), snigill: new THREE.TubeGeometry(SNIGILL, 260, 0.25, 22), bakt: mergeGeometries([new THREE.SphereGeometry(0.046, 14, 10).translate(-0.04, 0, 0), new THREE.SphereGeometry(0.046, 14, 10).translate(0.04, 0, 0)])! }
  }, [])
  /** Hljóð deyr út þegar vökvi fyllir miðeyrað eða himnan er strekkt. */
  const hljod = () => Math.max(0.08, 1 - 0.75 * VO.current - 0.45 * Math.abs(BU.current) * (1 - VO.current) - 0.25 * GA.current), sveifla = (t: number) => Math.sin(t * 9) * 0.06 * hljod()
  const himnuX = (r: number, t: number) => { const k = 1 - (r / HR) ** 2; return HX + k * (0.24 - (BU.current > 0 ? 0.66 : 0.2) * BU.current + sveifla(t)) }
  const bord = () => lerp(-1.22, 1.12, VO.current)
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, p = form.himna.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i += 3) p[i] = himnuX(Math.hypot(p[i + 1], p[i + 2]), t); form.himna.attributes.position.needsUpdate = true; form.himna.computeVertexNormals()
    e.himna.color.copy(LIT.perla).lerp(LIT.raudur, RO.current * 0.85); e.vokvi.color.copy(LIT.glaer).lerp(LIT.gulur, GR.current); e.bord.color.copy(e.vokvi.color); e.vokvi.opacity = lerp(0.32, 0.6, GR.current); gat.value = GA.current; haed.value = bord()
    const sv = sveifla(t), si = 0.24 - (BU.current > 0 ? 0.4 : 0.2) * BU.current; if (bein.current) { bein.current.rotation.z = -(sv + (si - 0.24) * 0.5) * 0.9 } if (istad.current) istad.current.position.x = sv * 0.8
    const h = bord(), q = form.bord.attributes.position.array as Float32Array; for (let j = 0; j <= NX; j++) { const x = lerp(HX + 0.02, X1 - 0.02, j / NX), z = Math.sqrt(Math.max(0, (hol(x) - 0.03) ** 2 - h * h)), y = h + 0.015 * Math.sin(x * 5 + t * 2) * (z > 0 ? 1 : 0); q[j * 6] = x; q[j * 6 + 1] = y; q[j * 6 + 2] = -z; q[j * 6 + 3] = x; q[j * 6 + 4] = y; q[j * 6 + 5] = Math.min(0.34, z) } form.bord.attributes.position.needsUpdate = true; form.bord.computeVertexNormals()
  })
  /** Staður inni í vökvanum í miðeyranu. */
  const iVokva = (i: number, t: number, o: THREE.Vector3) => { const x = lerp(HX + 0.3, X1 - 0.3, slembi(i, 1)), r = hol(x) - 0.2, y = lerp(-r, Math.min(r, bord() - 0.08), slembi(i, 2)), z = Math.sqrt(Math.max(0, r * r - y * y)); o.set(x + 0.04 * Math.sin(t + i), y + 0.04 * Math.cos(t * 0.8 + i), lerp(-z * 0.5, Math.min(0.3, z), slembi(i, 3))) }
  const op = () => lerp(0.17 + 0.05 * Math.max(0, Math.sin(T.current * 1.3)), 0.012, LO.current)
  return <group position={sima ? [0.05, 0.95, 0] : [0.95, 0.5, 0]} scale={sima ? 0.47 : 0.83} rotation={[0.06, -0.12, 0]}>
    {/* Hlustin og beinið utan um */}
    <Lag x0={-4.1} x1={HX} n={70} inn={(u) => 0.92 + 0.05 * Math.sin(u * 9)} ut={(u) => 1.08 + 0.05 * Math.sin(u * 9)} efni={hud} lykill={() => 1} />
    <Lag x0={-3.1} x1={X1 + 0.12} n={90} inn={(u) => { const x = lerp(-3.1, X1 + 0.12, u); return x < HX ? 1.08 + 0.05 * Math.sin(((x + 4.1) / 3.9) * 9) : hol(x) + 0.06 }} ut={(u) => 1.62 + 0.1 * Math.sin(u * 14) - 0.3 * u ** 4} efni={beinv} lykill={() => 1} />
    <Lag x0={HX} x1={X1} n={50} inn={(u) => hol(lerp(HX, X1, u)) - 0.05 * RO.current} ut={(u) => hol(lerp(HX, X1, u)) + 0.07} efni={slim} lykill={() => RO.current} />
    <Lag n={70} leid={leid} inn={(u) => op() * lerp(1, 1.5, mjuk(0.75, 1, u))} ut={(u) => lerp(0.32, 0.46, LO.current) * lerp(1, 1.15, mjuk(0.75, 1, u))} efni={slim} lykill={() => LO.current * 3 + op()} />
    <mesh geometry={form.himna} material={e.himna} renderOrder={2} frustumCulled={false} raycast={() => null} />
    {/* Heyrnarbeinin: hamar, steðji og ístað */}
    <group position={[0.36, 0.86, 0]}><group ref={bein}><group position={[-0.36, -0.86, 0]}>
      <mesh geometry={form.hamar} material={e.bein} raycast={() => null} /><mesh position={[0.38, 0.9, 0]} scale={[0.17, 0.2, 0.17]} material={e.bein} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>
      <mesh geometry={form.stedi} material={e.bein} raycast={() => null} /><mesh position={[0.62, 0.86, 0]} rotation={[0, 0, -0.4]} scale={[0.19, 0.17, 0.15]} material={e.bein} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>
    </group></group></group>
    <group ref={istad}><mesh geometry={form.istad} material={e.bein} raycast={() => null} /><mesh geometry={form.istad2} material={e.bein} raycast={() => null} /><mesh position={[1.74, 0.08, 0]} scale={[0.05, 0.27, 0.17]} material={e.bein} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh></group>
    {/* Kuðungur og bogagöng innra eyrans */}
    <group position={[3.05, 0.1, -0.1]} rotation={[-0.1, 0.25, 0]}><mesh geometry={form.snigill} material={snig} raycast={() => null} /></group>
    <group position={[2.35, 0.62, -0.45]}>{BOGAR.map(([p, r], i) => <mesh key={i} position={p} rotation={r} material={snig} raycast={() => null}><torusGeometry args={[0.5, 0.085, 16, 60]} /></mesh>)}</group>
    <Agnir n={44} litur="#ffd070" ljos={0.9} r={0.045} f={(i, t, o) => { if (slembi(i, 4) > hljod() * 1.05) return false; const u = (slembi(i, 5) + t * 0.14) % 1; SNIGILL.getPoint(u, o.position); o.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.25); o.position.x += 3.05; o.position.y += 0.1; o.position.z += 0.2; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    {/* Hljóðbylgjur inn hlustina */}
    <Agnir n={7} litur="#ffd070" ljos={0.8} gegn={0.75} f={(i, t, o) => { const u = (i / 7 + t * 0.22) % 1; o.position.set(lerp(-4, HX - 0.25, u), 0, 0.05); o.rotation.y = Math.PI / 2; const k = 0.62 + 0.05 * Math.sin(t * 6 + i); o.scale.set(k, k, 1).multiplyScalar(Math.min(1, u * 7, (1 - u) * 8)) }}><torusGeometry args={[1, 0.022, 10, 60]} /></Agnir>
    {/* Loft um kokhlustina þegar hún opnast */}
    <Agnir n={26} litur="#8fd8ff" ljos={0.5} r={0.05} f={(i, t, o) => { if (slembi(i, 6) < LO.current * 1.1) return false; const u = (slembi(i, 7) + t * 0.12 * (i % 2 ? 1 : 0.8)) % 1; HLUST.getPoint(i % 2 ? u : 1 - u, o.position); o.position.z += 0.12; o.position.y += 0.08 * (slembi(i, 8) - 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <mesh geometry={form.vokvi} material={e.vokvi} renderOrder={4} raycast={() => null} /><mesh geometry={form.bord} material={e.bord} renderOrder={5} frustumCulled={false} raycast={() => null} />
    <Eintok n={90} geo={form.bakt} efni={e.bakt} f={(i, o, t) => { if (slembi(i, 9) > BA.current) return false; iVokva(i, t, o.position); o.rotation.set(0, 0, i + 0.4 * Math.sin(t + i)); o.scale.setScalar(1.15) }} />
    <Eintok n={26} geo={bf.neutrofill} efni={e.hvit} f={(i, o, t) => { if (slembi(i, 10) > GR.current * 0.9 || VO.current < 0.2) return false; iVokva(i + 200, t * 0.7, o.position); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.17) }} />
    {/* Gröftur lekur út um gatið */}
    <Agnir n={46} litur="#c0a040" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 11) + t * 0.13) % 1; if (GA.current < 0.4 || slembi(i, 12) > GA.current) return false; const y = u < 0.25 ? lerp(-0.42, -0.86, mjuk(0, 1, u * 4)) : -0.86 - 0.02 * Math.sin(i); o.position.set(lerp(HX + 0.1, -2.4, u ** 0.8), y, 0.18 - 0.25 * u + 0.2 * (slembi(i, 13) - 0.5)); o.scale.set(1.5, 0.8, 1).multiplyScalar(0.1 * (0.7 + 0.6 * slembi(i, 14)) * Math.min(1, u * 9, (1 - u) * 5)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
    <Merki position={sima ? [-1, 1.95, 0.3] : [-0.2, 1.25, 0.4]} hlid={sima ? 0 : -70} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [2.4, -3.1, 0.4] : [2.5, -1.75, 0.5]} hlid={sima ? 0 : 70} texti={a.hlust} flokkur={sima ? (a.lo > 0.5 ? '' : 'daufur') : a.lo > 0.5 ? 'lina' : 'lina daufur'} />
    <Merki position={[sima ? 3.2 : 3.05, sima ? 1.75 : -0.95, 0.6]} hlid={0} texti={a.vo > 0.4 ? sima ? 'Dauft hljóð' : 'Dauft hljóð í kuðungi' : 'Kuðungur'} flokkur={a.vo > 0.4 ? '' : 'daufur'} />
    {!sima && <><Merki position={[0.55, 1.05, 0.4]} hlid={64} texti="Heyrnarbein" flokkur="lina daufur" /><Merki position={[-2.4, -1.25, 0.4]} hlid={0} texti={a.ga ? 'Gröftur lekur út' : 'Hlust'} flokkur={a.ga ? '' : 'daufur'} /></>}
  </group>
}
