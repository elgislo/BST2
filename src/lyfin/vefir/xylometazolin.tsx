import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P2, lerp } from './sameiginlegt/grunnur'

/* ---------- Nefholið, skorið þvert ---------- */
const NEFH: P2[] = [[0.24, 2.55], [0.5, 2.72], [0.78, 2.5], [0.95, 1.95], [1.45, 1.55], [2.05, 1.2], [2.3, 0.5], [2.62, -0.3], [2.72, -1.2], [2.45, -1.95], [1.7, -2.28], [0.7, -2.3], [0.26, -2.05], [0.2, 0.2]]
interface Skeljalina { c: P2[]; w: [number, number] }
/** Miðlína hverrar nefskeljar og þykkt slímhúðar, bólgin og hjöðnuð. */
const NSK: Skeljalina[] = [{ c: [[1.35, 1.95], [1.02, 1.72], [0.72, 1.62], [0.62, 1.32]], w: [0.24, 0.13] }, { c: [[2.35, 0.95], [1.72, 0.86], [1.1, 0.78], [0.8, 0.42], [0.86, 0]], w: [0.44, 0.17] }, { c: [[2.9, -0.62], [2.2, -0.62], [1.5, -0.78], [1, -1.08], [0.98, -1.48], [1.4, -1.62]], w: [0.6, 0.23] }]
const NSN = 54, NSZ = 16
const nskThykkt = (s: number, w: number) => w * (s > 0.86 ? Math.sqrt(Math.max(0, 1 - ((s - 0.86) / 0.14) ** 2)) : 1) * (0.78 + 0.22 * Math.sin(Math.min(1, s * 1.4) * Math.PI * 0.5))
function nskPunktar(l: Skeljalina) { const k = new THREE.CatmullRomCurve3(l.c.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal'); return Array.from({ length: NSN + 1 }, (_, i) => { const u = i / NSN, p = k.getPointAt(u), t = k.getTangentAt(u); return { u, x: p.x, y: p.y, nx: -t.y, ny: t.x } }) }
const NSP = NSK.map(nskPunktar)
function nskGeo(k: number, fast?: number) {
  const P = NSP[k], bua = (w: number) => { const v: number[] = [], h = (i: number, e: number, z: number) => { const q = P[i], d = (fast ?? nskThykkt(q.u, w)) * (fast ? 1 : 1 + 0.07 * Math.sin(z * 4 + i * 0.35 + k)); v.push(q.x + q.nx * d * e, q.y + q.ny * d * e, z) }
    for (let j = 0; j <= NSZ; j++) { const z = -(j / NSZ) * 4; for (let i = 0; i <= NSN; i++) h(i, 1, z); for (let i = NSN; i >= 0; i--) h(i, -1, z) }
    for (let i = 0; i <= NSN; i++) { h(i, 1, 0); h(i, -1, 0) } return v }
  const ix: number[] = [], b = 2 * (NSN + 1); for (let j = 0; j < NSZ; j++) for (let i = 0; i < b - 1; i++) { const a = j * b + i; ix.push(a, a + b, a + 1, a + 1, a + b, a + b + 1) } const o = (NSZ + 1) * b; for (let i = 0; i < NSN; i++) { const a = o + i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) }
  const g = [NSK[k].w[0], NSK[k].w[1]].map((w) => { const x = new THREE.BufferGeometry(); x.setAttribute('position', new THREE.Float32BufferAttribute(bua(w), 3)); x.setIndex(ix); x.computeVertexNormals(); return x })
  g[0].morphAttributes.position = [g[1].attributes.position]; g[0].morphAttributes.normal = [g[1].attributes.normal]; return g[0]
}
const NLINA = (() => new THREE.CatmullRomCurve3(NEFH.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getPoints(110).map((p) => new THREE.Vector2(p.x, p.y)))()
/** Loftagnir: hver er á föstum stað í þversniðinu og sést aðeins ef slímhúðin nær ekki þangað. */
const NLOFT = (() => { const u: { x: number; y: number; m: [number, number] }[] = []; for (let i = 0; u.length < 420 && i < 6000; i++) {
  const x = 0.2 + slembi(i, 71) * 2.6, y = -2.35 + slembi(i, 72) * 5.1; let inni = false, d = 9; for (let a = 0, b = NLINA.length - 1; a < NLINA.length; b = a++) { const p = NLINA[a], q = NLINA[b]; if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) inni = !inni; d = Math.min(d, Math.hypot(p.x - x, p.y - y)) }
  if (!inni || d < 0.07) continue; const m = [9, 9] as [number, number]; NSP.forEach((P, k) => P.forEach((q) => { const r = Math.hypot(q.x - x, q.y - y); for (const e of [0, 1]) m[e] = Math.min(m[e], r - nskThykkt(q.u, NSK[k].w[e]) - 0.05) })); u.push({ x, y, m }) } return u })()
const NAEDAR = NSK.flatMap((l, k) => { const n = [4, 8, 13][k]; return Array.from({ length: n }, (_, i) => ({ k, q: NSP[k][Math.round((0.24 + (0.62 * i) / (n - 1)) * NSN)], e: i % 2 ? 1 : -1 })) })
/** Slímhúðin á nefskeljunum. þykkt 0 er bólgin og 1 hjöðnuð. */
function Nefhol({ opid, lyf, langt }: { opid: number; lyf: boolean; langt?: boolean }) {
  const L = useMjukt(opid, 0.8), D = useMjukt(lyf ? 1 : 0, 1.2), es = useVef({ a: '#e27a74', b: '#96343c', tid: 3.4, hryf: 0.035, gljai: 0.8, tvihlida: true }), ev = useVef({ a: '#c98c7c', b: '#7c4640', tid: 2, hryf: 0.03, gljai: 0.2 }), eb = useVef({ a: '#efe2c4', b: '#b79a6c', tid: 3, hryf: 0.015, tvihlida: true }), lit = useMemo(() => [new THREE.Color('#d9534f'), new THREE.Color('#eda096')], [])
  const g = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-3.3, -3.1); s.bezierCurveTo(-4.4, -2.2, -4.5, 0.6, -3.5, 2); s.bezierCurveTo(-2.6, 3.2, -1.2, 3.5, 0, 3.5); s.bezierCurveTo(1.2, 3.5, 2.6, 3.2, 3.5, 2); s.bezierCurveTo(4.5, 0.6, 4.4, -2.2, 3.3, -3.1); s.bezierCurveTo(1.6, -3.4, -1.6, -3.4, -3.3, -3.1); for (const e of [1, -1]) { s.holes.push(new THREE.Path(NLINA.map((p) => new THREE.Vector2(p.x * e, p.y)))); const k = new THREE.Path(); k.absellipse(e * 3.45, 0.35, 0.42, 0.78, 0, Math.PI * 2, false, 0); s.holes.push(k) } const h = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false, curveSegments: 40, steps: 12 }); h.translate(0, 0, -4.02); return { h, sk: [0, 1, 2].map((k) => nskGeo(k)), be: [0, 1, 2].map((k) => nskGeo(k, 0.035)), mid: new RoundedBoxGeometry(0.1, 4.4, 4, 4, 0.04) } }, [])
  const ms = useRef<(THREE.Mesh | null)[]>([])
  useFrame(() => { for (const m of ms.current) if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = L.current; es.color.copy(lit[0]).lerp(lit[1], L.current) })
  const w = (k: number, u: number) => lerp(nskThykkt(u, NSK[k].w[0]), nskThykkt(u, NSK[k].w[1]), L.current)
  return <group position={[0.75, 0.15, 0]} scale={0.98}>
    <mesh geometry={g.h} material={ev} raycast={() => null} /><mesh geometry={g.mid} material={eb} position={[0, 0.2, -1.985]} raycast={() => null} />
    {[1, -1].map((e, h) => <group key={e} scale={[e, 1, 1]}>
      {g.sk.map((x, k) => <mesh key={k} ref={(m) => { ms.current[h * 3 + k] = m }} args={[x, es]} raycast={() => null} />)}{g.be.map((x, k) => <mesh key={k} args={[x, eb]} position={[0, 0, 0.012]} raycast={() => null} />)}
      <Agnir n={NAEDAR.length} litur="#8d1524" ljos={0.18} f={(i, t, o) => { const a = NAEDAR[i], b = w(a.k, a.q.u), r = 0.3 * b * (1 + 0.04 * Math.sin(t * 4 + i)); o.position.set(a.q.x + a.q.nx * a.e * b * 0.53, a.q.y + a.q.ny * a.e * b * 0.53, 0.012); o.scale.set(r, r, 0.04) }}><sphereGeometry args={[1, 26, 18]} /></Agnir>
      <Agnir n={NAEDAR.length} litur="#ffb0a0" ljos={0.12} f={(i, _t, o) => { const a = NAEDAR[i], b = w(a.k, a.q.u), r = 0.36 * b; o.position.set(a.q.x + a.q.nx * a.e * b * 0.53, a.q.y + a.q.ny * a.e * b * 0.53, 0.02); o.scale.set(r, r, 0.06) }}><torusGeometry args={[1, 0.16, 12, 36]} /></Agnir>
      <Agnir n={NLOFT.length} litur="#a9dcff" ljos={0.9} f={(i, t, o) => { const a = NLOFT[i]; if (lerp(a.m[0], a.m[1], L.current) < 0) return false; const u = (slembi(i, 73) + t * (0.16 + 0.12 * L.current)) % 1; o.position.set(a.x, a.y, 1.7 - u * 5); o.scale.set(0.022, 0.022, 0.11).multiplyScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={54} litur="#ffe15a" ljos={0.85} f={(i, t, o) => { const k = [0, 1, 1, 2, 2, 2][i % 6], q = NSP[k][Math.round((0.3 + 0.66 * slembi(i, 74)) * NSN)], s = i % 2 ? 1 : -1, b = w(k, q.u) + 0.05, d = D.current; if (d < 0.03) return false; const z = 0.06 - slembi(i, 75) * 0.9; o.position.set(q.x + q.nx * s * b, q.y + q.ny * s * b, lerp(2.4, z, mjuk(0, 1, d))); o.rotation.set(0.3, 0, i + 0.1 * Math.sin(t + i)); o.scale.setScalar(Math.min(1, d * 2)) }}><capsuleGeometry args={[0.032, 0.06, 6, 12]} /></Agnir>
    </group>)}
    <Merki position={[1.75, -0.62, 0.25]} hlid={40} texti={langt && lyf ? 'Slímhúðin bólgnar aftur' : opid > 0.5 ? 'Æðarnar þrengjast' : 'Æðarnar eru fullar af blóði'} flokkur="lina fremst" /><Merki position={[-1.35, 0.8, 0.2]} hlid={-120} texti="Nefskel" flokkur="lina" /><Merki position={[0, 2.35, 0.2]} texti="Miðnes" flokkur="daufur" /><Merki position={[-3.45, 0.35, 0.1]} texti="Kinnhola" flokkur="daufur" />
    <Merki position={[-0.55, -1.95, 0.4]} hlid={-150} texti={opid > 0.5 ? 'Loftið kemst í gegn' : 'Lítið loft kemst í gegn'} flokkur="lina" />
  </group>
}
export const Nefskeljar = ({ lyf }: { lyf: boolean }) => <Nefhol opid={lyf ? 1 : 0} lyf={lyf} />
export const Endurkast = ({ lyf }: { lyf: boolean }) => <Nefhol opid={lyf ? 0.2 : 0.95} lyf langt={lyf} />
