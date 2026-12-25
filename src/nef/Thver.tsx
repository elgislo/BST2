import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi, type Horn } from '../svid/Leiksvid'
import { BEIN, BRJOSK, HEILI, MJO, Partur, SLIM, TAUG } from './Likon'
import type { Vefjagerd } from '../svid/vefur'

/** Nefið skorið þvert, um miðjar nefskeljar. Manneskjan snýr að okkur svo hægri hliðin hennar er vinstra megin. 1 eining = 10 mm. */
export const THVERHORN: Horn = { fra: [2.2, 1.6, MJO ? 22 : 19.5], a: [0, MJO ? -1 : 0.2, 0] }
const O: P3 = [0, -0.4, -6.8]
const V: Record<string, Vefjagerd> = { bein: { ...BEIN, a: '#dccaa2', b: '#ab9068' }, hold: { a: '#d0907a', b: '#b56c5e', tid: 1.4, hryf: 0.014, gljai: 0.3 }, slim: { ...SLIM, a: '#d9797d', b: '#a04651' }, fita: { a: '#efcf86', b: '#c89a4c', tid: 2.4, hryf: 0.03, blodrur: 0.7, btid: 5, gljai: 0.5 }, augu: { a: '#f1ece6', b: '#cfc0ba', tid: 2, hryf: 0.002, gljai: 1 }, hlaup: { a: '#8fb9c8', b: '#5d8b9e', tid: 0.6, hryf: 0.002, gljai: 1 }, vodvar: { a: '#b84a4c', b: '#7e2a30', tid: 4, hryf: 0.02 }, heili: { ...HEILI, a: '#cb9d97', b: '#9c6e72' }, klumbur: TAUG }

