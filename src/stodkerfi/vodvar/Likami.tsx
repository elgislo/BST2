import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { Merki } from '../../svid/Merki'
import type { P3 } from '../sameiginlegt/form'
import { AN, festubein, stodutafla, vodvaefni } from './efni'
import { FEST, HEITI, LENGD, LIDIR, N, NR, faera, lidfylki, net, stada, type Net, type Vodvi } from './likan'

export type Tog = 's' | 'l' | 'k'
/** Það sem senan sýnir. Kaflinn skrifar hingað og líkaminn eltir. virkni og tegund eru [vinstri, hægri]. */
export const VO = {
  stada: stada(), hradi: 7, syna: new Float32Array(N).fill(1), virkni: [new Float32Array(N), new Float32Array(N)], tegund: [new Float32Array(N), new Float32Array(N)], deyfa: new Float32Array(N),
  valinn: -1, fest: null as Vodvi | null, anda: 0, smella: null as ((k: Vodvi | null, hlid: 0 | 1) => void) | null, F: [Array.from({ length: LIDIR }, () => new THREE.Matrix4()), Array.from({ length: LIDIR }, () => new THREE.Matrix4())] as [THREE.Matrix4[], THREE.Matrix4[]], net: null as Net | null,
}
const TEG: Record<Tog, number> = { s: 0, l: 1, k: 2 }
export function hreinsaVirkni() { for (const s of [0, 1]) VO.virkni[s].fill(0) }
export function virkja(k: Vodvi, hlid: 0 | 1, t: Tog, magn = 1) { VO.virkni[hlid][NR[k]] = magn; VO.tegund[hlid][NR[k]] = TEG[t] }
export function sya(f: (k: Vodvi) => number) { HEITI.forEach((k, i) => { VO.syna[i] = f(k) }) }
export function deyfa(f: (k: Vodvi) => number) { HEITI.forEach((k, i) => { VO.deyfa[i] = f(k) }) }

