import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi, Slanga } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, L, lerp, Mast, Passa, Thekja, Thraedir, useNet, useTimi, useVef, type P3 } from './grunnur'
import { klst, sid, snemm, TI } from './timi'

export type Leid = 'ige' | 'treg'

/* ---------- Fyrsta snerting: slímhúð og eitill ---------- */
const FR: P3[] = [[-4.6, 3.32, 0.1], [-3.1, 3.36, -0.4], [-1.4, 3.32, 0.15], [1.6, 3.34, -0.2], [4.3, 3.32, 0.1]], EIT: P3 = [2.7, -1.75, -0.4]
const FERD = new THREE.CatmullRomCurve3(([[-3, 0.25, 0.3], [-2.4, -0.7, 0.35], [-1.2, -1.6, 0.4], [0, -1.9, 0.4], [1.15, -1.75, 0.4]] as P3[]).map((q) => new THREE.Vector3(...q)))
const TF: P3 = [2.45, -1.35, 0.35], BF: P3 = [4.2, -2.1, 0.3], MF: P3 = [-4.5, -1.75, 0]
export function FyrstaSnerting({ leid }: { leid: Leid }) {
  const o = useNet('ofnaemi'), s = useNet('sjuk'), v = useNet('vefjakubbar'), T = useTimi(leid), ang = useRef<THREE.Group>(null), t1 = useRef<THREE.MeshPhysicalMaterial>(null), b1 = useRef<THREE.MeshPhysicalMaterial>(null), bg = useRef<THREE.Mesh>(null), treg = leid === 'treg'
  const fr = useVef({ a: '#e8c25a', b: '#a87a24', tid: 5, hryf: 0.02, gljai: 0.3 }), af = useVef({ a: '#7fc4d8', b: '#336f8c', tid: 2.4, hryf: 0.03 }), eit = useMemo(() => glerefni('#a9c8a0', 1.1), []), sog = useMemo(() => glerefni('#a9c8a0', 0.8), [])
  const rs = useMemo(() => new THREE.TubeGeometry(FERD, 60, 0.62, 30, false), []), C = useMemo(() => ({ hv: new THREE.Color('#8fb0c8'), th: new THREE.Color(treg ? L.treg : L.th2), b: new THREE.Color('#a78ac0'), pl: new THREE.Color(L.b) }), [treg])
  useFrame(({ clock }) => {
    const t = T.current, e = clock.elapsedTime, g = ang.current; if (!g) return
    FERD.getPointAt(mjuk(3.4, 7, t), g.position); g.rotation.set(0.1 * Math.sin(e), 0.2 * Math.sin(e * 0.7), 0.25 * Math.sin(e * 0.8)); g.position.y += 0.05 * Math.sin(e * 1.3)
    const k = 0.62 + (treg ? 0 : 0.14 * mjuk(10, 12, t)); t1.current?.color.copy(C.hv).lerp(C.th, mjuk(7.4, 9, t)); b1.current?.color.copy(C.b).lerp(C.pl, treg ? 0 : mjuk(10, 12, t)); bg.current?.scale.set(k * 1.15, k, k)
  })
  return <Passa b={11.2} d={17}><group position={[0.1, 0.2, 0]} scale={0.93}>
    <Thraedir /><Thekja />
    {FR.map((p, i) => <mesh key={i} geometry={o.frjo_birki} material={fr} position={p} scale={0.36 + 0.05 * (i % 2)} rotation={[i, i * 2, 0]} raycast={() => null} />)}
    {/* Vakinn leysist úr frjókorninu og smýgur milli þekjufrumna að angafrumunni */}
    <Agnir n={70} litur={L.vaki} ljos={0.4} r={0.062} f={(i, t, q) => { const u = (slembi(i, 342) + t * 0.09) % 1, p = FR[i % 3], bx = -4.43 + (i % 5) * 0.62, a = mjuk(0, 0.3, u), d = mjuk(0.55, 1, u); q.position.set(lerp(lerp(p[0], bx, a), -3 + (slembi(i, 343) - 0.5) * 1.5, d), u < 0.3 ? lerp(3.1, 2.95, u / 0.3) : u < 0.55 ? lerp(2.95, 1.15, (u - 0.3) / 0.25) : lerp(1.15, 0.25 + (slembi(i, 344) - 0.5) * 1.2, d), 0.35); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <mesh geometry={rs} material={sog} renderOrder={5} raycast={() => null} /><mesh position={EIT} scale={[3.15, 1.75, 1.6]} material={eit} renderOrder={6} raycast={() => null}><sphereGeometry args={[1, 64, 44]} /></mesh>
    <Agnir n={46} litur="#6f8ba4" f={(i, t, q) => { const a = slembi(i, 345) * 6.283, r = Math.sqrt(slembi(i, 346)); q.position.set(EIT[0] + Math.cos(a) * r * 2.7, EIT[1] + Math.sin(a) * r * 1.4 + 0.03 * Math.sin(t + i), -0.9 - slembi(i, 347) * 0.7); q.scale.setScalar(0.2) }}><primitive object={s.tfruma_sma} attach="geometry" /></Agnir>
    <group ref={ang}><mesh geometry={v.atfruma} material={af} scale={0.82} raycast={() => null} />
      <Agnir n={9} litur={L.vaki} ljos={0.5} r={0.07} f={(i, _t, q) => { if (T.current < 1.2 + slembi(i, 341) * 1.5) return false; const a = i * 0.7; q.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.55, 0.42) }} /></group>
    <mesh geometry={s.tfruma} position={TF} scale={0.62} raycast={() => null}><meshPhysicalMaterial ref={t1} roughness={0.5} clearcoat={0.4} /></mesh><mesh ref={bg} geometry={s.tfruma} position={BF} raycast={() => null}><meshPhysicalMaterial ref={b1} roughness={0.5} clearcoat={0.4} /></mesh>
    {/* Boðefnin frá T-frumunni */}
    <Agnir n={56} litur={treg ? L.treg : L.frumubod} ljos={0.7} r={0.05} f={(i, t, q) => { if (T.current < 8.6 + slembi(i, 348) * 1.6) return false; const u = (slembi(i, 349) + t * 0.22) % 1, a = slembi(i, 350) * 6.283; if (treg) q.position.set(TF[0] + Math.cos(a) * (0.7 + u * 1.7), TF[1] + Math.sin(a) * (0.7 + u * 0.9), 0.55); else q.position.set(lerp(TF[0] + 0.5, BF[0] - 0.5, u), lerp(TF[1] - 0.2, BF[1] + 0.25, u) + (slembi(i, 351) - 0.5) * 0.7, 0.7); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    {!treg && <Agnir n={26} litur={L.ige} ljos={0.3} f={(i, t, q) => { if (T.current < 12 + slembi(i, 352) * 4) return false; const u = (slembi(i, 353) + t * 0.05) % 1, m = mjuk(0, 1, u), a = slembi(i, 354) * 6.283; q.position.set(lerp(BF[0] - 0.2, MF[0] + 1.7 * Math.cos(a), m), lerp(BF[1] - 0.6, MF[1] + 1.5 * Math.sin(a), m) - Math.sin(m * 3.14) * 1.1, 0.7); q.rotation.set(t * 0.6 + i, i, t * 0.4); q.scale.setScalar(0.062 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={o.ige_litid} attach="geometry" /></Agnir>}
    <Mast p={MF} k={0.44} ige={() => (treg ? 1 : mjuk(13, 24, T.current))} iges={treg ? L.annad : L.ige} />
    <Merki position={[-1.4, 3.75, 0.2]} hlid={50} texti="Birkifrjókorn" flokkur="lina" /><Merki position={[-3, 1.25, 0.4]} hlid={-60} texti="Angafruma" flokkur="lina" /><Merki position={[4.8, -0.55, 0.2]} texti="Eitill" flokkur="daufur" />
    <Merki position={[TF[0], TF[1] + 0.75, 0.5]} texti={treg ? 'Bælifruma (Treg)' : 'Th2-fruma'} flokkur="fremst" /><Merki position={[BF[0] + 0.1, BF[1] - 0.95, 0.5]} texti={treg ? 'B-fruma, engin IgE' : 'Plasmafruma gerir IgE'} flokkur={treg ? 'daufur' : 'fremst'} />
    <Merki position={[MF[0], MF[1] - 1.5, 0.3]} texti="Mastfruma" flokkur="daufur" />
  </group></Passa>
}

/* ---------- Viðtakinn FcεRI í himnunni. 1 eining er 25 Å. ---------- */
const BR: P3 = [-5.923, 2.66, -0.193]
const fita = () => { const h: THREE.BufferGeometry[] = [new THREE.SphereGeometry(0.19, 12, 9)]; for (const s of [-1, 1]) h.push(new THREE.CylinderGeometry(0.035, 0.03, 0.62, 5).translate(s * 0.075, -0.42, 0)); return mergeGeometries(h) }
/** Tvöfalt fitulag. gat: miðjur próteinanna sem sitja í því. */
function Himna({ x = [-12, 12], z = [-11.4, 2.2], gat }: { x?: [number, number]; z?: [number, number]; gat: () => [number, number][] }) {
  const g = useMemo(fita, []), D = 0.4, nx = Math.floor((x[1] - x[0]) / D), nz = Math.floor((z[1] - z[0]) / D), n = nx * nz * 2
  return <Agnir n={n} litur="#fff" lita={(i, c) => { c.set(slembi(i, 361) < 0.18 ? '#e0a86a' : '#c98f6a') }} f={(i, t, o) => { const k = i >> 1, X = x[0] + (k % nx) * D + (Math.floor(k / nx) % 2) * D * 0.5, Z = z[0] + Math.floor(k / nx) * D; for (const [a, b] of gat()) if (Math.hypot(X - a, Z - b) < 1.02) return false; const u = i & 1; o.position.set(X + 0.03 * Math.sin(t * 1.4 + i), (u ? 0.86 : -0.86) + 0.05 * Math.sin(t * 1.1 + X), Z); if (!u) o.rotation.x = Math.PI; o.rotation.y = i }}><primitive object={g} attach="geometry" /></Agnir>
}
/** ITAM-halar gammakeðjanna. Þeir sjást ekki í mældu byggingunni og eru því teiknaðir lausir. fosfor() 0..1. */
function Halar({ fosfor }: { fosfor: () => number }) {
  const S = useMemo(() => [-1, 1].map(() => new Slanga(26, 9)), []), st = useRef(Array.from({ length: 4 }, () => new THREE.Vector3()))
  useFrame(({ clock }) => { const t = clock.elapsedTime; S.forEach((q, j) => { const s = j ? 1 : -1; for (let i = 0; i < 26; i++) { const u = i / 25; q.p[i * 3] = 0.1 + s * (0.18 + 0.75 * u) + 0.18 * Math.sin(u * 7 + t * 0.9 + j * 2) * u; q.p[i * 3 + 1] = -1.05 - u * 2.5 + 0.1 * Math.sin(u * 9 + j); q.p[i * 3 + 2] = 0.25 * Math.sin(u * 6 + t * 0.7 + j) * u } q.uppfaera(0.1); for (const [k, m] of [[0, 13], [1, 21]]) st.current[j * 2 + k].set(q.p[m * 3], q.p[m * 3 + 1], q.p[m * 3 + 2]) }) })
  return <>{S.map((q, i) => <mesh key={i} geometry={q.geo} frustumCulled={false} raycast={() => null}><meshPhysicalMaterial color="#7fd08a" roughness={0.45} clearcoat={0.4} /></mesh>)}
    <Agnir n={4} litur="#4f9a62" ljos={0.15} r={0.24} f={(i, _t, o) => { o.position.copy(st.current[i]) }} />
    <Agnir n={4} litur="#ffe04a" ljos={1.1} r={0.17} f={(i, _t, o) => { const k = mjuk(i * 0.18, i * 0.18 + 0.4, fosfor()); if (k < 0.02) return false; o.position.copy(st.current[i]); o.position.z += 0.27; o.scale.setScalar(k) }} /></>
}
const enginn = () => 0
function Vidtaki({ iges = L.ige, fosfor = enginn, ige = true }: { iges?: string; fosfor?: () => number; ige?: boolean }) {
  const g = useNet('ofnaemi'), a = useVef({ a: '#e8a35a', b: '#9a5a22', tid: 1.1, hryf: 0.06 }), b = useVef({ a: '#c77fb0', b: '#7a3f6a', tid: 1.1, hryf: 0.06 }), c = useVef({ a: '#7fd08a', b: '#357a48', tid: 1.1, hryf: 0.06 })
  return <><mesh geometry={g.fceri_a} material={a} raycast={() => null} /><mesh geometry={g.fceri_b} material={b} raycast={() => null} /><mesh geometry={g.fceri_g} material={c} raycast={() => null} /><Halar fosfor={fosfor} />{ige && <Ige litur={iges} />}</>
}
export function Ige({ litur = L.ige }: { litur?: string }) {
  const g = useNet('ofnaemi'), [m, n] = useMemo(() => { const c = new THREE.Color(litur), d = (k: number) => new THREE.MeshPhysicalMaterial({ color: c.clone().multiplyScalar(k), roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.4 }); return [d(1), d(0.62)] }, [litur])
  return <><mesh geometry={g.ige_thung} material={m} raycast={() => null} /><mesh geometry={g.ige_lett} material={n} raycast={() => null} /></>
}
const FJAR: P3[] = [[-10.5, -5.4, 0.5], [-3.6, -8, 2], [5.6, -6.6, 1], [11.5, -5, 3], [1.5, -10.5, 4.2]]
function Fjarlaegir({ iges, dx = 0 }: { iges: string; dx?: number }) {
  const g = useNet('ofnaemi'), f = (i: number, _t: number, o: THREE.Object3D) => { o.position.set(FJAR[i][0] + dx, 0, FJAR[i][1]); o.rotation.y = FJAR[i][2] }
  return <><Agnir n={5} litur="#6e5038" ljos={0.02} f={f}><primitive object={g.fceri_litid} attach="geometry" /></Agnir><Agnir n={5} litur={new THREE.Color(iges).multiplyScalar(0.32).getStyle()} ljos={0.02} f={f}><primitive object={g.ige_litid} attach="geometry" /></Agnir></>
}
/** IgE lendir á viðtakanum. */
export function Binding({ leid }: { leid: Leid }) {
  const T = useTimi(leid), r = useRef<THREE.Group>(null), litur = leid === 'treg' ? L.annad : L.ige, gat = useMemo(() => { const u: [number, number][] = [[0, 0], ...FJAR.map(([x, z]) => [x, z] as [number, number])]; return () => u }, [])
  useFrame(({ clock }) => { const e = clock.elapsedTime, u = mjuk(0.6, 4.2, T.current); if (r.current) { r.current.position.set((1 - u) * 1.6, (1 - u) * 6.5 + 0.03 * Math.sin(e), (1 - u) * 1.5); r.current.rotation.set((1 - u) * 0.5, (1 - u) * 1.5, (1 - u) * -0.35) } })
  return <Passa b={12} d={20}><group position={[1.7, -1.35, 0]} scale={0.86}>
    <Himna gat={gat} x={[-13, 13]} /><Fjarlaegir iges={litur} /><Vidtaki ige={false} /><group ref={r}><Ige litur={litur} /></group>
    <Merki position={[-3.4, 3.4, 0.4]} hlid={-40} texti={leid === 'treg' ? 'IgE gegn öðru en birki' : 'IgE gegn birki'} flokkur="lina fremst" /><Merki position={[1.05, 2.2, 1.5]} hlid={90} texti="FcεRI-viðtaki" flokkur="lina" /><Merki position={[-0.6, -2.7, 0.4]} hlid={-90} texti="Halar sem flytja boð inn" flokkur="lina daufur" /><Merki position={[6.4, -1.5, 2.2]} texti="Himna mastfrumu" flokkur="daufur" />
  </group></Passa>
}
/** Vakinn tengir tvö IgE. Seinni samstæðan er sama mælda byggingin, snúið um hálfhring um vakann. */
export function Krossbinding({ leid }: { leid: Leid }) {
  const g = useNet('ofnaemi'), T = useTimi(leid), treg = leid === 'treg', h = useRef<THREE.Group>(null), va = useRef<THREE.Mesh>(null), dx = useRef(0), litur = treg ? L.annad : L.ige, vf = useVef({ a: '#f4bd45', b: '#b87c18', tid: 1.2, hryf: 0.06 })
  const gat = () => [[0, 0], [2 * BR[0] - dx.current, 2 * BR[2]], ...FJAR.map(([x, z]) => [x - 5.9, z])] as [number, number][], bod = () => (treg ? 0 : mjuk(6.2, 8.4, T.current))
  useFrame(({ clock }) => {
    const t = T.current, e = clock.elapsedTime; dx.current = treg ? 1.6 + 0.3 * Math.sin(e * 0.4) : 3.4 * (1 - mjuk(3, 5.8, t)); h.current?.position.set(2 * BR[0] - dx.current, 0, 2 * BR[2])
    if (va.current) { if (treg) va.current.position.set(1.4 * Math.sin(e * 0.35), 4.2 + 1.4 * Math.sin(e * 0.5 + 1), 1.4 + 0.5 * Math.cos(e * 0.4)); else { const u = mjuk(0.4, 3, t); va.current.position.set((1 - u) * -2.2, (1 - u) * 6, (1 - u) * 2) } }
  })
  return <Passa b={16.5} d={25}><group position={[5.1, -1.3, 0]} scale={0.88}>
    <Himna gat={gat} x={[-19, 9]} /><Fjarlaegir iges={litur} dx={-5.9} /><Vidtaki iges={litur} fosfor={bod} /><group ref={h} rotation={[0, Math.PI, 0]}><Vidtaki iges={litur} fosfor={bod} /></group>
    <mesh ref={va} geometry={g.vaki1} material={vf} raycast={() => null} />
    {/* Boðin berast inn í frumuna */}
    <Agnir n={70} litur="#ffe04a" ljos={1} r={0.09} f={(i, t, o) => { if (bod() < 0.9) return false; const u = (slembi(i, 371) + t * 0.2) % 1, x = i % 2 ? 0 : 2 * BR[0]; o.position.set(x + (slembi(i, 372) - 0.5) * (1.4 + 4 * u), -2.4 - u * 3, (slembi(i, 373) - 0.5) * 2); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[BR[0], treg ? 6.9 : 4.1, 0.6]} texti={treg ? 'Birkivakinn passar ekki' : 'Birkivakinn tengir tvö IgE'} flokkur="fremst" />{treg ? <Merki position={[BR[0], -1.75, 2.3]} texti="Himna mastfrumu" flokkur="daufur" /> : <Merki position={[BR[0], -2.6, 0.5]} texti="Boð inn í frumuna" />}
  </group></Passa>
}

/* ---------- Vefurinn á tímaásnum ---------- */
const MV: P3 = [-3, 0, 0], YA = -2.55
export function Vefur({ leid }: { leid: Leid }) {
  const o = useNet('ofnaemi'), bl = useNet('blodfrumur'), sj = useNet('sjuk'), k = leid === 'treg' ? 0 : 1, fr = useVef({ a: '#e8c25a', b: '#a87a24', tid: 5, hryf: 0.02, gljai: 0.3 })
  const h = useRef(0); useFrame(() => { h.current = klst(TI.s) })
  const sn = () => k * snemm(h.current), si = () => k * sid(h.current), bj = () => Math.min(1, 0.8 * sn() + 0.85 * si()), los = () => k * mjuk(0.005, 0.2, h.current) * (1 - 0.55 * mjuk(6, 24, h.current))
  const inni = (i: number, n: number) => (i + 0.5) / n < si() * 1.2
  /** Hvítfruma rúllar eftir æðinni, þrengir sér út og skríður upp í vefinn. */
  const gangur = (i: number, sd: number, t: number, q: THREE.Object3D) => { const u = (slembi(i, sd) + t * 0.035) % 1, x0 = -5 + slembi(i, sd + 1) * 9, w = mjuk(0.42, 1, u); if (u < 0.42) q.position.set(lerp(x0 - 3.4, x0, u / 0.42), YA + 0.46, 0.15); else q.position.set(x0 + (slembi(i, sd + 2) - 0.5) * 2.4 * w, lerp(YA + 0.46, -1.1 + slembi(i, sd + 3) * 1.9, w), 0.15 + 0.5 * slembi(i, sd + 4) * w); q.rotation.set(0, 0, -u * 14 * (1 - w)); q.scale.setScalar(0.34 * Math.min(1, u * 8, (1 - u) * 8)) }
  return <Passa b={11.2} d={17} y={0.8}><group position={[0.35, 0.75, 0]} scale={0.84}>
    <Thraedir y={[-1.8, 1]} /><Thekja lyfta={() => 0.34 * bj()} slim={() => Math.min(1, 0.75 * sn() + 0.9 * si())} />
    {FR.map((p, i) => <mesh key={i} geometry={o.frjo_birki} material={fr} position={[p[0], p[1] + 0.35, p[2]]} scale={0.32} rotation={[i, i * 2, 0]} raycast={() => null} />)}
    <Agnir n={36} litur={L.vaki} ljos={0.4} r={0.055} f={(i, t, q) => { const u = (slembi(i, 381) + t * 0.08) % 1, a = 0.4 + slembi(i, 382) * 2.3; q.position.set(lerp(-4.43 + (i % 5) * 0.62, MV[0] + Math.cos(a) * 1.75, u), lerp(3.1, MV[1] + Math.sin(a) * 1.75, u), 0.35); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Mast p={MV} k={0.52} losun={los} iges={k ? L.ige : L.annad} /><Aed y={YA} vidd={() => 1 + 0.32 * bj()} bil={bj} />
    {/* Histamín, leukótríen og vökvi */}
    <Agnir n={150} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 383) > sn()) return false; const u = (slembi(i, 384) + t * 0.16) % 1, a = slembi(i, 385) * 6.283, m = mjuk(0, 1, u), x1 = -5.5 + slembi(i, 386) * 11, up = i % 4 === 0; q.position.set(lerp(MV[0] + Math.cos(a) * 1.45, x1, m), lerp(MV[1] + Math.sin(a) * 1.45, up ? 1.1 : YA + 1, m), 0.35 + 0.5 * slembi(i, 387)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={90} litur={L.leu} ljos={0.6} f={(i, t, q) => { if (slembi(i, 388) > k * mjuk(0.12, 0.5, h.current) * (1 - 0.6 * mjuk(1, 3, h.current))) return false; const u = (slembi(i, 389) + t * 0.11) % 1, a = slembi(i, 390) * 6.283, m = mjuk(0, 1, u); q.position.set(lerp(MV[0] + Math.cos(a) * 1.45, -4.5 + slembi(i, 391) * 9.6, m), lerp(MV[1] + Math.sin(a) * 1.45, -1.2 + slembi(i, 392) * 2.2, m), 0.4 + 0.4 * slembi(i, 393)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.075]} /></Agnir>
    <Agnir n={170} litur={L.leki} ljos={0.35} r={0.06} f={(i, t, q) => { if (slembi(i, 394) > bj()) return false; const u = (slembi(i, 395) + t * 0.1) % 1, x = (Math.round((slembi(i, 396) - 0.5) * 8) + 0.5) * 1.5; q.position.set(x + (slembi(i, 397) - 0.5) * 2 * u, lerp(YA + 0.8, 0.9 * slembi(i, 398) + 0.1, u), 0.3 + slembi(i, 399) * 0.5); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    {/* Frumurnar sem mæta í síðviðbragðinu: rauðkyrningar og Th2-frumur */}
    <Agnir n={18} litur={L.eos} ljos={0.12} f={(i, t, q) => { if (!inni(i, 18)) return false; gangur(i, 401, t, q) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={18} litur="#6a3fa0" ljos={0.1} f={(i, t, q) => { if (!inni(i, 18)) return false; gangur(i, 401, t, q); q.position.z += 0.24; q.scale.multiplyScalar(0.8) }}><primitive object={bl.eosinofill} attach="geometry" /></Agnir>
    <Agnir n={6} litur={L.th2} ljos={0.1} f={(i, t, q) => { if (!inni(i, 6)) return false; gangur(i, 411, t, q); q.scale.multiplyScalar(0.85) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={70} litur="#ff4f6a" ljos={0.7} r={0.045} f={(i, t, q) => { if (slembi(i, 421) > si()) return false; const u = (slembi(i, 422) + t * 0.13) % 1; q.position.set(-1.6 + slembi(i, 423) * 6.4, lerp(0, 1.5, u), 0.7); q.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Vefmerki leid={leid} />
  </group></Passa>
}
/** Merkin fylgja tímanum. */
function Vefmerki({ leid }: { leid: Leid }) {
  const [m, setM] = useState([false, false])
  useEffect(() => { const id = setInterval(() => { const h = klst(TI.s), k = leid === 'ige', a = k && snemm(h) > 0.3, b = k && sid(h) > 0.25; setM((x) => (x[0] === a && x[1] === b ? x : [a, b])) }, 150); return () => clearInterval(id) }, [leid])
  return <><Merki position={[MV[0], MV[1] - 1.7, 0.4]} texti="Mastfruma" flokkur="daufur" /><Merki position={[5.2, YA + 0.2, 1.3]} texti="Æð" flokkur="daufur" />
    {m[0] && <><Merki position={[0.6, 0.35, 0.9]} hlid={50} texti="Histamín" flokkur="lina fremst" /><Merki position={[3.4, -1.15, 0.9]} hlid={50} texti="Vökvi lekur út" flokkur="lina" /></>}
    {m[1] && <Merki position={[2.6, -0.1, 0.9]} hlid={60} texti="Rauðkyrningar" flokkur="lina fremst" />}</>
}
