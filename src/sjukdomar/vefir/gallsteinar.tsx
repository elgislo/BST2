import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ko: kólesteról í gallinu. kr: kristallar. st: stærð steina. fast: steinn í hálsinum. bo: bólga. burt: blaðran hefur verið fjarlægð. */
const STIG = [
  { ko: 0.3, kr: 0, st: 0, fast: 0, bo: 0, burt: 0, merki: 'Kólesterólið er uppleyst' },
  { ko: 1, kr: 1, st: 0.12, fast: 0, bo: 0, burt: 0, merki: 'Kristallar falla út' },
  { ko: 0.4, kr: 0.4, st: 1, fast: 0, bo: 0, burt: 0, merki: 'Steinar án einkenna' },
  { ko: 0.4, kr: 0.3, st: 1, fast: 1, bo: 0.3, burt: 0, merki: 'Steinn í hálsinum' },
  { ko: 0.4, kr: 0.3, st: 1, fast: 1, bo: 1, burt: 0, merki: 'Bólgin gallblaðra' },
  { ko: 0.3, kr: 0, st: 0, fast: 0, bo: 0, burt: 1, merki: 'Gallið rennur beint úr lifrinni' },
]
const kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')
const ror = (p: P3[], r: number, n = 60, m = 16) => new THREE.TubeGeometry(kurva(p), n, r, m)
/** Útlína blöðrunnar frá botni upp í háls. */
const UTL: [number, number][] = [[0, -2], [0.75, -1.86], [1.25, -1.35], [1.47, -0.6], [1.34, 0.2], [0.95, 1], [0.52, 1.7], [0.3, 2.15], [0.24, 2.55]]
const snid = (() => { const c = new THREE.SplineCurve(UTL.map(([x, y]) => new THREE.Vector2(x, y))); return (d: number, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const p = c.getPoint(i / n), t = c.getTangent(i / n); return new THREE.Vector2(Math.max(0, p.x - t.y * d), p.y + t.x * d) }) })()
const geisli = (y: number) => { for (let i = 1; i < UTL.length; i++) if (y < UTL[i][1]) { const [a, b] = [UTL[i - 1], UTL[i]]; return lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1])) } return 0.24 }
const OP = 2.1, STEINAR: P3[] = [[-0.35, -1.45, 0.1], [0.38, -1.4, 0.05], [0, -1.42, 0.55], [0.05, -0.95, 0.15], [-0.6, -0.92, 0.25], [0.62, -0.88, 0.25], [0.05, -1, -0.55], [0.25, -0.5, 0.35]], HRINGUR = 8
/** Gallblaðra skorin að framan, gallrásirnar og skeifugörnin. Blaðran dregst saman þegar fita kemur í görnina. */
export function Gallbladran({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), li = useNet('lifur'), KO = useMjukt(a.ko, 0.8), KR = useMjukt(a.kr, 0.7), ST = useMjukt(a.st, 0.5), FA = useMjukt(a.fast, 0.9), BO = useMjukt(a.bo, 0.6), BU = useMjukt(a.burt, 1), T = useRef(0), sam = useRef(0), hopur = useRef<THREE.Group>(null), steinn = useRef<THREE.Mesh>(null), hringv = useRef<THREE.Mesh>(null)
  const M = useMemo(() => {
    const ut = snid(0), inn = snid(0.17), vk = inn.map((p) => new THREE.Vector2(Math.max(0, p.x - 0.02), Math.min(1.9, p.y))).filter((p, i, q) => i === 0 || p.y > q[i - 1].y + 1e-4)
    return { veggur: new THREE.LatheGeometry([...ut, ...inn.slice().reverse()], 72, OP / 2, Math.PI * 2 - OP), flotur: new THREE.ShapeGeometry(new THREE.Shape([...ut, ...inn.slice().reverse()])), vokvi: new THREE.LatheGeometry([...vk, new THREE.Vector2(0, vk.at(-1)!.y)], 64), gall: ror([[0.05, 2.45, 0], [0.25, 2.95, 0.1], [0.7, 3.15, 0], [1.05, 2.85, -0.1], [1.5, 3, 0], [2, 2.75, 0], [2.36, 2.2, 0]], 0.2), rasin: ror([[2.4, 4.9, -0.4], [2.25, 4, -0.1], [2, 2.7, 0], [1.95, 1, 0.05], [2.05, -0.8, 0.1], [2.3, -2.1, 0.1]], 0.27, 80), gorn: ror([[1.2, -1.75, -0.7], [2.5, -2.35, -0.2], [3.9, -2.7, 0], [5.4, -2.4, 0], [7.2, -2.6, 0]], 0.82, 90, 28) }
  }, [])
  const vegg = useVef({ a: '#d9a27a', b: '#a86a4c', tid: 5, hryf: 0.03, tvihlida: true }), gangar = useVef({ a: '#c9a86a', b: '#8d7440', tid: 5, hryf: 0.02 }), gorn = useVef({ a: '#e0a08c', b: '#a8604f', tid: 3, hryf: 0.04 }), lifur = useVef({ a: '#a8483c', b: '#6a241e', tid: 2, hryf: 0.02, gljai: 0.6 }), vodvi = useVef({ a: '#c8483c', b: '#7e2420', tid: 6, hryf: 0.03 })
  const e = useMemo(() => ({ vokvi: new THREE.MeshPhysicalMaterial({ color: '#4a5a0c', transparent: true, opacity: 0.4, roughness: 0.4, clearcoat: 0.3, depthWrite: false }), sar: new THREE.MeshPhysicalMaterial({ color: '#f0c4a0', roughness: 0.6, side: THREE.DoubleSide }), fastur: new THREE.MeshPhysicalMaterial({ color: '#b8741a', roughness: 0.4, clearcoat: 0.5, emissive: '#ff3a1a', emissiveIntensity: 0 }), a: new THREE.Color('#d9a27a'), b: new THREE.Color('#d83a30'), c: new THREE.Color('#f0c4a0'), d: new THREE.Color('#f07a60') }), [])
  const stada = useMemo(() => Array.from({ length: 330 }, (_, i) => { const y = -1.78 + 3.4 * slembi(i, 1) ** 1.25, w = slembi(i, 2) * 6.283, r = (geisli(y) - 0.3) * Math.sqrt(slembi(i, 3)); return new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r) }), [])
  /** Leið gallsins úr blöðrunni og leið þess beint úr lifrinni. */
  const L = useMemo(() => [kurva([[-1.6, 1.2, 0.3], [-1.1, 2, 0.3], [-0.62, 2.8, 0.35], [-0.05, 3.05, 0.3], [0.4, 2.85, 0.25], [0.95, 2.9, 0.3], [1.25, 2.1, 0.35], [1.25, 0.3, 0.4], [1.45, -1.5, 0.45], [2.3, -2.3, 0.75], [4, -2.6, 0.9], [6.2, -2.4, 0.9]]), kurva([[1.65, 4.9, 0], [1.5, 4, 0.25], [1.25, 2.7, 0.35], [1.2, 1, 0.4], [1.35, -0.8, 0.42], [1.55, -1.7, 0.5], [2.6, -2.3, 0.8], [4, -2.6, 0.9], [6.2, -2.4, 0.9]])], [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current % HRINGUR; sam.current = mjuk(1.6, 3.2, t) * (1 - mjuk(5.6, 7.4, t)); const f = FA.current, m = sam.current, titr = f * m * 0.02 * Math.sin(T.current * 26), k = 1 - 0.3 * m * (1 - 0.75 * f) + 0.14 * BO.current, b = Math.max(0.001, 1 - BU.current)
    hopur.current?.scale.set((k + titr) * b, (1 - 0.12 * m * (1 - 0.7 * f)) * b, (k + titr) * b); hringv.current?.scale.setScalar(1 + 0.4 * Math.max(m, BU.current * 0.6))
    vegg.color.copy(e.a).lerp(e.b, 0.75 * BO.current); e.sar.color.copy(e.c).lerp(e.d, BO.current); e.fastur.emissiveIntensity = 0.2 + 0.5 * m; if (steinn.current) { steinn.current.scale.setScalar(Math.max(0.001, f)); steinn.current.position.y = lerp(0.2, 1.5 + 0.12 * m, f) }
  })
  const rennur = () => Math.max(sam.current * (1 - FA.current) * (1 - BU.current), 0)
  return <group position={sima ? [0.05, 0.95, 0] : [0.55, 0.35, 0]} scale={sima ? 0.46 : 0.8}>
    <mesh geometry={li.heil} material={lifur} position={[-0.2, 3.35, -2.6]} scale={[1.45, 1.1, 1]} raycast={() => null} />
    <group position={[-0.72, 0.1, 0]} rotation={[0, 0, -0.12]}><group ref={hopur} position={[-0.6, 2.55, 0]}><group position={[0, -2.55, 0]}>
      <mesh geometry={M.veggur} material={vegg} raycast={() => null} />{[OP / 2, -OP / 2].map((w) => <mesh key={w} geometry={M.flotur} material={e.sar} rotation={[0, w - Math.PI / 2, 0]} raycast={() => null} />)}<mesh geometry={M.vokvi} material={e.vokvi} renderOrder={4} raycast={() => null} />
      {/* Gallsölt halda kólesterólinu uppleystu. Þegar það er of mikið falla kristallar út. */}
      <Agnir n={110} litur="#8ab41a" ljos={0.08} f={(i, t, o) => { o.position.copy(stada[i]); o.position.y += 0.05 * Math.sin(t + i); o.rotation.set(t * 0.4 + i, i, 0) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
      <Agnir n={130} litur="#ffd24a" ljos={0.12} f={(i, t, o) => { if (slembi(i, 4) > KO.current) return false; o.position.copy(stada[i + 170]); o.position.x += 0.04 * Math.sin(t * 1.2 + i) }}><boxGeometry args={[0.13, 0.13, 0.05]} /></Agnir>
      <Agnir n={110} litur="#fff2c0" ljos={0.45} f={(i, t, o) => { if (slembi(i, 9) > KR.current) return false; const y = -1.75 + 1.6 * slembi(i, 10) ** 2, w = slembi(i, 11) * 6.28, r = geisli(y) - 0.26; o.position.set(Math.sin(w) * r, y, Math.cos(w) * r); o.rotation.set(i, t * 0.3 + i, 0) }}><boxGeometry args={[0.14, 0.14, 0.035]} /></Agnir>
      <Agnir n={8} litur="#a86a14" ljos={0} f={(i, _t, o) => { const q = mjuk(i * 0.05, 0.5 + i * 0.07, ST.current); if (q < 0.02) return false; o.position.set(...STEINAR[i]); o.rotation.set(i * 1.3, i * 2.1, i * 0.7); o.scale.setScalar(q * (0.85 + 0.35 * slembi(i, 12)) * (i === 7 ? 1 - FA.current : 1)) }}><dodecahedronGeometry args={[0.38, 0]} /></Agnir>
      <mesh ref={steinn} position={[0, 1.5, 0.22]} material={e.fastur} raycast={() => null}><dodecahedronGeometry args={[0.38, 0]} /></mesh>
    </group></group></group>
    <mesh geometry={M.gall} material={gangar} position={[-1.1, 0.2, 0]} raycast={() => null} visible={a.burt < 1} /><mesh geometry={M.rasin} material={gangar} position={[-0.75, 0, 0]} raycast={() => null} /><mesh geometry={M.gorn} material={gorn} raycast={() => null} />
    <mesh ref={hringv} position={[1.38, -1.5, 0.1]} rotation={[Math.PI / 2 - 0.15, 0.12, 0]} material={vodvi} raycast={() => null}><torusGeometry args={[0.36, 0.13, 16, 40]} /></mesh>
    <Agnir n={110} litur="#b8d83a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 13) > rennur() * 1.2) return false; const u = (slembi(i, 14) + t * 0.2) % 1; L[0].getPoint(u, o.position); o.position.x += 0.18 * (slembi(i, 15) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><sphereGeometry args={[0.1, 12, 9]} /></Agnir>
    <Agnir n={60} litur="#b8d83a" ljos={0.5} f={(i, t, o) => { if (slembi(i, 16) > 0.22 + 0.75 * BU.current) return false; const u = (slembi(i, 17) + t * 0.11) % 1; L[1].getPoint(u, o.position); o.position.x += 0.18 * (slembi(i, 18) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><sphereGeometry args={[0.09, 12, 9]} /></Agnir>
    {/* Fitan í görninni og boðefnið CCK sem hún kveikir */}
    <Agnir n={12} litur="#ffc94a" ljos={0.15} f={(i, t, o) => { const u = (i / 12 + t * 0.05) % 1; o.position.set(lerp(1.9, 6.4, u), -2.45 + 0.28 * Math.sin(i * 3), 0.78); o.scale.setScalar(lerp(1.1, 0.55, u) * Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.2, 20, 14]} /></Agnir>
    <Agnir n={26} litur="#ff7ad1" ljos={0.7} f={(i, t, o) => { const m = mjuk(0.4, 1.2, T.current % HRINGUR) * (1 - mjuk(4.6, 5.6, T.current % HRINGUR)); if (slembi(i, 19) > m) return false; const u = (slembi(i, 20) + t * 0.3) % 1, h = 1.2 * Math.sin(u * 3.14); o.position.set(lerp(3.2, -0.2, u) + h * 0.5, lerp(-2, 0.2, u), 1.2 + 0.6 * h); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><tetrahedronGeometry args={[0.13, 0]} /></Agnir>
    <Agnir n={40} litur="#ff4a30" ljos={0.9} r={0.055} f={(i, t, o) => { const p = Math.max(BO.current * 0.7, FA.current * sam.current); if (slembi(i, 21) > p) return false; const u = (slembi(i, 22) + t * 0.4) % 1, w = slembi(i, 23) * 6.283, y = -1.6 + 3.2 * slembi(i, 24), r = geisli(y) * 1.12 + 0.55 * u; o.position.set(-1.3 + Math.cos(w) * r, y + 0.2, Math.sin(w) * r); o.scale.setScalar(1 - u) }} />
    <Merki position={a.burt ? [0.75, 1.6, 0.4] : a.fast && a.bo < 1 ? [-1, 1.75, 0.6] : [-2.55, 0.1, 0.4]} hlid={sima ? 0 : -46} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
    <Merki position={[1.55, 2.6, 0.3]} hlid={sima ? 0 : 60} texti="Gallrás" flokkur={sima ? 'daufur' : 'lina daufur'} /><Merki position={[4.2, -2.55, 0.9]} texti="Skeifugörn" flokkur="daufur" />{!sima && <><Merki position={[1.75, -1.45, 0.3]} hlid={60} texti="Hringvöðvi" flokkur="lina daufur" /><Merki position={[2.6, 3.7, 0]} texti="Lifur" flokkur="daufur" /></>}
  </group>
}
