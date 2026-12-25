/** Senur um nýrnapípluna sem fleiri en eitt heilkenni nota: nýrungurinn allur og frumuveggur með ferjum. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useSima } from './Litningar'
import { Mott, Rammi, S, slanga, type P3 } from './Rammi'

export const NA = '#e09a48', KAL = '#a07ae0', KLOR = '#7ab870', VATN = '#5aa0d8', SYKUR = '#e0c050', FOSFAT = '#e07a6a', AMINO = '#60b8a8', BIKAR = '#8ab0e8'

/* ---------- Nýrungurinn ---------- */
export type Hluti = 'nar' | 'lykkja' | 'fjar' | 'safn'
const hnykill = (x0: number, x1: number, y: number, hr: number, a0: number, r: number): P3[] => Array.from({ length: Math.round(hr * 10) + 1 }, (_, i) => { const u = i / Math.round(hr * 10), a = a0 + u * hr * 6.2832, b = r * Math.min(1, 0.5 + u * 4, 0.5 + (1 - u) * 4); return [x0 + (x1 - x0) * u, y + Math.sin(a) * b, Math.cos(a) * b * 0.6] })
const NAR: P3[] = [[-2.35, 1.5, 0], [-2.1, 1.5, 0], ...hnykill(-1.85, -0.75, 1.55, 2.3, Math.PI, 0.55), [-0.45, 1.1, 0], [-0.4, 0.4, 0]]
const LYKKJA: P3[] = [[-0.4, 0.4, 0], [-0.4, -0.8, 0], [-0.4, -1.75, 0], [-0.25, -2.1, 0], [0.05, -2.2, 0], [0.35, -2.1, 0], [0.5, -1.75, 0], [0.5, -0.8, 0], [0.5, 0.4, 0]]
const FJAR: P3[] = [[0.5, 0.4, 0], [0.55, 1, 0], ...hnykill(0.85, 1.75, 1.55, 1.8, Math.PI, 0.48), [2.15, 1.45, 0], [2.4, 0.9, 0]]
const SAFN: P3[] = [[2.4, 0.9, 0], [2.42, 0, 0], [2.42, -1.2, 0], [2.42, -2.3, 0]]
const PARTAR: Record<Hluti, { p: P3[]; r: number; n: string; m: P3 }> = { nar: { p: NAR, r: 0.19, n: 'Bugapípla nær', m: [-1.3, 2.55, 0] }, lykkja: { p: LYKKJA, r: 0.15, n: 'Henle-lykkja', m: [-1.35, -1.35, 0] }, fjar: { p: FJAR, r: 0.18, n: 'Bugapípla fjær', m: [1.25, 2.45, 0] }, safn: { p: SAFN, r: 0.24, n: 'Safnrás', m: [3.3, -0.35, 0] } }
const ROD: Hluti[] = ['nar', 'lykkja', 'fjar', 'safn'], NET = Object.fromEntries(ROD.map((h) => [h, slanga(PARTAR[h].p, PARTAR[h].r, h === 'safn' ? 40 : 160)])) as unknown as Record<Hluti, THREE.BufferGeometry>
const LEID = new THREE.CatmullRomCurve3([...NAR, ...LYKKJA.slice(1), ...FJAR.slice(1), ...SAFN.slice(1)].map((p) => new THREE.Vector3(...p)), false, 'centripetal'), PKT = LEID.getSpacedPoints(600)
const stadur = (p: P3) => { let b = 0, d = 1e9; PKT.forEach((q, i) => { const e = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2 + (q.z - p[2]) ** 2; if (e < d) { d = e; b = i } }); return b / 600 }
const BIL: Record<Hluti, [number, number]> = (() => { const a = stadur(LYKKJA[0]), b = stadur(FJAR[0]), c = stadur(SAFN[0]); return { nar: [0.02, a], lykkja: [a + (b - a) * 0.62, b], fjar: [b, c], safn: [c, 0.98] } })()
const HNO: P3[] = Array.from({ length: 60 }, (_, i) => { const u = i / 59, a = u * 34, y = 0.42 * Math.cos(u * 15.7), r = Math.sqrt(Math.max(0.02, 0.2 - y * y * 0.8)); return [-2.95 + Math.cos(a) * r, 1.5 + y, Math.sin(a) * r] }), HNOD = slanga([[-3.9, 2.1, 0], [-3.5, 1.85, 0], ...HNO, [-3.5, 1.3, 0], [-3.9, 1.05, 0]], 0.085, 420)
const kv = (s: number, o: THREE.Vector3) => { const x = Math.min(599.99, Math.max(0, s) * 600), i = Math.floor(x); return o.copy(PKT[i]).lerp(PKT[i + 1], x - i) }
/** c: litur. h: hvar efnið er tekið upp. tap: hlutfall sem er ekki tekið upp þar. inn: efnið fer úr blóði í píplu í safnrásinni í stað þess að síast. n: fjöldi agna. */
export interface Efni { c: string; h: Hluti; tap: number; inn?: boolean; n?: number }
export function Nyrungi({ efni, merkt, merki, lykill }: { efni: Efni[]; merkt?: Hluti | Hluti[]; merki: string; lykill: number }) {
  const sima = useSima(), m = merkt ? [merkt].flat() : []
  return <Rammi y={0.4} snu={[0.08, -0.12, 0]} s={0.98}>
    <mesh geometry={HNOD} raycast={() => null}><Mott c="#a83c44" /></mesh><mesh position={[-2.95, 1.5, 0]} renderOrder={5} raycast={() => null}><sphereGeometry args={[0.68, 44, 32]} /><meshPhysicalMaterial color="#c8a878" transparent opacity={0.16} depthWrite={false} roughness={0.5} /></mesh>
    {ROD.map((h) => <Partur key={h} h={h} k={m.length === 0 ? 0.35 : m.includes(h) ? 1 : 0} />)}
    {efni.map((e, i) => <Straumur key={i} e={e} j={i} />)}
    {ROD.filter((h) => !sima || m.includes(h)).map((h) => <Merki key={h} position={PARTAR[h].m} texti={PARTAR[h].n} flokkur="daufur" />)}
    <Merki position={[3.15, -2.2, 0]} texti="Þvag" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.95, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
function Partur({ h, k }: { h: Hluti; k: number }) {
  const q = useMjukt(k, 1.6), e = useMemo(() => new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.3, depthWrite: false, roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide, envMapIntensity: 0.4 }), []), a = useMemo(() => new THREE.Color('#7a6890'), []), b = useMemo(() => new THREE.Color('#e0a060'), [])
  useFrame(({ clock }) => { e.color.copy(a).lerp(b, q.current); e.emissive.copy(b); e.emissiveIntensity = 0.14 * q.current * (0.75 + 0.25 * Math.sin(clock.elapsedTime * 2)); e.opacity = 0.24 + 0.16 * q.current })
  return <mesh geometry={NET[h]} material={e} renderOrder={5} raycast={() => null} />
}
/** Hver ögn síast í hnoðranum og fer annað hvort út úr pípunni í sínum hluta eða alla leið í þvagið. */
function Straumur({ e, j }: { e: Efni; j: number }) {
  const tap = useMjukt(e.tap, 1), v = useMemo(() => new THREE.Vector3(), []), n = e.n ?? 60, [a, b] = BIL[e.h]
  return <Agnir n={n} litur={e.c} ljos={0.25} r={0.062} f={(i, t, o) => {
    const z = (k: number) => slembi(i + j * 97, k), u = (z(1) + t * 0.055) % 1, s = u * 1.0
    if (e.inn) { // Seytt úr blóðinu í safnrásina
      if (z(2) > tap.current) return false
      const s0 = a + (b - a) * (0.05 + 0.5 * z(3)), w = (z(1) + t * 0.16) % 1, inn = S(w, 0, 0.35); kv(s0 + (0.99 - s0) * S(w, 0.3, 1), v); o.position.set(v.x + (1 - inn) * 0.9 + (z(4) - 0.5) * 0.24, v.y, v.z + (z(5) - 0.5) * 0.24); o.scale.setScalar(Math.min(1, w * 9, (1 - w) * 9)); return
    }
    const s0 = a + (b - a) * (0.08 + 0.84 * z(3)), ut = z(2) > tap.current ? S(s, s0, s0 + 0.05) : 0
    if (ut >= 1) return false
    kv(s, v); const hx = z(6) * 6.283, d = ut * 0.62
    o.position.set(v.x + (z(4) - 0.5) * 0.2 + Math.cos(hx) * d, v.y + (z(5) - 0.5) * 0.2 + Math.sin(hx) * d * 0.7, v.z + (z(7) - 0.5) * 0.2 + d * 0.3)
    o.scale.setScalar(Math.min(1, u * 20, (1 - u) * 20) * (1 - S(ut, 0.6, 1)))
  }} />
}

