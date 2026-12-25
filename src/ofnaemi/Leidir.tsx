import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import BERKJUR from '../data/berkjuleid.json'
import LEIDIR from '../data/leidir.json'
import { Leid } from '../hormon/Ferd'
import { Eitt, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { LEID as MELTING } from '../melting/MaltidSena'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { Aed, L, lerp, Mast, Passa, ror, Thraedir, useMjukt, useNet, useVef, type P3 } from './grunnur'

export type Rid = 'innondun' | 'inntaka' | 'hud' | 'blod'
const A = LEIDIR as unknown as Record<'slag' | 'blaa' | 'lungut' | 'lunginn', Record<string, P3[]>>
const HG: P3 = [-0.13, 3.85, 0.33], INN: P3[] = [[0, 6.12, 1.5], [0, 6.25, 0.95], [0, 6.2, 0.4], [0.01, 5.6, 0.12], [0.03, 5.1, 0.05], [0.05, 4.7, 0]]
const UPP: P3[] = [[0, 6.12, 1.5], ...MELTING.munnur.p, ...MELTING.velinda.p.slice(1), ...MELTING.magi.p.slice(1), ...MELTING.skeifa.p.slice(1), ...MELTING.tharmar.p.slice(1)]
const AEDIN: P3[] = [...A.blaa.handv, HG, [0.17, 3.65, 0.54], ...A.lungut.v, ...A.lunginn.v, [0.14, 3.87, 0.09], [0.38, 3.68, 0.32]]
export const SLOD: Record<Rid, P3[][]> = {
  innondun: (Object.values(BERKJUR) as P3[][]).map((p) => [...INN, ...p]), inntaka: [UPP],
  hud: [0, 1, 2].map((k) => [[2.9, 3.3 + k * 0.12, 0.9], [2.35, 2.95 + k * 0.08, 0.35], [2.12, 2.85 + k * 0.06, 0.15]] as P3[]),
  blod: ['heili', 'halsh', 'tharmar', 'handh', 'laerih', 'laeriv'].map((u) => [...AEDIN, ...A.slag[u]]),
}
export const HORNL: Record<Rid | 'allt', Horn> = { allt: { fra: [1.6, 4.2, 17], a: [0.1, 3.4, 0] }, innondun: { fra: [2.2, 5.4, 9], a: [0, 4.9, 0.2] }, inntaka: { fra: [1.8, 3, 9.5], a: [0.1, 2.6, 0.3] }, hud: { fra: [3.8, 3.6, 6], a: [2, 2.9, 0.1] }, blod: { fra: [1.6, 4.2, 14], a: [0.1, 3.4, 0] } }
const LIF: Record<Rid, string[]> = { innondun: ['lungu', 'barki', 'berkjur'], inntaka: ['magi', 'skeifugorn', 'asgorn', 'dausgorn'], hud: [], blod: ['hjarta'] }
const DAUF = ['heili', 'hjarta', 'lungu', 'magi', 'lifur', 'skeifugorn', 'asgorn', 'dausgorn', 'nyru']
const MERKI: Record<Rid, { p: P3; h: number; t: string }> = { innondun: { p: [0, 6.2, 1], h: 90, t: 'Andað inn' }, inntaka: { p: [0.35, 1.2, 0.8], h: 110, t: 'Borðað' }, hud: { p: [2.2, 2.9, 0.3], h: 60, t: 'Um húðina' }, blod: { p: [-1.95, 3.3, 0.1], h: -50, t: 'Beint í blóðið' } }
export function Gler({ g, litur, s, slag, rod = 5 }: { g: THREE.BufferGeometry; litur: string; s: number; slag?: boolean; rod?: number }) {
  const m = useMemo(() => glerefni(litur, 0), [litur]), t = useRef(0)
  useFrame((_, dt) => { t.current += dt; m.uniforms.s.value += (s * (slag ? 0.85 + 0.25 * Math.sin(t.current * 7.8) : 1) - m.uniforms.s.value) * Math.min(1, dt * 5) })
  return <mesh geometry={g} material={m} renderOrder={rod} raycast={() => null} />
}
/** Líkaminn allur með leiðunum fjórum. */
export function Likaminn({ val, onVelja }: { val: Rid | null; onVelja: (r: Rid) => void }) {
  const { g } = useLikan(), o = useNet('ofnaemi'), le = useMemo(() => Object.fromEntries((Object.keys(SLOD) as Rid[]).map((k) => [k, SLOD[k].map((p) => new Leid(p, 240))])) as Record<Rid, Leid[]>, []), hn = useRef<THREE.Mesh>(null), kv = val ? LIF[val] : [], hne = useVef({ a: '#c99a5c', b: '#8a5f2c', tid: 5, hryf: 0.03, gljai: 0.1 })
  useFrame(({ clock }) => { const m = hn.current; if (!m) return; const u = (clock.elapsedTime * 0.11) % 1; le.inntaka[0].a(u * 0.45, m.position); m.rotation.set(0.4, clock.elapsedTime, 0.6); m.scale.setScalar(0.11 * (1 - 0.55 * mjuk(0.55, 1, u)) * (1 - mjuk(0.94, 1, u))) })
  return <group>
    <Gler g={g['likami/hud']} litur="#a98ac8" s={0.55} rod={6} /><Gler g={g['aedar/slagaedar']} litur="#ff4a42" s={val === 'blod' ? 0.6 : 0.2} slag={val === 'blod'} rod={4} /><Gler g={g['aedar/blaaedar']} litur="#4a80ff" s={val === 'blod' ? 0.45 : 0.1} rod={4} />
    {LIFFAERI.filter((l) => DAUF.includes(l.id) || kv.includes(l.id)).map((l) => <Eitt key={l.id} l={l} g={g} birta={kv.includes(l.id) ? 0.45 : val ? 0.07 : 0.2} valid={kv.includes(l.id)} />)}
    {(Object.keys(le) as Rid[]).map((k) => <Agnir key={k} n={k === 'blod' ? 110 : k === 'hud' ? 24 : 70} litur={L.vaki} ljos={0.9} r={0.036} f={(i, t, q) => { if (val && val !== k) return false; const x = le[k][i % le[k].length], u = (slembi(i, 431) + t * (0.8 + 0.3 * slembi(i, 432)) / x.l) % 1, d = 0.05; x.a(u, q.position); q.position.x += (slembi(i, 433) - 0.5) * d * 2; q.position.y += (slembi(i, 434) - 0.5) * d * 2; q.position.z += (slembi(i, 435) - 0.5) * d * 2; q.scale.setScalar(Math.min(1, u * 14, (1 - u) * 10)) }} />)}
    {(!val || val === 'inntaka') && <mesh ref={hn} geometry={o.hneta} material={hne} renderOrder={8} raycast={() => null} />}
    {(Object.keys(MERKI) as Rid[]).filter((k) => !val || val === k).map((k) => <Merki key={k} position={MERKI[k].p} hlid={MERKI[k].h} texti={MERKI[k].t} flokkur="lina fremst" onSmell={() => onVelja(k)} />)}
  </group>
}

/* ---------- Innöndun: berkjungur í þversniði ---------- */
class Hringur {
  geo = new THREE.BufferGeometry(); n = 128; p = new Float32Array((this.n + 1) * 4 * 3)
  constructor() { const x: number[] = [], n = this.n + 1; for (let i = 0; i < this.n; i++) for (let j = 0; j < 3; j++) { const a = j * n + i, b = a + n; x.push(a, b, a + 1, b, b + 1, a + 1) } this.geo.setIndex(x); this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3)) }
  set(inn: (a: number) => number, ut: (a: number) => number, z: number, d: number) { const n = this.n + 1; for (let i = 0; i < n; i++) { const a = (i / this.n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = [ut(a), inn(a) + 0.05, inn(a), inn(a) * 0.98], zz = [z, z, z - 0.06, z - d]; for (let j = 0; j < 4; j++) { const k = (j * n + i) * 3; this.p[k] = c * r[j]; this.p[k + 1] = s * r[j]; this.p[k + 2] = zz[j] } } this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals() }
}
/** Þversnið af berklingi: sléttur vöðvi, slímhúð og slím. op, slim og bólga eru lesin í hverjum ramma. */
export function Berklingur({ p, op, slim, k = 1 }: { p: P3; op: () => number; slim: () => number; k?: number }) {
  const v = useMemo(() => [new Hringur(), new Hringur(), new Hringur()], []), ef = [useVef({ a: '#c8504a', b: '#7f2830', tid: 3, hryf: 0.03, tvihlida: true }), useVef({ a: '#f0a08e', b: '#c86a66', tid: 3.4, hryf: 0.02, gljai: 0.7, tvihlida: true })]
  useEffect(() => () => v.forEach((x) => x.geo.dispose()), [v])
  useFrame(() => {
    const o = op(), f = (1 - o) * 0.3, inn = (a: number) => 1.75 * (0.22 + 0.78 * o) * (1 + (0.05 + f) * Math.cos(a * 9 + 0.4) * 0.6), vi = (a: number) => inn(a) * 0.55 + 1.75 * (0.22 + 0.78 * o) * 0.45 + 0.42, vu = () => 2.45 - 0.22 * (1 - o)
    v[0].set(vi, vu, 0, 1.6); v[1].set(inn, (a) => vi(a) + 0.02, 0.03, 1.6); v[2].set((a) => Math.max(0.03, inn(a) * (1 - 0.42 * slim() * (0.75 + 0.25 * Math.sin(a * 3 + 1)))), (a) => inn(a) + 0.01, 0, 1.4)
  })
  return <group position={p} scale={k}>{v.map((x, i) => <mesh key={i} geometry={x.geo} {...(i < 2 ? { material: ef[i] } : {})} frustumCulled={false} raycast={() => null}>{i === 2 && <meshPhysicalMaterial color="#cfd87a" roughness={0.12} clearcoat={1} side={THREE.DoubleSide} />}</mesh>)}
    <Agnir n={60} litur="#bfe8ff" ljos={0.9} r={0.05} f={(i, t, o) => { if (slembi(i, 441) > op() ** 1.6) return false; const u = (slembi(i, 442) + t * 0.3) % 1, a = slembi(i, 443) * 6.28, r = Math.sqrt(slembi(i, 444)) * 1.2 * (0.2 + 0.7 * op()); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 3 - u * 5); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /></group>
}
export function Innondun({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.55), C: P3 = [2.6, 1.15, 0], MP: P3 = [-2.9, 1, 0], o = useNet('ofnaemi'), rm = useVef({ a: '#e6d2b0', b: '#a88a5c', tid: 3, hryf: 0.04, gljai: 0.7 })
  return <Passa b={11.4} d={17}><group position={[0, -0.1, 0]} scale={0.95}><Thraedir y={[-1.6, 3.4]} b={8} z={-2.6} />
    <Berklingur p={C} op={() => 1 - 0.68 * V.current} slim={() => 0.85 * V.current} /><Aed y={-2.6} vidd={() => 1 + 0.3 * V.current} bil={() => 0.75 * V.current} /><Mast p={MP} k={0.55} losun={() => V.current} />
    <mesh geometry={o.rykmaur} material={rm} position={[-3.6, 3.75, 0.4]} rotation={[0.35, 0.5, 0]} scale={0.4} raycast={() => null} />
    <Agnir n={40} litur={L.vaki} ljos={0.5} r={0.06} f={(i, t, q) => { const u = (slembi(i, 451) + t * 0.12) % 1, a = 0.5 + slembi(i, 452) * 2.1; q.position.set(lerp(-3.4, MP[0] + Math.cos(a) * 1.85, u), lerp(3.4, MP[1] + Math.sin(a) * 1.85, u), 0.4); q.scale.setScalar(V.current * Math.min(1, u * 7, (1 - u) * 7)) }} />
    <Agnir n={140} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 453) > V.current) return false; const u = (slembi(i, 454) + t * 0.15) % 1, a = slembi(i, 455) * 6.283, m = mjuk(0, 1, u), up = i % 2 === 0; q.position.set(lerp(MP[0] + Math.cos(a) * 1.5, up ? 0.35 + slembi(i, 456) * 0.6 : -5 + slembi(i, 456) * 9, m), lerp(MP[1] + Math.sin(a) * 1.5, up ? slembi(i, 457) * 2.4 : -1.6, m), 0.4 + 0.4 * slembi(i, 458)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={60} litur={L.leu} ljos={0.6} f={(i, t, q) => { if (slembi(i, 459) > V.current) return false; const u = (slembi(i, 460) + t * 0.12) % 1, a = slembi(i, 461) * 6.283, m = mjuk(0, 1, u); q.position.set(lerp(MP[0] + Math.cos(a) * 1.5, 0.5, m), lerp(MP[1] + Math.sin(a) * 1.5, -0.2 + slembi(i, 462) * 2.6, m), 0.5); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.08]} /></Agnir>
    <Agnir n={110} litur={L.leki} ljos={0.35} r={0.06} f={(i, t, q) => { if (slembi(i, 463) > V.current) return false; const u = (slembi(i, 464) + t * 0.1) % 1; q.position.set((slembi(i, 465) - 0.5) * 12, lerp(-1.8, -0.5, u), 0.3 + slembi(i, 466) * 0.5); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Merki position={[-3.4, 3.85, 0.5]} hlid={60} texti="Rykmaur" flokkur="lina" /><Merki position={[MP[0], MP[1] - 1.75, 0.3]} texti="Mastfruma" flokkur="daufur" /><Merki position={[C[0], C[1] + 2.7, 0.2]} texti={virkt ? 'Berklingurinn þrengist' : 'Berklingur opinn'} flokkur={virkt ? 'fremst' : ''} />{virkt && <><Merki position={[C[0], C[1], 0.3]} texti="Slím" flokkur="daufur" /><Merki position={[3.8, -1.35, 0.8]} hlid={50} texti="Vökvi lekur út" flokkur="lina" /></>}
  </group></Passa>
}

/* ---------- Inntaka: þarmatotur ---------- */
export const TOTX = [-2.6, -1.3, 0, 1.3, 2.6], TMAST: P3[] = [[-1.95, -1.62, 0.15], [1.95, -1.62, 0.15]]
/** Þarmaveggurinn. bylgja() sýnir samdrátt vöðvans. */
export function Tharmaveggur({ gerd, bylgja }: { gerd: 'heil' | 'seliak'; bylgja?: () => number }) {
  const g = useNet('ofnaemi'), th = useVef({ a: '#e59a8c', b: '#b45f62', tid: 4.5, hryf: 0.018, gljai: 0.7 }), le = useVef({ a: '#c97a80', b: '#8a4250', tid: 3, hryf: 0.03 }), vo = useVef({ a: '#a83f42', b: '#6a1f28', tid: 5, hryf: 0.03 }), r = useRef<THREE.Group>(null), vr = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const k = bylgja?.() ?? 0, s = Math.sin(clock.elapsedTime * 2.4); if (r.current) r.current.scale.set(1 - 0.05 * k * (0.5 + 0.5 * s), 1 + 0.03 * k * s, 1); if (vr.current) vr.current.position.y = 0.05 * k * s })
  return <group ref={r}><mesh geometry={g[`tota_thekja_${gerd}`]} material={th} raycast={() => null} /><mesh geometry={g[`tota_ledur_${gerd}`]} material={le} raycast={() => null} /><mesh ref={vr} geometry={g.tota_vodvi} material={vo} raycast={() => null} /></group>
}
/** Ofnæmi í þarmavegg: vakinn fer í gegn, mastfrumur losa histamín, vökvi streymir út og vöðvinn dregst saman. V fer frá 0 til 1. */
export function Tharmaofnaemi({ V }: { V: RefObject<number> }) {
  const hg = useMemo(() => [ror([[-3.25, -2.12, 0.02], [-1, -2.16, 0.04], [1, -2.12, 0.04], [3.25, -2.16, 0.02]], 0.07, 60, 12), ...TOTX.map((x, i) => ror([[x - 0.08, -2.12, 0.04], [x - 0.09, -1.4, 0.1], [x - 0.1, 0.4, 0.12], [x - 0.06 + 0.1 * Math.sin(3 + i), 1.9, 0.12], [x + 0.08, 2.15 + (i % 2) * 0.2, 0.12], [x + 0.12, 1.7, 0.12], [x + 0.1, 0.3, 0.12], [x + 0.12, -1.4, 0.1], [x + 0.12, -2.12, 0.04]], 0.045, 80, 10))], [])
  return <group><Tharmaveggur gerd="heil" bylgja={() => V.current} />
    {hg.map((x, i) => <mesh key={i} geometry={x} raycast={() => null}><meshPhysicalMaterial color="#c8303c" roughness={0.4} clearcoat={0.6} /></mesh>)}
    {TMAST.map((p, i) => <Mast key={i} p={p} k={0.2} losun={() => V.current} korn={40} />)}
    {/* Vakinn þolir meltinguna, fer gegnum þekjuna og ýmist að mastfrumu eða í blóðið */}
    <Agnir n={110} litur={L.vaki} ljos={0.5} r={0.055} f={(i, t, q) => { const u = (slembi(i, 471) + t * 0.07) % 1, x = TOTX[i % 5], m = TMAST[i % 2], a = mjuk(0.3, 0.6, u), b = mjuk(0.6, 1, u), y = 0.6 + slembi(i, 472) * 1.5; q.position.set(lerp(lerp(x + 0.62 + (slembi(i, 473) - 0.5) * 0.3, x + 0.1, a), i % 3 ? x + 0.1 : m[0] + (slembi(i, 474) - 0.5), b), lerp(lerp(3.5, y, mjuk(0, 0.4, u)), i % 3 ? -1.5 : m[1] + 0.7, b), lerp(0.25, 0.2, a)); q.scale.setScalar(V.current * Math.min(1, u * 8, (1 - u) * 7)) }} />
    <Agnir n={110} litur={L.his} ljos={0.8} r={0.042} f={(i, t, q) => { if (slembi(i, 475) > V.current) return false; const u = (slembi(i, 476) + t * 0.14) % 1, m = TMAST[i % 2], a = slembi(i, 477) * 6.283, z = mjuk(0, 1, u); q.position.set(lerp(m[0] + Math.cos(a) * 0.55, m[0] + (slembi(i, 478) - 0.5) * 4, z), lerp(m[1] + Math.sin(a) * 0.55, i % 3 ? -0.4 + slembi(i, 479) : -2.5, z), 0.3); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Vökvi streymir út í þarminn */}
    <Agnir n={130} litur="#8fd0f0" ljos={0.4} r={0.055} f={(i, t, q) => { if (slembi(i, 480) > V.current) return false; const u = (slembi(i, 481) + t * 0.16) % 1, x = TOTX[i % 5] + 0.65; q.position.set(x + (slembi(i, 482) - 0.5) * 0.4 + 0.8 * (slembi(i, 483) - 0.5) * u, lerp(-0.7, 3.4, u), 0.2); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
  </group>
}
export function Inntaka({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.55)
  return <Passa b={7.6} d={17}><group position={[0.4, -0.2, 0]} scale={1.12}><Tharmaofnaemi V={V} />
    <Merki position={[-2.6, 3, 0.1]} hlid={-50} texti="Þarmatota" flokkur="lina" /><Merki position={[TMAST[1][0] + 0.4, TMAST[1][1], 0.4]} hlid={60} texti="Mastfruma í slímhúðinni" flokkur="lina" />{virkt && <><Merki position={[0.65, 2.9, 0.4]} hlid={70} texti="Vökvi út í þarminn" flokkur="lina fremst" /><Merki position={[-1.2, -2.7, 0.2]} texti="Vöðvinn dregst saman" /></>}
  </group></Passa>
}

/* ---------- Húðin: þroti og roði ---------- */
const LOG = ['hornlag', 'kornalag', 'thyrnalag', 'grunnlag', 'nabbalag'] as const
export const THROTI: P3 = [0.9, 0, -0.7]
const thr = (x: number, z: number, r: number) => { const d = Math.hypot(x - THROTI[0], (z - THROTI[2]) * 1.15) / r; return 1 - mjuk(0.62, 1.05, d) }
/** Húðsneið þar sem þrotinn lyftir yfirhúðinni. k() er stærð þrotans og rodi() roðinn í kring. */
export function Hudsneid({ k, rodi, r = 1.5, hattur = 0.5 }: { k: () => number; rodi: () => number; r?: number; hattur?: number }) {
  const g = useNet('hud'), M = useRef<THREE.Mesh[]>([])
  const e = useMemo(() => ({ hornlag: vefjaefni({ a: '#f0c9ae', b: '#d49f80', tid: 6, hryf: 0.012, gljai: 0.15 }), kornalag: vefjaefni({ a: '#e2a48c', b: '#b06a5c', tid: 7, hryf: 0.012 }), thyrnalag: vefjaefni({ a: '#e59a94', b: '#b8606a', tid: 7, hryf: 0.014 }), grunnlag: vefjaefni({ a: '#b0648c', b: '#6e3560', tid: 8, hryf: 0.014 }), nabbalag: vefjaefni({ a: '#e0a0a0', b: '#a85a64', tid: 3.4, hryf: 0.03 }), netlag: vefjaefni({ a: '#d89498', b: '#9a4c58', tid: 2.6, hryf: 0.04 }), fita: vefjaefni({ a: '#f0cf82', b: '#c89a48', tid: 3, hryf: 0.02 }) }), [])
  const N = useMemo(() => LOG.map((n) => {
    const q = g[n].clone(), h = g[n].clone(), p = h.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), w = n === 'nabbalag' ? mjuk(-1.42, -0.55, y) : 1; p.setY(i, y + hattur * w * thr(p.getX(i), p.getZ(i), r)) }
    h.computeVertexNormals(); q.computeVertexNormals(); q.morphAttributes.position = [p]; q.morphAttributes.normal = [h.attributes.normal as THREE.BufferAttribute]; return q
  }), [g, r, hattur])
  // Fölur toppur þrotans: sama yfirborð með gegnsæi sem fjarar út við jaðarinn.
  const top = useMemo(() => { const q = N[0].clone(), p = q.attributes.position, c = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) { c[i * 4] = 1; c[i * 4 + 1] = 0.8; c[i * 4 + 2] = 0.7; c[i * 4 + 3] = thr(p.getX(i), p.getZ(i), r * 0.92) } q.setAttribute('color', new THREE.BufferAttribute(c, 4)); q.morphAttributes = N[0].morphAttributes; return q }, [N, r]), tm = useRef<THREE.MeshPhysicalMaterial>(null)
  useEffect(() => { for (const n of ['hornlag', 'kornalag', 'thyrnalag', 'grunnlag', 'nabbalag'] as const) { const u = e[n].userData.u; u.vS.value.set(THROTI[0], -0.2, THROTI[2]); u.vSr.value.set(r * 1.9, 1.9, r * 1.7); u.vSl.value.set('#d8323a') } }, [e, r])
  useFrame(() => { const h = k(), q = rodi(); M.current.forEach((m) => { if (m?.morphTargetInfluences) m.morphTargetInfluences[0] = h }); for (const n of LOG) e[n].userData.u.vSk.value = q * (n === 'hornlag' ? 0.95 : 0.55); if (tm.current) tm.current.opacity = 0.42 * mjuk(0.1, 0.8, h) })
  return <group>{LOG.map((n, i) => <mesh key={n} ref={(m) => { if (m) M.current[i] = m }} geometry={N[i]} material={e[n]} morphTargetInfluences={[0]} raycast={() => null} />)}
    <mesh ref={(m) => { if (m) M.current[5] = m }} geometry={top} position={[0, 0.006, 0]} morphTargetInfluences={[0]} renderOrder={2} raycast={() => null}><meshPhysicalMaterial ref={tm} vertexColors transparent opacity={0} depthWrite={false} roughness={0.9} envMapIntensity={0.2} /></mesh>
    <mesh geometry={g.netlag} material={e.netlag} raycast={() => null} /><mesh geometry={g.fita} material={e.fita} raycast={() => null} /></group>
}
/** Sameiginleg umgjörð húðsenunnar: mastfrumur og æð í leðurhúðinni. */
export function Hudin({ virkt }: { virkt: boolean }) {
  const V = useMjukt(virkt ? 1 : 0, 0.5), o = useNet('ofnaemi'), br = useRef<THREE.Mesh>(null), be = useVef({ a: '#7a4a2a', b: '#3a2010', tid: 4, hryf: 0.02, gljai: 0.8 }), md: P3[] = [[-0.35, -2.1, 0.2], [2.05, -2.25, 0.2]]
  const aed = useMemo(() => ror([[-3.5, -3.05, 0.12], [-1.8, -2.95, 0.16], [0, -3.1, 0.16], [1.8, -2.95, 0.16], [3.5, -3.05, 0.12]], 0.2, 80, 20), []), am = useRef<THREE.Mesh>(null)
  useFrame(() => { const u = mjuk(0, 0.25, V.current); br.current?.position.set(THROTI[0] - (1 - u) * 0.6, 0.85 + (1 - u) * 2.2, THROTI[2] + 0.35); br.current?.scale.setScalar(0.42); if (am.current) am.current.scale.set(1, 1, 1) })
  return <Passa b={7.4} d={16}><group position={[0.5, 1.4, 0]} rotation={[0.24, -0.12, 0]} scale={1.12}><Hudsneid k={() => mjuk(0.2, 1, V.current)} rodi={() => mjuk(0.1, 0.8, V.current)} />
    <mesh ref={br} geometry={o.broddur} material={be} rotation={[0, 0, -0.12]} raycast={() => null} />
    {md.map((p, i) => <Mast key={i} p={p} k={0.19} losun={() => V.current} korn={40} />)}<mesh ref={am} geometry={aed} raycast={() => null}><meshPhysicalMaterial color="#c8303c" roughness={0.35} clearcoat={0.7} /></mesh>
    <Agnir n={60} litur={L.vaki} ljos={0.6} r={0.045} f={(i, t, q) => { const u = (slembi(i, 491) + t * 0.12) % 1, m = md[i % 2]; if (V.current < 0.12) return false; q.position.set(lerp(THROTI[0], m[0] + (slembi(i, 492) - 0.5) * 0.9, mjuk(0.15, 1, u)), lerp(-0.1, m[1] + 0.6, u), lerp(THROTI[2] + 0.4, 0.3, mjuk(0, 0.4, u))); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    <Agnir n={110} litur={L.his} ljos={0.8} r={0.04} f={(i, t, q) => { if (slembi(i, 493) > V.current) return false; const u = (slembi(i, 494) + t * 0.15) % 1, m = md[i % 2], a = slembi(i, 495) * 6.283, z = mjuk(0, 1, u); q.position.set(lerp(m[0] + Math.cos(a) * 0.5, m[0] + (slembi(i, 496) - 0.5) * 3.4, z), lerp(m[1] + Math.sin(a) * 0.5, i % 2 ? -2.8 : -1.2, z), 0.35); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={120} litur={L.leki} ljos={0.4} r={0.045} f={(i, t, q) => { if (slembi(i, 497) > V.current) return false; const u = (slembi(i, 498) + t * 0.1) % 1; q.position.set(THROTI[0] + (slembi(i, 499) - 0.5) * 3, lerp(-2.85, -0.75, u), 0.25); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Merki position={[THROTI[0] - 0.1, 1.05, THROTI[2] + 0.35]} hlid={80} texti="Broddur með eitri" flokkur="lina" />{virkt && <><Merki position={[THROTI[0] + 1.1, 0.35, THROTI[2]]} hlid={60} texti="Fölur þroti" flokkur="lina fremst" /><Merki position={[-1.1, 0.05, -0.8]} hlid={-50} texti="Roði í kring" flokkur="lina" /></>}
    <Merki position={[md[0][0] - 0.45, md[0][1], 0.3]} hlid={-60} texti="Mastfruma" flokkur="lina daufur" /><Merki position={[-2.6, -2.95, 0.3]} hlid={-40} texti="Æð" flokkur="lina daufur" />
  </group></Passa>
}

/* ---------- Blóðrás: viðbragð um allan líkamann ---------- */
const HEITT: { p: P3; r: number; t: string; h: number }[] = [{ p: [0, 5.55, 0.2], r: 0.42, t: 'Barkakýlið bólgnar', h: 90 }, { p: [-0.72, 4.05, 0.2], r: 0.62, t: 'Berkjur þrengjast', h: -70 }, { p: [0.72, 4.05, 0.2], r: 0.62, t: '', h: 0 }, { p: [0.2, 1.2, 0.5], r: 0.72, t: 'Magaverkir og uppköst', h: 100 }, { p: [-1.95, 3.3, 0.1], r: 0.4, t: 'Ofsakláði í húð', h: -50 }, { p: [0.95, 5.2, 0], r: 0.001, t: '', h: 0 }]
export function Blodleid({ virkt }: { virkt: boolean }) {
  const { g } = useLikan(), V = useMjukt(virkt ? 1 : 0, 0.5), le = useMemo(() => SLOD.blod.map((p) => new Leid(p, 260)), []), M = useMemo(() => HEITT.map(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { s: { value: 0 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float s;varying vec3 n,v;void main(){float f=pow(max(0.,dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.3,.12)*f*s,1.);}' })), [])
  useFrame(({ clock }) => M.forEach((m, i) => { m.uniforms.s.value = 0.75 * mjuk(0.15 + i * 0.1, 0.5 + i * 0.1, V.current) * (0.85 + 0.2 * Math.sin(clock.elapsedTime * 3 + i)) }))
  return <group><Gler g={g['likami/hud']} litur={virkt ? '#e08a9a' : '#a98ac8'} s={0.5} rod={6} /><Gler g={g['aedar/slagaedar']} litur="#ff4a42" s={0.65} slag rod={4} /><Gler g={g['aedar/blaaedar']} litur="#4a80ff" s={0.45} rod={4} />
    {LIFFAERI.filter((l) => ['hjarta', 'lungu', 'magi', 'skeifugorn', 'asgorn', 'dausgorn'].includes(l.id)).map((l) => <Eitt key={l.id} l={l} g={g} birta={l.id === 'hjarta' ? 0.6 : 0.2} valid={l.id === 'hjarta'} />)}
    {HEITT.map((h, i) => <mesh key={i} position={h.p} material={M[i]} renderOrder={8} raycast={() => null}><sphereGeometry args={[h.r, 32, 24]} /></mesh>)}
    <Agnir n={160} litur={L.vaki} ljos={0.9} r={0.036} f={(i, t, q) => { if (slembi(i, 501) > V.current * 1.3) return false; const x = le[i % le.length], u = (slembi(i, 502) + t * 0.9 / x.l) % 1; x.a(u, q.position); q.position.x += (slembi(i, 503) - 0.5) * 0.1; q.position.z += (slembi(i, 504) - 0.5) * 0.1; q.scale.setScalar(Math.min(1, u * 14, (1 - u) * 10)) }} />
    {virkt ? HEITT.filter((h) => h.t).map((h) => <Merki key={h.t} position={h.p} hlid={h.h} texti={h.t} flokkur="lina fremst" />) : <Merki position={[2.3, 1.6, 0.2]} hlid={-40} texti="Vakinn fer í æð" flokkur="lina" />}
    {virkt && <Merki position={[0.4, 2.35, 0.2]} hlid={90} texti="Æðar víkka og leka" flokkur="lina" />}
  </group>
}
