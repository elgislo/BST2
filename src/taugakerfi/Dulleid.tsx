/** Leiðin frá miðtaugakerfinu að hjartanu í drif- og sefkerfinu: fyrirhnoðafruma, taugahnoð, eftirhnoðafruma og líffærið sem svarar. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { astand, klukka, tif } from '../hjarta/hringur'
import { Aed, Hluti, ror } from '../lifur/efni'
import { Sneid, stadir } from '../maena/Sneid'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { mjuk, slembi } from '../svid/Leiksvid'

export type Kerfi = 'drif' | 'sef'
export const LITK = { drif: { f: '#ff6a4a', e: '#ffb07a', b: '#ffb52e' }, sef: { f: '#4aa8ff', e: '#9ad6ff', b: '#5fd0ff' }, ach: '#5fd0ff' }
/** Tíminn á leiðinni. 99 er kyrrð. Skrefin eru fjögur: fyrri fruman, hnoðið, seinni fruman og hjartað. */
export const DL = { t: 99 }
export const DLSKREF = [0, 3.4, 7, 10], DLENDIR = 17
export const dlSkref = () => (DL.t >= DLENDIR ? -1 : DL.t < DLSKREF[1] ? 0 : DL.t < DLSKREF[2] ? 1 : DL.t < DLSKREF[3] ? 2 : 3)

const V = (p: P3) => new THREE.Vector3(...p)
export const ferill = (p: P3[]) => new THREE.CatmullRomCurve3(p.map(V), false, 'centripetal')
/** Rör sem mjókkar. */
export function mjokkar(p: P3[], r: (u: number) => number, n = 24, h = 10) {
  const k = ferill(p), g = new THREE.TubeGeometry(k, n, 1, h), a = g.attributes.position, v = g.attributes.normal, u = g.attributes.uv, c = new THREE.Vector3()
  for (let i = 0; i < a.count; i++) { k.getPointAt(Math.min(1, u.getX(i)), c); const s = r(u.getX(i)); a.setXYZ(i, c.x + v.getX(i) * s, c.y + v.getY(i) * s, c.z + v.getZ(i) * s) }
  return g
}
/** Taugafrumubolur með griplum. */
export function taugabolur(m: P3, r: number, n: number, fr = 1, lengd = 2.4) {
  const s = new THREE.IcosahedronGeometry(r, 5), a = s.attributes.position, q = new THREE.Vector3(), M = V(m), g: THREE.BufferGeometry[] = []
  const att = Array.from({ length: n }, (_, i) => { const y = 1 - (2 * i + 1) / n, w = i * 2.4 + fr, k = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(w) * k, y, Math.sin(w) * k) })
  for (let i = 0; i < a.count; i++) { q.fromBufferAttribute(a, i).normalize(); let k = 0.92; for (const d of att) k += 0.42 * Math.max(0, q.dot(d)) ** 14; q.multiplyScalar(r * k).add(M); a.setXYZ(i, q.x, q.y, q.z) }
  s.computeVertexNormals(); g.push(s.index ? s.toNonIndexed() : s)
  att.forEach((d, i) => { const l = r * lengd * (0.75 + 0.5 * slembi(i, fr)), b = new THREE.Vector3(slembi(i, fr + 1) - 0.5, slembi(i, fr + 2) - 0.5, slembi(i, fr + 3) - 0.5).multiplyScalar(r * 1.3), e = M.clone().addScaledVector(d, l).add(b), mi = M.clone().addScaledVector(d, r * 1.4)
    g.push(mjokkar([M.clone().addScaledVector(d, r * 0.7).toArray() as P3, mi.toArray() as P3, e.toArray() as P3], (u) => r * 0.24 * (1 - u) ** 0.8 + r * 0.04).toNonIndexed())
    for (const h of [-1, 1]) g.push(mjokkar([mi.clone().lerp(e, 0.35).toArray() as P3, mi.clone().lerp(e, 0.7).add(new THREE.Vector3(h * r * 0.3, r * 0.2 * h, 0)).toArray() as P3, e.clone().add(new THREE.Vector3(h * r * 0.6, h * r * 0.35, r * 0.3)).toArray() as P3], (u) => r * 0.11 * (1 - u) + r * 0.03, 14, 8).toNonIndexed()) })
  for (const x of g) for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv'].includes(k)) x.deleteAttribute(k)
  return mergeGeometries(g)!
}
const GRIND: Record<Kerfi, { hjarta: P3; hs: number; hnod: P3; hr: P3 }> = { drif: { hjarta: [2.95, -0.35, -0.2], hs: 2.35, hnod: [0, 0.1, 0.7], hr: [0.5, 0.68, 0.46] }, sef: { hjarta: [2.2, -1.5, -0.2], hs: 3, hnod: [0, 0, 0], hr: [0.46, 0.34, 0.34] } }
const MID = new THREE.Vector3(0.214, 3.769, 0.334), CX = -2.75, SK = 1.2, HY = 1.13
const as = ([x, y]: [number, number]): P3 => [CX + SK * x, HY, -SK * y]
/** Punktur á yfirborði hjartans þegar horft er inn að miðju úr stefnunni d. */
function yfirbord(g: THREE.BufferGeometry, d: P3, K: Kerfi, ut = 0.02): P3 {
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), s = V(d).normalize(), r = new THREE.Raycaster(MID.clone().addScaledVector(s, 3), s.clone().negate()), h = r.intersectObject(m)[0], p = (h ? h.point : MID.clone().addScaledVector(s, 0.5)).addScaledVector(s, ut)
  return p.sub(MID).multiplyScalar(GRIND[K].hs).add(V(GRIND[K].hjarta)).toArray() as P3
}
const beygla = (u: number) => 1 + 1.5 * Math.max(0, Math.sin(u * 26)) ** 6