const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), h = new THREE.Vector3()
function hud(geo: THREE.BufferGeometry, F: THREE.Matrix4[], i: number, ut: THREE.Vector3) {
  const p = geo.attributes.position.array, J = geo.attributes.skinIndex.array, W = geo.attributes.skinWeight.array; let x = 0, y = 0, z = 0; const X = p[i * 3], Y = p[i * 3 + 1], Z = p[i * 3 + 2]
  for (let k = 0; k < 4; k++) { const w = W[i * 4 + k]; if (!w) continue; const e = F[J[i * 4 + k]].elements; x += w * (e[0] * X + e[4] * Y + e[8] * Z + e[12]); y += w * (e[1] * X + e[5] * Y + e[9] * Z + e[13]); z += w * (e[2] * X + e[6] * Y + e[10] * Z + e[14]) }
  return ut.set(x, y, z)
}
/** Fyrsti sýnilegi vöðvinn sem geislinn hittir, eða null. */
function hitta(geisli: THREE.Ray): [Vodvi, 0 | 1] | null {
  if (!VO.net) return null; let best = Infinity, r: [Vodvi, 0 | 1] | null = null
  for (const s of [0, 1] as const) {
    const g = VO.net.vodvar[s], n = g.attributes.position.count, P = new Float32Array(n * 3), ID = g.attributes.aId.array, I = g.index!.array
    for (let i = 0; i < n; i++) if (VO.syna[ID[i]] > 0.5) { hud(g, VO.F[s], i, a); a.toArray(P, i * 3) }
    for (let i = 0; i < I.length; i += 3) { const id = ID[I[i]]; if (VO.syna[id] <= 0.5) continue; a.fromArray(P, I[i] * 3); b.fromArray(P, I[i + 1] * 3); c.fromArray(P, I[i + 2] * 3); if (geisli.intersectTriangle(a, b, c, false, h)) { const d = h.distanceTo(geisli.origin); if (d < best) { best = d; r = [HEITI[id], s] } } }
  }
  return r
}
const naest = new Map<Vodvi, number>()
/** Miðja vöðvans eins og hann liggur núna. */
export function vodvastadur(k: Vodvi, hlid: 0 | 1, ut: THREE.Vector3) {
  const g = VO.net?.vodvar[0]; if (!g) return ut.set(0, 0, 0)
  let i = naest.get(k); if (i === undefined) { const m = FEST[k].m, p = g.attributes.position.array, ID = g.attributes.aId.array; let d = Infinity; i = 0; for (let j = 0; j < ID.length; j++) if (ID[j] === NR[k]) { const e = Math.hypot(p[j * 3] - m[0], p[j * 3 + 1] - m[1], (p[j * 3 + 2] - m[2]) - 0.05); if (e < d) { d = e; i = j } } naest.set(k, i) }
  hud(g, VO.F[0], i, ut)
  if (hlid) { const p = g.attributes.position.array; const J = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array; let x = 0, y = 0, z = 0; for (let e = 0; e < 4; e++) { const w = W[i * 4 + e]; if (w) { a.set(-p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(VO.F[1][J[i * 4 + e]]); x += a.x * w; y += a.y * w; z += a.z * w } } ut.set(x, y, z) }
  return ut
}
export function Vodvamerki({ k, hlid = 0, texti, hl = 0, flokkur, onSmell }: { k: Vodvi; hlid?: 0 | 1; texti: string; hl?: number; flokkur?: string; onSmell?: () => void }) {
  const r = useRef<THREE.Group>(null); useFrame(() => { if (r.current) vodvastadur(k, hlid, r.current.position) })
  return <group ref={r}><Merki position={[0, 0, 0]} texti={texti} hlid={hl} flokkur={flokkur ?? (hl ? 'lina' : '')} onSmell={onSmell} /></group>
}
/** Hlutur sem fylgir lið, til dæmis bolli í hendi. */
export function Fylgja({ lidur, hlid = 0, p, children }: { lidur: number; hlid?: 0 | 1; p: P3; children: ReactNode }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => { const g = r.current; if (!g) return; faera(VO.F, hlid, lidur, p, g.position); g.quaternion.setFromRotationMatrix(VO.F[hlid][lidur]) })
  return <group ref={r}>{children}</group>
}
const HL: P3 = [0, 2.6, 0]
export const KV = 0.3
/** Allur líkaminn: bein og vöðvar beggja vegna, hreyfðir með sömu 17 liðum hvorum megin. */
export function Likami({ children, beinlitur }: { children?: ReactNode; beinlitur?: string }) {
  const V = useLikanskra('./models/stod-vodvar.glb').nodes, A = useLikanskra('./models/stod-hond.glb').nodes, L = useLikanskra('./models/stod-leggur.glb').nodes, B = useLikanskra('./models/stod-heim.glb').nodes
  const { gl, camera } = useThree(), rot = useRef<THREE.Group>(null)
  const D = useMemo(() => {
    const G = net(V as Record<string, THREE.Mesh>, A as Record<string, THREE.Mesh>, L as Record<string, THREE.Mesh>, B as Record<string, THREE.Mesh>); VO.net = G
    const beinV = [0, 1].map(() => Array.from({ length: LIDIR }, () => new THREE.Bone())), I = Array.from({ length: LIDIR }, () => new THREE.Matrix4()), sk = beinV.map((x) => new THREE.Skeleton(x, I)), T = [stodutafla(), stodutafla()], mV = [vodvaefni(T[0], NR.thind), vodvaefni(T[1], NR.thind, 1)], mB = festubein(beinlitur)
    const ny = (g: THREE.BufferGeometry, m: THREE.Material, s: number) => { const x = new THREE.SkinnedMesh(g, m); x.bindMode = 'detached'; x.bind(sk[s], new THREE.Matrix4()); x.frustumCulled = false; x.raycast = () => {}; return x }
    const O = [ny(G.vodvar[0], mV[0], 0), ny(G.vodvar[1], mV[1], 1), ny(G.bein[0], mB, 0), ny(G.bein[1], mB, 1), ny(G.midja, mB, 0)]
    return { O, beinV, T, mV, mB, st: Float32Array.from(VO.stada), stad: new THREE.Vector3() }
  }, [V, A, L, B, beinlitur])
  useEffect(() => () => { D.mV.forEach((m) => m.dispose()); D.mB.dispose(); D.T.forEach((t) => t.tex.dispose()) }, [D])
  useEffect(() => {
    const e = gl.domElement, ray = new THREE.Raycaster(), p = new THREE.Vector2(), inv = new THREE.Matrix4(); let x0 = 0, y0 = 0, t0 = 0
    const nidur = (k: PointerEvent) => { x0 = k.clientX; y0 = k.clientY; t0 = performance.now() }
    const upp = (k: PointerEvent) => {
      if (!VO.smella || Math.hypot(k.clientX - x0, k.clientY - y0) > 7 || performance.now() - t0 > 600) return
      const r = e.getBoundingClientRect(); p.set(((k.clientX - r.left) / r.width) * 2 - 1, 1 - ((k.clientY - r.top) / r.height) * 2); ray.setFromCamera(p, camera); inv.copy(rot.current!.matrixWorld).invert(); ray.ray.applyMatrix4(inv)
      const f = hitta(ray.ray); VO.smella(f?.[0] ?? null, f?.[1] ?? 0)
    }
    e.addEventListener('pointerdown', nidur); e.addEventListener('pointerup', upp); return () => { e.removeEventListener('pointerdown', nidur); e.removeEventListener('pointerup', upp) }
  }, [gl, camera])
  useFrame((s, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * VO.hradi), kv = 1 - Math.exp(-dt * 7)
    for (let i = 0; i < LENGD; i++) D.st[i] += (VO.stada[i] - D.st[i]) * k
    lidfylki(D.st, VO.F, D.stad)
    for (const j of [0, 1]) for (let i = 0; i < LIDIR; i++) D.beinV[j][i].matrixWorld.copy(VO.F[j][i])
    AN.value += (VO.anda - AN.value) * k
    for (const j of [0, 1]) {
      const g = D.T[j].gogn; for (let i = 0; i < N; i++) { const o = i * 4; g[o] += (VO.syna[i] - g[o]) * kv; if (Math.abs(VO.syna[i] - g[o]) < 0.01) g[o] = VO.syna[i]; g[o + 1] += (VO.virkni[j][i] - g[o + 1]) * kv; if (VO.virkni[j][i] > 0.01) g[o + 2] = VO.tegund[j][i]; g[o + 3] += (VO.deyfa[i] - g[o + 3]) * kv }
      D.T[j].tex.needsUpdate = true; const u = D.mV[j].userData.u; u.uT.value = s.clock.elapsedTime; u.uVal.value = VO.valinn
    }
    const uF = D.mB.userData.u.uF.value as THREE.Vector4[], f = VO.fest ? FEST[VO.fest] : null
    for (let i = 0; i < 16; i++) { const p = f ? (i < 9 ? f.o[i] : f.i[i - 9]) : null; if (p) uF[i].set(p[0], p[1], p[2], (i < 9 ? 1 : -1) * 0.2); else uF[i].set(0, 99, 0, 0) }
  })
  return <group ref={rot} scale={KV} position={[HL[0], HL[1] * KV, HL[2]]}>{D.O.map((o, i) => <primitive key={i} object={o} />)}{children}</group>
}