/* ---------- Frumuveggurinn ---------- */
const FY = [1.5, 0, -1.5]
/** opid: hve mikið kemst í gegnum ferjurnar. ferjur: fjöldi á hverri frumu, 1 til 3. tappi: lyf situr í opinu. litir: efnin sem ferjan flytur. */
export interface Dyr { opid: number; ferjur?: number; tappi?: number; litir: string[] }
export function Veggur({ d, nafn, merki, lykill }: { d: Dyr; nafn: string; merki: string; lykill: number }) {
  const op = useMjukt(d.opid, 1), ta = useMjukt(d.tappi ?? 0, 1.1), fj = useMjukt(d.ferjur ?? 1, 0.9), lit = useMemo(() => d.litir.map((c) => new THREE.Color(c)), [d.litir]), N = 78
  const stig = (i: number) => (i < 3 ? 1 : i < 9 ? S(fj.current, 1 + 0.05 * (i % 3), 2.6 + 0.12 * (i % 3)) : 0), hy = (i: number) => FY[i % 3] + (i < 3 ? 0 : i < 6 ? 0.42 : -0.42)
  return <Rammi y={0.4} snu={[0.1, -0.26, 0]}>
    {FY.map((y) => <group key={y} position={[0.25, y, 0]}><mesh renderOrder={4} raycast={() => null} geometry={FRUMA}><meshPhysicalMaterial color="#a07088" transparent opacity={0.34} depthWrite={false} roughness={0.5} clearcoat={0.4} envMapIntensity={0.35} /></mesh><mesh position={[0.35, 0, -0.35]} scale={[0.36, 0.3, 0.26]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><Mott c="#5a4080" /></mesh></group>)}
    {/* Æðin hægra megin */}
    <mesh position={[2.55, 0, 0]} renderOrder={3} raycast={() => null}><cylinderGeometry args={[0.55, 0.55, 4.9, 44, 1, true]} /><meshPhysicalMaterial color="#b84850" transparent opacity={0.28} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    {/* Ferjurnar í himnunni: tvær hálfar skeljar með opi */}
    {[1, -1].map((h) => <Agnir key={h} n={9} litur="#4a9aa0" ljos={0.12} f={(i, t, o) => { const s = stig(i); if (s < 0.03) return false; const g = 0.075 + 0.075 * Math.min(1, op.current) + 0.012 * Math.sin(t * 5 + i) * Math.min(1, op.current); o.position.set(-0.98, hy(i) + h * g, 0.35); o.rotation.z = Math.PI / 2; o.scale.setScalar(s) }}><capsuleGeometry args={[0.07, 0.42, 8, 16]} /></Agnir>)}
    <Agnir n={9} litur="#d04a3c" ljos={0.15} f={(i, t, o) => { const s = Math.min(stig(i), S(ta.current, 0.08 * (i % 3), 0.5 + 0.08 * (i % 3))); if (s < 0.03) return false; o.position.set(-1.3 - (1 - s) * 0.9, hy(i), 0.38); o.rotation.set(0.2 * Math.sin(t + i), i, 0); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.15, 1]} /></Agnir>
    {/* Jónirnar: niður pípluna, sumar inn um ferju, í gegnum frumuna og út í blóðið */}
    <Agnir n={N} litur="#fff" r={0.085} lita={(i, c) => { c.copy(lit[i % lit.length]) }} f={(i, t, o) => {
      const u = (slembi(i, 1) + t * 0.075) % 1, k = i % 9, y0 = hy(k), x0 = -2.35 + (slembi(i, 2) - 0.5) * 1.3, z0 = 0.2 + (slembi(i, 3) - 0.5) * 0.9, inn = stig(k) > 0.5 && slembi(i, 4) < Math.min(1, op.current) * (1 - ta.current)
      if (!inn) { o.position.set(x0, 2.5 - u * 5, z0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)); return }
      const a = S(u, 0.1, 0.34), b = S(u, 0.36, 0.6), e = S(u, 0.6, 0.76)
      o.position.set(x0 + (-1.25 - x0) * a + 2.35 * b + 1.45 * e, y0 + 0.9 * (1 - S(u, 0, 0.3)) + S(u, 0.72, 1) * 1.1, z0 + (0.35 - z0) * a); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 8))
    }} />
    <Merki position={[-2.4, 2.75, 0]} texti="Pípla" flokkur="daufur" /><Merki position={[2.55, 2.75, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[-0.75, 2.45, 0.4]} texti={nafn} flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.9, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
/** Ávalur kubbur, ein þekjufruma. */
const FRUMA = (() => { const b = 1.15, h = 0.66, r = 0.2, s = new THREE.Shape(); s.moveTo(-b + r, -h); s.lineTo(b - r, -h); s.quadraticCurveTo(b, -h, b, -h + r); s.lineTo(b, h - r); s.quadraticCurveTo(b, h, b - r, h); s.lineTo(-b + r, h); s.quadraticCurveTo(-b, h, -b, h - r); s.lineTo(-b, -h + r); s.quadraticCurveTo(-b, -h, -b + r, -h); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.12, bevelSegments: 5, curveSegments: 12 }); g.translate(0, 0, -0.5); return g })()