export function useLeid(K: Kerfi) {
  const g = useNet('liffaeri')
  return useMemo(() => {
    const H = GRIND[K], S = stadir(11, 1), Y = (d: P3, ut = 0.02) => yfirbord(g.hjarta, d, K, ut)
    const hnod: P3 = K === 'drif' ? H.hnod : Y([-0.55, 0.9, 0.5], 0.06)
    const soma1: P3 = K === 'drif' ? as(S.hlidarhorn) : [-2.35, 1.35, -0.1], soma2: P3 = [hnod[0] + (K === 'drif' ? 0.06 : 0.03), hnod[1] - 0.02, hnod[2] + (K === 'drif' ? 0 : 0.04)], r2 = K === 'drif' ? 0.17 : 0.13
    const rf = as(S.rotF)
    const f: P3[] = K === 'drif'
      ? [soma1, [soma1[0] - 0.02, HY + 0.02, 0.2], [rf[0] - 0.12, HY, rf[2] - 0.35], [rf[0], HY - 0.05, rf[2] + 0.1], [rf[0] + 0.42, 0.95, rf[2] + 0.35], [-1.25, 0.72, 1.5], [-0.75, 0.46, 1.2], [hnod[0] - 0.34, hnod[1] + 0.26, hnod[2] + 0.1]]
      : [soma1, [-1.95, 1.2, 0.25], [-1.62, 0.7, 0.4], [-1.55, -0.2, 0.35], [-1.35, -0.8, 0.4], [-0.6, -0.75, 0.5], [hnod[0] - 0.7, hnod[1] + 0.42, hnod[2] + 0.2], [hnod[0] - 0.3, hnod[1] + 0.12, hnod[2] + 0.06]]
    const E = V(f.at(-1)!), s2 = V(soma2), att = E.clone().sub(s2).normalize(), upp = new THREE.Vector3(0, 0, 1).cross(att).normalize(), fr = new THREE.Vector3(0, 0, 1)
    const hnappar = [[0.6, 0.4], [-0.6, 0.55], [0.05, 1]].map(([a, b]) => s2.clone().add(att.clone().multiplyScalar(0.7).addScaledVector(upp, a).addScaledVector(fr, b).normalize().multiplyScalar(r2 * 1.55)))
    const endar = hnappar.map((b) => ror([E.toArray() as P3, E.clone().lerp(b, 0.5).addScaledVector(fr, 0.05).toArray() as P3, b.toArray() as P3], 0.028, 16, 8))
    const mark: P3[] = K === 'drif' ? [Y([0.2, 0.2, 1]), Y([0.75, -0.35, 0.8]), Y([-0.35, -0.3, 1]), Y([0.5, 0.45, 0.8])] : [Y([-0.75, 0.55, 0.75]), Y([-0.8, 0.25, 0.8]), Y([-0.45, 0.42, 1])]
    const upph = K === 'drif' ? Y([-0.55, 0.35, 0.95], 0.05) : hnod
    const stofn: P3[] = K === 'drif' ? [[soma2[0] + 0.1, soma2[1], soma2[2]], [0.65, 0.3, 1], [1.2, 0.45, 1.25], [upph[0] - 0.35, upph[1] + 0.12, upph[2] + 0.35], upph] : [soma2, [soma2[0] - 0.02, soma2[1] - 0.12, soma2[2] + 0.18], [(soma2[0] + mark[2][0]) / 2 - 0.05, (soma2[1] + mark[2][1]) / 2, Math.max(soma2[2], mark[2][2]) + 0.1]]
    const S0 = stofn.at(-1)!, greinar = mark.map((m, i) => { const a = V(S0), b = V(m), c = a.clone().lerp(b, 0.5).sub(V(H.hjarta)).multiplyScalar(1.03 + 0.03 * i).add(V(H.hjarta)); return ferill([S0, c.toArray() as P3, m]) })
    // Miðpunktarnir á greinunum eru lagðir aftur á yfirborðið svo þær sökkvi ekki í hjartað.
    const lagt = greinar.map((k) => { const p = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => k.getPointAt(u)); return p.map((q, i) => { if (!i) return q.toArray() as P3; const d = q.clone().sub(V(H.hjarta)); const y = V(yfirbord(g.hjarta, d.toArray() as P3, K, 0.025)); return (i === 1 && K === 'drif' ? q.lerp(y, 0.6) : y).toArray() as P3 }) })
    return { H, hnod, soma1, soma2, r2, f, fk: ferill(f), ek: ferill(stofn), gk: lagt.map(ferill), hnappar, lagt, stofn,
      geo: { s1: taugabolur(soma1, K === 'drif' ? 0.13 : 0.15, 7, 3), s2: taugabolur(soma2, r2, 6, 9, 1.9), ax1: ror(f, 0.045, 160, 12), endar: mergeGeometries(endar)!, ax2: ror(stofn, 0.04, 100, 12), gr: mergeGeometries(lagt.map((p) => mjokkar(p, (u) => 0.022 * beygla(u) * (u > 0.97 ? 0.6 : 1), 90, 8)))!, hjarta: g.hjarta } }
  }, [g, K])
}
type Leid = ReturnType<typeof useLeid>
function Hjartad({ L, K, onVelja, valid }: { L: Leid; K: Kerfi; onVelja?: () => void; valid: boolean }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => { r.current?.scale.setScalar(L.H.hs * (1 - (K === 'drif' && DL.t > DLSKREF[3] && DL.t < DLENDIR ? 0.085 : 0.05) * astand().hvolf)) })
  return <group ref={r} position={L.H.hjarta} scale={L.H.hs}><group position={[-MID.x, -MID.y, -MID.z]}><Hluti geo={L.geo.hjarta} gerd={{ a: '#c8383c', b: '#7c1a22', tid: 7, hryf: 0.02, gljai: 0.6 }} valid={valid} onVelja={onVelja} /></group></group>
}
/** Umhverfi hnoðsins í drifinu: mænan í sneið, rætur, mænutaug og sympathetic trunk. */
function Maenusvid({ v, velja }: { v: string | null; velja: (id: string) => void }) {
  const g = useMemo(() => {
    const S = stadir(11, 1), ra = as(S.rotA), rf = as(S.rotF), l: P3 = [-1.28, 0.7, 1.5], gl = new THREE.SphereGeometry(1, 28, 20); gl.scale(0.28, 0.17, 0.19); gl.translate(-1.25, 0.82, -0.1)
    const keh = (x: number) => ror([[x, 3.9, 0.35], [x, 2.35, 0.55], [x, 0.1, 0.7], [x, -2.1, 0.6], [x, -3.9, 0.35]], 0.11, 90, 14)
    const hn = (y: number, z: number) => { const s = new THREE.SphereGeometry(1, 30, 22); s.scale(0.27, 0.42, 0.25); s.translate(0, y, z); return s }
    const spegla = (p: P3): P3 => [2 * CX - p[0], p[1], p[2]], rA: P3[] = [ra, [ra[0] + 0.32, 1.04, ra[2] - 0.05], [-1.25, 0.82, -0.1], [-1.1, 0.74, 0.7], l], rF: P3[] = [rf, [rf[0] + 0.35, 0.98, rf[2] + 0.3], l]
    return { raetur: mergeGeometries([ror(rA, 0.1, 50, 14), ror(rF, 0.1, 40, 14), ror([l, [-1.2, 0.45, 2.1], [-0.95, 0.05, 2.9]], 0.15, 40, 14), ror(rA.map(spegla), 0.1, 50, 14), ror(rF.map(spegla), 0.1, 40, 14)])!, gl, grein: ror([l, [-0.78, 0.47, 1.25], [-0.28, 0.25, 0.86]], 0.095, 40, 14), kedja: keh(0), hnod: mergeGeometries([hn(2.35, 0.55), hn(-2.1, 0.6)])! }
  }, [])
  const gul = { a: '#ecd08a', b: '#b08a44', tid: 5, hryf: 0.012, gljai: 0.5 }
  return <>
    <group position={[CX, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={SK}><Sneid i={11} d={1.6} valid={(q) => v === 'soma1' && q === 'gratt'} onVelja={() => velja('soma1')} /></group>
    <Hluti geo={g.raetur} gerd={gul} birta={0.42} /><Hluti geo={g.gl} gerd={gul} birta={0.7} /><Hluti geo={g.grein} gerd={{ ...gul, a: '#f6ead0' }} birta={0.4} />
    <Hluti geo={g.kedja} gerd={{ ...gul, a: '#e8b070', b: '#a46a34' }} birta={0.75} valid={v === 'hnod'} onVelja={() => velja('hnod')} /><Hluti geo={g.hnod} gerd={{ ...gul, a: '#e8a868', b: '#a4622e' }} valid={v === 'hnod'} onVelja={() => velja('hnod')} />
  </>
}
/** Umhverfi sefsins: heilastofninn sem flökkutaugin kemur úr. */
function Stofnsvid({ v, velja }: { v: string | null; velja: (id: string) => void }) {
  const g = useNet('heili'), s = 3.3
  return <group position={[-2.55, 2.15, -0.35]} scale={s}><group position={[0, -6.56, 0.1]} rotation={[0, 0, 0]}>
    {(['midheili', 'bru', 'maenukylfa'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={n === 'maenukylfa' ? { a: '#e8c0a4', b: '#b07c64', tid: 8, hryf: 0.004 } : { a: '#cfa08c', b: '#94604e', tid: 8, hryf: 0.004 }} birta={n === 'maenukylfa' ? 0.5 : 0.85} valid={v === 'soma1' && n === 'maenukylfa'} onVelja={() => velja('soma1')} />)}
  </group></group>
}
export function Leidin({ kerfi: K, v, velja }: { kerfi: Kerfi; v: string | null; velja: (id: string) => void }) {
  const L = useLeid(K), C = LITK[K], b = useMemo(() => new THREE.Vector3(), []), hn = useMemo(() => { const s = new THREE.SphereGeometry(1, 40, 30); s.scale(...L.H.hr); s.translate(...L.hnod); return s }, [L])
  useEffect(() => () => { klukka.pulsslog = 75; DL.t = 99 }, [])
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05); tif(dt); if (DL.t < 90) { DL.t += dt; if (DL.t > DLENDIR) DL.t = 99 }
    klukka.pulsslog += ((DL.t > DLSKREF[3] + 1.6 && DL.t < DLENDIR ? (K === 'drif' ? 130 : 48) : 75) - klukka.pulsslog) * Math.min(1, dt * 1.6)
  })
  const kula = (k: () => THREE.CatmullRomCurve3, a: number, e: number) => (i: number, _t: number, o: THREE.Object3D) => { const u = mjuk(0, 1, (DL.t - a) / (e - a)) - i * 0.022; if (DL.t < a || DL.t > e + 0.15 || u < 0 || u > 1) return false; k().getPointAt(u, o.position); o.scale.setScalar(1 - i * 0.13) }
  const vel = (id: string) => () => velja(id)
  return <group>
    {K === 'drif' ? <Maenusvid v={v} velja={velja} /> : <Stofnsvid v={v} velja={velja} />}
    <Hjartad L={L} K={K} onVelja={vel('hjarta')} valid={v === 'hjarta'} />
    <Hluti geo={L.geo.s1} gerd={{ a: C.f, b: '#7a2a2a', tid: 5, hryf: 0.008 }} valid={v === 'fyrri'} onVelja={vel('fyrri')} /><Aed geo={L.geo.ax1} litur={C.f} ljos="#fff0d0" puls={v === 'fyrri' ? 1.2 : 0.22} hradi={0.7} onVelja={vel('fyrri')} /><Hluti geo={L.geo.endar} gerd={{ a: C.f, tid: 5 }} />
    <Agnir n={3} litur={C.f} ljos={0.35} f={(i, _t, o) => { o.position.copy(L.hnappar[i]) }}><sphereGeometry args={[L.r2 * 0.42, 22, 16]} /></Agnir>
    <Hluti geo={hn} gerd={{ a: K === 'drif' ? '#e8a868' : '#b8d8f0', b: '#8a6a4a', tid: 4, hryf: 0.004 }} birta={0.24} valid={v === 'hnod'} rod={5} onVelja={vel('hnod')} />
    <Hluti geo={L.geo.s2} gerd={{ a: C.e, b: '#a4643c', tid: 5, hryf: 0.008 }} valid={v === 'seinni'} onVelja={vel('seinni')} /><Aed geo={L.geo.ax2} litur={C.e} ljos="#ffffff" puls={v === 'seinni' ? 1.2 : 0.22} hradi={0.7} onVelja={vel('seinni')} /><Hluti geo={L.geo.gr} gerd={{ a: C.e, tid: 5 }} valid={v === 'seinni'} />
    <Agnir n={6} litur="#fff6d8" ljos={2.4} r={0.085} f={kula(() => L.fk, 0.5, DLSKREF[1])} />
    <Agnir n={6} litur="#fff6d8" ljos={2.4} r={0.08} f={kula(() => L.ek, DLSKREF[2], K === 'drif' ? 9.3 : 8.6)} />
    {L.gk.map((k, i) => <Agnir key={i} n={4} litur="#fff6d8" ljos={2.4} r={0.05} f={kula(() => k, K === 'drif' ? 9.1 : 8.4, 10.2)} />)}
    <Agnir n={54} litur={LITK.ach} ljos={1.2} r={0.02} f={(i, _t, o) => { const t = DL.t - DLSKREF[1] - 1.7 * slembi(i, 1), u = t / 1.1; if (u < 0 || u > 1.25 || DL.t > DLSKREF[2]) return false; const h = L.hnappar[i % 3]; b.set(slembi(i, 2) - 0.5, slembi(i, 3) - 0.5, slembi(i, 4) - 0.5).multiplyScalar(L.r2 * 0.9); o.position.copy(h).lerp(V(L.soma2), Math.min(1, u) * 0.52).add(b); o.scale.setScalar(Math.min(1, u * 6, (1.25 - u) * 6)) }} />
    <Agnir n={96} litur={C.b} ljos={1.1} r={0.032} f={(i, t, o) => { if (DL.t < DLSKREF[3] || DL.t > DLENDIR) return false; const k = L.gk[i % L.gk.length], u = 0.25 + 0.75 * slembi(i, 1), w = (slembi(i, 2) + t * 0.45) % 1, af = Math.min(1, (DL.t - DLSKREF[3]) * 1.5, (DLENDIR - DL.t) * 1.5); k.getPointAt(u, o.position); b.set(slembi(i, 3) - 0.5, slembi(i, 4) - 0.5, slembi(i, 5) * 0.8).multiplyScalar(0.34 * w); o.position.add(b); o.scale.setScalar(af * Math.min(1, w * 6, (1 - w) * 4)) }} />
  </group>
}