type P2 = [number, number]
const N = 44, NIV: [number, number][] = [[0, 0.8], [-0.05, 1], [-0.5, 1], [-1, 1], [-1.45, 1]]
interface Pkt { u: number; x: number; y: number; nx: number; ny: number }
const punktar = (c: P2[]): Pkt[] => { const k = new THREE.CatmullRomCurve3(c.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); return Array.from({ length: N + 1 }, (_, i) => { const u = i / N, p = k.getPointAt(u), t = k.getTangentAt(u); return { u, x: p.x, y: p.y, nx: -t.y, ny: t.x } }) }
/** Ræma sem er dregin beint aftur. Þykktin og miðlínan mega breytast í hverjum ramma. */
class Raema {
  geo = new THREE.BufferGeometry(); private s: THREE.BufferAttribute
  constructor() {
    const b = 2 * (N + 1), ix: number[] = []; this.s = new THREE.BufferAttribute(new Float32Array((NIV.length + 1) * b * 3), 3); this.geo.setAttribute('position', this.s)
    for (let j = 0; j < NIV.length - 1; j++) for (let i = 0; i < b; i++) { const a = j * b + i, c = j * b + ((i + 1) % b); ix.push(a, a + b, c, c, a + b, c + b) }
    const o = NIV.length * b; for (let i = 0; i < N; i++) { const a = o + i, c = o + b - 1 - i; ix.push(a, c, a + 1, a + 1, c, c - 1) } this.geo.setIndex(ix)
  }
  setja(P: Pkt[], w: (u: number) => number, dx: (y: number) => number = () => 0) {
    const A = this.s.array as Float32Array, b = 2 * (N + 1), r = (n: number, z: number, k: number) => { for (let i = 0; i < b; i++) { const e = i <= N ? 1 : -1, p = P[i <= N ? i : b - 1 - i], q = Math.max(0.004, w(p.u) * k) * e, j = (n * b + i) * 3; A[j] = p.x + dx(p.y) + p.nx * q; A[j + 1] = p.y + p.ny * q; A[j + 2] = z } }
    NIV.forEach(([z, k], n) => r(n, z, k)); r(NIV.length, 0, NIV[0][1]); this.s.needsUpdate = true; this.geo.computeVertexNormals()
  }
}
/** Nefskeljarnar: miðlína frá hliðarveggnum og hálf þykkt, hjöðnuð og þanin. */
const SK: { c: P2[]; w: P2 }[] = [
  { c: [[1.62, -1.02], [1.2, -0.98], [0.88, -1.12], [0.72, -1.48], [0.7, -1.84], [0.88, -2.06]], w: [0.15, 0.5] },
  { c: [[1.1, 0.18], [0.84, 0.13], [0.62, -0.1], [0.52, -0.42], [0.53, -0.76], [0.67, -0.9]], w: [0.1, 0.31] },
  { c: [[0.72, 0.92], [0.57, 0.84], [0.45, 0.67], [0.42, 0.5]], w: [0.065, 0.15] },
]
const PK = SK.map((s) => punktar(s.c)), SEPT = punktar([[0, -2.72], [0, -1.6], [0, -0.4], [0, 1.36]])
const endi = (u: number) => (u > 0.84 ? Math.sqrt(Math.max(0, 1 - ((u - 0.84) / 0.16) ** 2)) : 1) * (0.72 + 0.28 * Math.sin(Math.min(1, u * 1.5) * Math.PI * 0.5))
const lerp = THREE.MathUtils.lerp, thykkt = (k: number, u: number, s: number) => lerp(SK[k].w[0], SK[k].w[1], s) * endi(u)
/** Hve langt miðsnesið víkur til hliðar eftir hæð. */
export const sveigja = (y: number) => 0.52 * Math.exp(-(((y + 0.95) / 0.85) ** 2)) + 0.12 * Math.exp(-(((y + 2.1) / 0.4) ** 2))
/** Separ vaxa niður undan miðju skelinni, þar sem skútarnir opnast. */
const SEPAR: { p: P2; r: number; z: number; t: number }[] = [{ p: [0.98, -0.34], r: 0.27, z: 0, t: 0 }, { p: [0.95, -0.72], r: 0.24, z: 0.1, t: 0.2 }, { p: [0.36, -0.62], r: 0.2, z: 0.05, t: 0.4 }, { p: [0.3, -1.02], r: 0.24, z: 0.16, t: 0.5 }, { p: [0.28, 0.1], r: 0.16, z: 0.02, t: 0.6 }, { p: [0.3, -1.5], r: 0.21, z: 0.2, t: 0.72 }]
const BREIDD: P2[] = [[-2.9, 1], [-2.5, 1.34], [-2, 1.48], [-1.4, 1.48], [-0.8, 1.36], [-0.3, 1.2], [0.1, 0.96], [0.5, 0.68], [0.9, 0.56], [1.3, 0.44]]
const breidd = (y: number) => { for (let i = 1; i < BREIDD.length; i++) if (y <= BREIDD[i][0]) { const t = Math.max(0, (y - BREIDD[i - 1][0]) / (BREIDD[i][0] - BREIDD[i - 1][0])); return lerp(BREIDD[i - 1][1], BREIDD[i][1], t) } return 0.4 }
/** Punktar í opinu og hve langt er í næstu nefskel, hjaðnaða og þanda. */
const LOFT = (() => { const u: { x: number; y: number; m: P2 }[] = []; for (let i = 0; u.length < 420 && i < 9000; i++) { const x = slembi(i, 71) * 1.5, y = -2.52 + slembi(i, 72) * 3.7; if (x > breidd(y) - 0.08 || y > 1.14) continue; const m: P2 = [9, 9]; PK.forEach((P, k) => P.forEach((q) => { const r = Math.hypot(q.x - x, q.y - y); for (const e of [0, 1]) m[e] = Math.min(m[e], r - thykkt(k, q.u, e) - 0.045) })); u.push({ x, y, m }) } return u })()
const AEDAR = PK.flatMap((P, k) => { const n = [26, 12, 5][k]; return Array.from({ length: n }, (_, i) => ({ k, q: P[Math.round((0.22 + (0.66 * i) / (n - 1)) * N)], e: i % 2 ? 1 : -1 })) })
export interface Astand { /** Þrútnar skeljar hægra megin og vinstra megin, 0 til 1. */ th: P2; /** Skekkja miðsnesis, 0 til 1, til vinstri hjá manneskjunni. */ skekkja: number; separ: number; /** Opið hvorum megin, 0 til 1, reiknað. */ op: P2; /** Kvef eða bólga litar slímhúðina. */ rodi: number }
export const nyrAstand = (): Astand => ({ th: [0.35, 0.35], skekkja: 0, separ: 0, op: [0.5, 0.5], rodi: 0 })
const laust = (a: Astand, h: 0 | 1, p: { x: number; y: number; m: P2 }) => { if (lerp(p.m[0], p.m[1], a.th[h]) < 0) return false; const mid = (h ? 1 : -1) * a.skekkja * sveigja(p.y); if (p.x < mid + 0.17 + 0.05 * a.th[h]) return false; return !(a.separ > 0 && SEPAR.some((s) => { const g = Math.min(1, Math.max(0, (a.separ - s.t) * 3)); return g > 0 && Math.hypot((p.x - s.p[0]), (p.y - s.p[1]) * 0.85) < s.r * g + 0.04 })) }
export const opnun = (a: Astand) => { for (const h of [0, 1] as const) { let n = 0; for (const p of LOFT) if (laust(a, h, p)) n++; a.op[h] = n / LOFT.length } }

export function Thver({ A, lykt = false, onStad }: { A: RefObject<Astand>; lykt?: boolean; onStad?: () => void }) {
  const g = useNet('nefthver'), es = useVef({ a: '#e07d80', b: '#a2414d', tid: 3, hryf: 0.02, gljai: 0.9, tvihlida: true }), eb = useVef({ ...BEIN, tvihlida: true }), ek = useVef({ ...BRJOSK, tvihlida: true }), lit = useMemo(() => [new THREE.Color('#e6938f'), new THREE.Color('#d2555b')], [])
  const R = useMemo(() => ({ skel: [0, 1].map(() => SK.map(() => new Raema())), bein: SK.map((_, k) => { const r = new Raema(); r.setja(PK[k], (u) => 0.032 * (u > 0.88 ? 0.2 : 1)); return r }), sept: new Raema(), kjarni: new Raema(), efri: new Raema() }), []), fyrri = useRef('')
  useFrame(() => { const a = A.current!, l = [...a.th, a.skekkja, a.separ].map((x) => x.toFixed(3)).join(); es.color.copy(lit[0]).lerp(lit[1], Math.min(1, (a.th[0] + a.th[1]) * 0.35 + a.rodi * 0.5)); if (l === fyrri.current) return; fyrri.current = l
    for (const h of [0, 1] as const) SK.forEach((_, k) => R.skel[h][k].setja(PK[k], (u) => thykkt(k, u, a.th[h]) * (1 + 0.05 * Math.sin(u * 24 + k * 2))))
    const dx = (y: number) => a.skekkja * sveigja(y); R.sept.setja(SEPT, () => 0.12 + 0.025 * (a.th[0] + a.th[1]), dx); R.kjarni.setja(SEPT.map((p) => ({ ...p, y: -2.72 + (p.y + 2.72) * 0.56 })), () => 0.055, dx); R.efri.setja(SEPT.map((p) => ({ ...p, y: -0.36 + (p.y + 2.72) * 0.42 })), () => 0.045, dx); opnun(a); onStad?.() })
  return <group>
    <group position={O}>{Object.entries(V).map(([k, gerd]) => <Partur key={k} geo={g[k]} gerd={gerd} />)}</group>
    <group position={[0, O[1], 0]}>
      <mesh geometry={R.sept.geo} material={es} position={[0, 0, 0.02]} frustumCulled={false} raycast={() => null} /><mesh geometry={R.kjarni.geo} material={ek} position={[0, 0, 0.05]} frustumCulled={false} raycast={() => null} /><mesh geometry={R.efri.geo} material={eb} position={[0, 0, 0.05]} frustumCulled={false} raycast={() => null} />
      {([0, 1] as const).map((h) => <group key={h} scale={[h ? 1 : -1, 1, 1]}>
        {SK.map((_, k) => <mesh key={k} geometry={R.skel[h][k].geo} material={es} position={[0, 0, 0.02]} frustumCulled={false} raycast={() => null} />)}{R.bein.map((b, k) => <mesh key={k} geometry={b.geo} material={eb} position={[0, 0, 0.05]} frustumCulled={false} raycast={() => null} />)}
        <Agnir n={AEDAR.length} litur="#7d1626" ljos={0.16} f={(i, t, o) => { const a = AEDAR[i], s = A.current!.th[h], b = thykkt(a.k, a.q.u, s), m = 0.36 + 0.3 * slembi(i, 6), r = b * (0.13 + 0.17 * s) * (0.8 + 0.5 * slembi(i, 7)) * (1 + 0.04 * Math.sin(t * 5 + i)); o.position.set(a.q.x + a.q.nx * a.e * b * m, a.q.y + a.q.ny * a.e * b * m, 0.025); o.rotation.z = slembi(i, 8) * 3; o.scale.set(r * 1.35, r * 0.85, 0.03) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
        <Agnir n={SEPAR.length} litur="#d9937c" ljos={0.04} f={(i, t, o) => { const s = SEPAR[i], q = Math.min(1, Math.max(0, (A.current!.separ - s.t) * 3)); if (q < 0.02) return false; o.position.set(s.p[0], s.p[1] + 0.03 * Math.sin(t * 1.3 + i), s.z - 0.1); o.scale.set(s.r * q, s.r * q * 1.2, s.r * q) }}><sphereGeometry args={[1, 40, 30]} /></Agnir>
        <Agnir n={LOFT.length} litur="#a9dcff" ljos={0.9} f={(i, t, o) => { const p = LOFT[i], a = A.current!; if (!laust(a, h, p)) return false; const v = 0.12 + 0.55 * a.op[h], u = (slembi(i, 73) + t * v) % 1; if (lykt && p.y > 0.2 && i % 2) o.scale.setScalar(1.4); o.position.set(p.x, p.y, 1.9 - u * 3.4); o.scale.multiply(new THREE.Vector3(0.018, 0.018, 0.05 + 0.12 * v)).multiplyScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      </group>)}
    </group>
  </group>
}
/** Staður í þversniðinu í mm. */
export const tstadur = (x: number, y: number, z = 2): P3 => [x / 10, y / 10 + O[1], z / 10]
