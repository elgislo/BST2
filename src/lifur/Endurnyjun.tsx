import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { blodkorn } from '../hormon/Ahrif'
import { useMjukt, useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, ror, Sledi, Takkar, undirslod, useLifur, type Rammi } from './efni'
import { BUKUR, DREIF, flaekja, V } from './Liffaerid'
import { Ritid } from './Sameind'

type Syn = 'skera' | 'seint' | 'afleid'
const lerp = THREE.MathUtils.lerp, ATTA = [1, 2, 3, 4, 5, 6, 7, 8], ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
const kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')

/* ---------- Skerðu af lifrinni ---------- */
const SK = { t: 0, m0: 1, m: 1, hgf: 0, tgf: 0, gangur: false, bolga: false, p: { m: [], h: [], g: [] } as Record<'m' | 'h' | 'g', [number, number][]> }
const nullaSk = () => Object.assign(SK, { t: 0, m0: 1, m: 1, hgf: 0, tgf: 0, gangur: false, p: { m: [], h: [], g: [] } })
/** Fólk fær mest af massanum aftur á 4 til 6 vikum. Bólga hægir á og undir 20% dugar það sem er eftir ekki. */
function tifSk(dt: number) {
  if (!SK.gangur || SK.t >= 10) return
  SK.t += dt; const daudi = SK.m0 < 0.2, hr = daudi ? 0 : (SK.bolga ? 0.09 : 0.46) * (SK.m0 < 0.3 ? 0.7 : 1), tak = SK.bolga ? SK.m0 + (1 - SK.m0) * 0.55 : 1
  SK.m += (tak - SK.m) * hr * dt; SK.hgf = daudi ? 0.5 * mjuk(0, 0.4, SK.t) : mjuk(0, 0.35, SK.t) * Math.min(1, (1 - SK.m) * 2.2) * (SK.bolga ? 0.45 : 1); SK.tgf = daudi ? 0 : SK.bolga ? 0.75 : mjuk(0.82, 0.97, SK.m)
  SK.p.m.push([SK.t, SK.m]); SK.p.h.push([SK.t, SK.hgf]); SK.p.g.push([SK.t, SK.tgf])
}
const rummal = (g: THREE.BufferGeometry) => { const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); let s = 0; for (let i = 0; i < n; i += 3) { const q = (k: number) => (ix ? ix.getX(i + k) : i + k); a.fromBufferAttribute(p, q(0)); b.fromBufferAttribute(p, q(1)); c.fromBufferAttribute(p, q(2)); s += a.dot(b.cross(c)) / 6 } return Math.abs(s) }
const GLIT = ['', '#e6cf45', '#4f9bf0', '#3fcdbf', '#dd6fc6', '#f2914a', '#74c95e', '#9a76ec', '#ea5a5a']
const MIDJA: P3[] = [[0, 0, 0], [0.1, 0.65, 0.4], [1.6, 1.1, 1], [1.2, 0.3, 1.5], [0, 0.4, 1.5], [-1.3, -0.5, 1.4], [-1.5, -0.8, 0.1], [-1.3, 0.75, -0.3], [-1.2, 1.1, 0.9]]
let HLUT: number[] | null = null
/** Hlutur hvers geira af rúmmáli lifrarinnar, reiknaður beint úr líkaninu. */
function useHlut() { const g = useLifur(); return useMemo(() => { if (!HLUT) { const v = [0, ...ATTA.map((k) => rummal(g[`g${k}`]))], s = v.reduce((a, b) => a + b); HLUT = v.map((x) => x / s) } return HLUT }, [g]) }
function Skurdur({ valdir, skorid, onVelja, setHlut }: { valdir: number[]; skorid: boolean; onVelja: (k: number) => void; setHlut: (h: number[]) => void }) {
  const g = useLifur(), h = useHlut(), r = useRef<THREE.Group>(null), eftir = ATTA.filter((k) => !valdir.includes(k)), s = useRef(1), pt = useMemo(() => ATTA.map((k) => { const p = g[`g${k}`].attributes.position; return Array.from({ length: 26 }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, Math.floor(slembi(i, k) * p.count))) }), [g])
  useEffect(() => { setHlut(h) }, [h])
  const mid = useMemo(() => { const c = new THREE.Vector3(); let w = 0; eftir.forEach((k) => { c.addScaledVector(new THREE.Vector3(...MIDJA[k]), h[k]); w += h[k] }); return w ? c.divideScalar(w) : c }, [valdir.join(), h])
  // Það sem eftir er stækkar um miðju sína og færist um leið þangað sem heila lifrin sat.
  useFrame((_, dt) => { const m = skorid ? Math.cbrt(SK.m / Math.max(0.05, SK.m0)) : 1; s.current += (m - s.current) * Math.min(1, dt * 5); const u = SK.m0 < 1 ? Math.max(0, (SK.m - SK.m0) / (1 - SK.m0)) : 0, q = r.current; if (q) { q.scale.setScalar(s.current); q.position.set(mid.x * (1 - s.current) - mid.x * 0.8 * (skorid ? u : 0), mid.y * (1 - s.current), mid.z * (1 - s.current)) } })
  const burt = (k: number): P3 => [DREIF[k][0] * 3.6 + (DREIF[k][0] < 0 ? -1.5 : 1.5), DREIF[k][1] * 2 - 2.5, 1.5]
  return <group>
    <group ref={r}>{ATTA.map((k) => { const v = valdir.includes(k); return <Hluti key={k} geo={g[`g${k}`]} gerd={LIFRARGERD} litur={v && !skorid ? GLIT[k] : LITIR.lifur} dokk={v && !skorid ? undefined : LITIR.lifur2} birta={v && skorid ? 0 : 1} stad={v ? (skorid ? burt(k) : [DREIF[k][0] * 0.42, DREIF[k][1] * 0.42, DREIF[k][2] * 0.42]) : [0, 0, 0]} valid={v && !skorid} onVelja={skorid ? undefined : () => onVelja(k)} /> })}
      {/* Frumur að skipta sér: ljósblettir sem verða að tveimur */}
      <Agnir n={208} litur="#fff0a0" ljos={0.9} f={(i, t, o) => { const k = Math.floor(i / 26); if (!SK.gangur || SK.hgf < 0.04 || valdir.includes(k + 1) || slembi(i, 9) > SK.hgf * 1.3) return false; const u = (slembi(i, 8) + t * 0.55) % 1; o.position.copy(pt[k][i % 26]); o.position.multiplyScalar(1.012); o.position.x += (i % 2 ? 1 : -1) * 0.07 * u; o.scale.setScalar(Math.sin(u * 3.14)) }}><sphereGeometry args={[0.05, 12, 9]} /></Agnir>
      {!skorid && ATTA.map((k) => <Merki key={k} position={[MIDJA[k][0] * 1.35 + (valdir.includes(k) ? DREIF[k][0] * 0.42 : 0), MIDJA[k][1] * 1.3 + (valdir.includes(k) ? DREIF[k][1] * 0.42 : 0), MIDJA[k][2] + 0.9]} texti={ROM[k]} flokkur={valdir.includes(k) ? 'fremst' : ''} onSmell={() => onVelja(k)} />)}
    </group>
    <Aed geo={g.holaed} litur={LITIR.blaaed} birta={0.8} /><Aed geo={g.p0} litur={LITIR.port} birta={skorid ? 1 : 0.6} />{!(skorid && valdir.includes(5) && valdir.includes(4)) && <Hluti geo={g.gallbladra} gerd={GALLGERD} birta={skorid && valdir.includes(5) ? 0 : 1} />}
    {/* HGF kemur með blóðinu, TGF-β bindur enda á vöxtinn */}
    <Agnir n={70} litur="#fff" lita={(i, c) => { c.set(i % 2 ? '#7fe0b0' : '#9ab8ff') }} ljos={0.7} f={(i, t, o) => { const g0 = i % 2, k = g0 ? SK.hgf : SK.tgf; if (!SK.gangur || slembi(i, 1) > k) return false; const u = (slembi(i, 2) + t * 0.22) % 1, w = slembi(i, 3) * 6.283, a = 4.4 * (1 - u) + 0.4; o.position.set(Math.cos(w) * a, -0.2 + Math.sin(w) * a * 0.75, 1 + 2 * slembi(i, 4)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.13, 0]} /></Agnir>
  </group>
}

/* ---------- Hvenær er of seint? ---------- */
const SE = { t: 0, f: 0, b: 0, mest: 0, alag: false, saga: { f: [], b: [], s: [] } as Record<'f' | 'b' | 's', [number, number][]> }
const nullaSe = () => Object.assign(SE, { t: 0, f: 0, b: 0, mest: 0, alag: false, saga: { f: [], b: [], s: [] } })
const starf = () => 1 - 0.12 * SE.f - 0.82 * SE.b ** 1.7
/** Fitan hverfur alveg þegar álagið hættir. Örin minnka aðeins og því minna sem þau voru orðin meiri. */
function tifSe(dt: number) {
  if (SE.t >= 60) return
  SE.t += dt
  if (SE.alag) { SE.f += (1 - SE.f) * 0.14 * dt; SE.b = Math.min(1, SE.b + Math.max(0, SE.f - 0.45) * 0.085 * dt * (1 - 0.35 * SE.b)); SE.mest = Math.max(SE.mest, SE.b) }
  else { SE.f -= SE.f * 0.22 * dt; const golf = SE.mest * (0.12 + 0.72 * mjuk(0.15, 0.75, SE.mest)); SE.b += (golf - SE.b) * 0.09 * dt }
  SE.saga.f.push([SE.t, SE.f * (1 - 0.7 * SE.b)]); SE.saga.b.push([SE.t, SE.b]); SE.saga.s.push([SE.t, starf()])
}
const stigid = () => (SE.b > 0.62 ? 3 : SE.b > 0.16 ? 2 : SE.f > 0.3 ? 1 : 0)
const FORM = new WeakMap<THREE.BufferGeometry, ReturnType<typeof formin>>()
/** Þrjú form af sömu lifur: heil, feit og hnútótt. Hnútarnir raðast eins og frumur í Voronoi-neti og örin liggja í lautunum á milli. */
function formin(frum: THREE.BufferGeometry) {
  const g = mergeVertices(new THREE.BufferGeometry().setAttribute('position', frum.attributes.position).setIndex(frum.index), 0.001); g.computeVertexNormals()
  const p = g.attributes.position, nn = g.attributes.normal, n = p.count, P = [0, 1, 2].map(() => new Float32Array(n * 3)), C = [0, 1, 2].map(() => new Float32Array(n * 3)), c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Vector3(), [h1, h2, f1c, f2c, k1, k2, or] = ['#7a3028', '#5e211c', '#d9b05e', '#b98440', '#6a3416', '#8a4a20', '#a5805f'].map((x) => new THREE.Color(x))
  const fr = Array.from({ length: 620 }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, Math.floor(slembi(i, 1) * n)))
  for (let k = 0; k < n; k++) {
    v.fromBufferAttribute(p, k); nm.fromBufferAttribute(nn, k); let a = 99, b = 99, h = 0; for (let i = 0; i < fr.length; i++) { const d = fr[i].distanceToSquared(v); if (d < a) { b = a; a = d; h = i } else if (d < b) b = d }
    const bol = mjuk(0, 0.17, Math.sqrt(b) - Math.sqrt(a)), kr = 0.5 + 0.5 * Math.sin(v.x * 5 + Math.sin(v.y * 4)) * Math.sin(v.z * 5 + v.y * 3)
    const set = (s: number, q: number, m: number) => { P[s].set([v.x * m + nm.x * q, v.y * m + nm.y * q, v.z * m + nm.z * q], k * 3); C[s].set([c.r, c.g, c.b], k * 3) }
    c.copy(h1).lerp(h2, kr); set(0, 0, 1); c.copy(f1c).lerp(f2c, 0.8 * kr); set(1, 0.14, 1.07); c.copy(k1).lerp(k2, slembi(h, 5)).lerp(or, 0.7 * (1 - bol) ** 1.6); set(2, 0.15 * bol - 0.07, 0.84)
  }
  return { P, C, u: g.index! }
}
/** Lifur sem breytir um form. w skilar hlutföllum fitu og örvefs, 0 til 1. */
function Formlifur({ w }: { w: () => [number, number] }) {
  const g0 = useLifur(), F = useMemo(() => { let f = FORM.get(g0.heil); if (!f) { f = formin(g0.heil); FORM.set(g0.heil, f) } return f }, [g0]), sid = useRef(''), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  const g = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(F.P[0].slice(), 3)); g.setAttribute('color', new THREE.BufferAttribute(F.C[0].slice(), 3)); g.setIndex(F.u); g.computeVertexNormals(); return g }, [F])
  useFrame(() => {
    const [f, b] = w(), s = `${f.toFixed(2)}${b.toFixed(2)}`; if (s === sid.current) return
    sid.current = s; const B = mjuk(0.05, 0.85, b), A = f * (1 - B), H0 = 1 - A - B, p = g.attributes.position.array as Float32Array, l = g.attributes.color.array as Float32Array
    for (let i = 0; i < p.length; i++) { p[i] = H0 * F.P[0][i] + A * F.P[1][i] + B * F.P[2][i]; l[i] = H0 * F.C[0][i] + A * F.C[1][i] + B * F.C[2][i] }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; g.computeVertexNormals(); if (efni.current) efni.current.roughness = 0.4 + 0.25 * B
  })
  return <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial ref={efni} vertexColors roughness={0.42} clearcoat={0.5} clearcoatRoughness={0.35} envMapIntensity={0.4} /></mesh>
}
function Seint() { const g = useLifur(); return <group><Formlifur w={() => [SE.f, SE.b]} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /><Aed geo={g.holaed} litur={LITIR.blaaed} birta={0.9} /><Aed geo={g.p0} litur={LITIR.port} hradi={0.9} /><Aed geo={g.s0} litur={LITIR.slag} /></group> }

/** Sami ferill við frumurnar: fitudropar í lifrarfrumum, Ito-fruman vaknar og leggur kollagen í bil Disse. */
function Frumurnar() {
  const H2 = useNet('lifrarfrumur'), fr = useVef({ a: '#b8604c', b: '#7e3a2e', tid: 1.6, hryf: 0.03 }), litir = useMemo(() => [new THREE.Color('#b8604c'), new THREE.Color('#e0b070'), new THREE.Color('#8a5a44')], []), thel = useVef({ a: '#e2867c', b: '#a04a44', tid: 2, hryf: 0.02, tvihlida: true })
  const F = useMemo(() => { const f: { p: P3; r: number }[] = []; for (let i = 0; i < 6; i++) for (const e of [1, -1]) f.push({ p: [-6.25 + i * 2.5, e * 2.75, 0], r: slembi(i, e + 3) }); return f }, [])
  const thr = useMemo(() => Array.from({ length: 44 }, (_, i) => { const e = i % 2 ? 1 : -1, x0 = -6.5 + 13 * slembi(i, 1), y = e * (1.28 + 0.24 * slembi(i, 2)), l = 1.6 + 2.6 * slembi(i, 3); return ror([[x0 - l / 2, y + 0.14 * (slembi(i, 4) - 0.5), -1 + 2.2 * slembi(i, 5)], [x0 - l / 6, y + 0.12 * Math.sin(i), -0.8 + 2 * slembi(i, 6)], [x0 + l / 6, y - 0.12 * Math.sin(i * 2), -0.8 + 2 * slembi(i, 7)], [x0 + l / 2, y + 0.1 * (slembi(i, 8) - 0.5), -1 + 2.2 * slembi(i, 9)]], 0.045, 30, 7) }), []), kol = useRef<THREE.Group>(null), ito = useRef<THREE.Group>(null), bit = useMemo(blodkorn, [])
  const im = useVef({ a: '#e0a050', b: '#a06a2a', tid: 2.4, hryf: 0.02 }), vegg = useMemo(() => new THREE.CylinderGeometry(1.02, 1.02, 16, 48, 1, true, Math.PI * 0.72, Math.PI * 1.56).rotateZ(Math.PI / 2), [])
  useFrame(({ clock }) => { const f = SE.f * (1 - 0.7 * SE.b), b = SE.b; fr.color.copy(litir[0]).lerp(litir[1], f * 0.7).lerp(litir[2], b * 0.7); kol.current?.children.forEach((m, i) => { const k = mjuk(i / 44, i / 44 + 0.12, b * 1.1); m.visible = k > 0.02; m.scale.setScalar(Math.max(0.01, k)) }); ito.current?.children.forEach((m, i) => { const v = mjuk(0.04, 0.35, b); m.scale.set(1.3 + 0.9 * v, 0.95 - 0.35 * v, 1); m.rotation.z = 0.05 * Math.sin(clock.elapsedTime + i) }) })
  return <group>
    {F.map((q, i) => <mesh key={i} geometry={H2.hepat} material={fr} position={q.p} scale={[1.2, 1.12, 1.15]} rotation={[0, 0, q.p[1] > 0 ? 0 : Math.PI]} raycast={() => null} />)}
    <Agnir n={132} litur="#d9a53a" ljos={0.02} f={(i, t, o) => { const q = F[i % 12], j = Math.floor(i / 12), s = Math.min(1, Math.max(0, SE.f * (1 - 0.7 * SE.b) * 12 - j)); if (s < 0.02) return false; o.position.set(q.p[0] + 1.5 * (slembi(i, 1) - 0.5), q.p[1] + 1.4 * (slembi(i, 2) - 0.5) + 0.02 * Math.sin(t + i), 0.95 + 0.25 * slembi(i, 3)); o.scale.setScalar(s * (j < 2 ? 1.5 : 0.6 + 0.5 * slembi(i, 4))) }}><sphereGeometry args={[0.3, 24, 18]} /></Agnir>
    <mesh geometry={vegg} material={thel} rotation={[Math.PI * 0.5, 0, 0]} raycast={() => null} />
    <group ref={ito}>{[[-3.4, 1.32, 0.7], [2.6, -1.32, 0.8], [5.4, 1.32, 0.6]].map((p, i) => <mesh key={i} geometry={H2.ito} material={im} position={p as P3} raycast={() => null} />)}</group>
    <group ref={kol}>{thr.map((g, i) => <mesh key={i} geometry={g} raycast={() => null}><meshPhysicalMaterial color="#c4bcd8" roughness={0.45} clearcoat={0.3} /></mesh>)}</group>
    <Agnir n={34} litur="#c8262c" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1) + t * (0.09 - 0.05 * SE.b)) % 1; o.position.set(-8 + 16 * u, 0.9 * (slembi(i, 2) - 0.5), 0.5 * (slembi(i, 3) - 0.5)); o.rotation.set(t + i, i * 2, t * 0.6); o.scale.setScalar(1.05) }}><primitive object={bit} attach="geometry" /></Agnir>
    <Merki position={[-1.25, 3.2, 1.4]} texti="Lifrarfruma" flokkur="daufur" /><Merki position={[2.6, -1.32, 1.4]} hlid={-60} texti="Ito-fruma" flokkur="lina fremst" /><Merki position={[0.4, 1.4, 1.2]} hlid={50} texti="Bil Disse" flokkur="lina daufur" />
  </group>
}

/* ---------- Afleiðingar ---------- */
type Afl = 'port' | 'bjugur' | 'storka' | 'heili' | 'gula' | 'sykur' | 'hormon'
const AFL: Record<Afl, { n: string; t: string; x: string; b: string; h: string; horn: Horn }> = {
  port: { n: 'Portæðin', t: 'Stífla í portæðinni', x: 'Örvefurinn þrengir að æðunum og blóðið kemst illa í gegn. Miltað stækkar og vökvi safnast í kviðinn. Blóðið leitar hjáleiðar um æðar við vélindað. Slíkir æðagúlar sjást hjá um 65% fólks með langt gengna skorpulifur og geta sprungið.', b: 'Gu 838; Ro 609', h: 'Portæðarblóðið rennur greiðlega í gegn. Þrýstingurinn er aðeins um 9 mmHg.', horn: { fra: [0.8, 0.4, 19], a: [0.3, -0.6, 0] } },
  bjugur: { n: 'Bjúgur', t: 'Of lítið albúmín', x: 'Lifrin býr til nær allt albúmín í blóðinu og það heldur vökvanum í æðunum. Þegar það vantar sígur vökvi út í vefina, helst í fótleggina.', b: 'Gu 840; Ro 604', h: 'Nóg er af albúmíni og það heldur vökvanum inni í æðunum.', horn: { fra: [1, -20, 30], a: [0.2, -21.5, 0] } },
  storka: { n: 'Storknun', t: 'Blóðið storknar illa', x: 'Lifrin býr til flesta storkuþætti og þarf K-vítamín í suma þeirra. Dragðu sleðann og sjáðu hvenær netið heldur ekki lengur.', b: 'Gu 840; Ro 604', h: '', horn: { fra: [0.8, 2, 15], a: [0.2, 0.3, 0] } },
  heili: { n: 'Heilinn', t: 'Ammóníak nær til heilans', x: 'Bakteríur í þörmunum búa til ammóníak. Heil lifur breytir því í þvagefni. Nú fer það framhjá henni eða óbreytt í gegn og truflar heilann. Ringlun og blaktandi hendur eru dæmigerð merki og alvarlegasta stigið er dá.', b: 'Gu 839; Ro 607', h: 'Lifrin grípur ammóníakið og breytir því í þvagefni, sem fer út um nýrun.', horn: { fra: [1, 4.2, 31], a: [0.3, 3.6, 0] } },
  gula: { n: 'Gula', t: 'Bilirúbín safnast upp', x: 'Lifrarfrumurnar ná ekki að tengja bilirúbín og koma því út í gallið. Það sest í húðina og hvítuna í augunum.', b: 'Ro 605, 606', h: 'Bilirúbínið fer jafnóðum út með gallinu.', horn: { fra: [1, 4.8, 25], a: [0.3, 4, 0] } },
  sykur: { n: 'Blóðsykur', t: 'Enginn varasjóður', x: 'Milli máltíða losar lifrin sykur í blóðið. Þegar fáar heilar frumur eru eftir getur blóðsykurinn fallið.', b: 'Gu 839; Ro 604', h: 'Lifrin geymir sykur eftir máltíð og losar hann þegar blóðsykurinn lækkar.', horn: { fra: [1, 5, 27], a: [0.3, 4.5, 0] } },
  hormon: { n: 'Hormón', t: 'Estrógen hleðst upp', x: 'Lifrin brýtur niður hormón. Þegar það bregst safnast estrógen upp. Lófarnir roðna, litlar stjörnulaga æðar birtast á húðinni og brjóst geta stækkað á karlmönnum.', b: 'Gu 840; Ro 604', h: 'Lifrin brýtur niður hormón sem hafa lokið hlutverki sínu.', horn: { fra: [0.8, 3.6, 21], a: [0.2, 2.6, 0] } },
}
const TH: P3 = V([0.1, 1, 0.55]), LIF: P3 = [0, 0.1, 0.6]
/** Leiðir efna: frá þörmum eða lifur til hjarta og þaðan áfram. */
const LEIDIR = { inn: kurva([TH, [0.6, -1.7, 0.4], [0.2, -1, 0.4], LIF]), upp: kurva([LIF, [0.1, 1.6, 0], V([0.05, 3.6, 0.2]), V([0.1, 4.9, 0.05]), V([0.05, 6.1, -0.1]), V([0.1, 6.9, 0.1])]), hja: kurva([TH, [1.6, -1.6, 0], [2.2, 0.6, -0.2], V([0.3, 3.3, 0]), V([0.1, 4.9, 0.05]), V([0.05, 6.1, -0.1]), V([-0.1, 6.9, 0.1])]), nyru: kurva([LIF, [0.2, 1.4, -0.4], [0.3, -0.6, -0.9], V([-0.6, 1.8, -0.05]), V([-0.2, 0.2, 0.1]), V([0, -0.7, 0.3])]), v: kurva([LIF, V([0.1, 3.6, 0.2]), V([1.4, 4.3, 0]), V([2.2, 2.6, 0]), V([2.7, 0.6, 0.2])]), h: kurva([LIF, V([0.1, 3.6, 0.2]), V([-1.4, 4.3, 0]), V([-2.2, 2.6, 0]), V([-2.7, 0.6, 0.2])]) }
function Bukurinn({ afl, veik }: { afl: Afl; veik: boolean }) {
  const L = useNet('likami'), O = useNet('liffaeri'), A = useNet('atlas'), g = useLifur(), hud = useMemo(() => glerefni('#caa7b8', 0.4), []), m2 = useMemo(() => glerefni('#ffb59e', 0.4), []), heil = useVef({ a: '#e0a8a0', b: '#a86a6a', tid: 4, hryf: 0.02 }), w = useMjukt(veik ? 1 : 0, 0.9), litir = useMemo(() => ['#caa7b8', '#ffc21a', '#e0a8a0', '#8a5aa0'].map((x) => new THREE.Color(x)), []), milta = useRef<THREE.Group>(null), poll = useRef<THREE.Mesh>(null), vel = useRef<THREE.Group>(null)
  const M = useMemo(() => {
    const kvid = new THREE.LatheGeometry(Array.from({ length: 26 }, (_, i) => { const u = i / 25, a = -Math.PI / 2 + u * 1.9; return new THREE.Vector2(u === 0 ? 0 : Math.cos(a) * 2.75, Math.sin(a) * 2.6) }).concat([new THREE.Vector2(0, Math.sin(-Math.PI / 2 + 1.9) * 2.6)]), 60).scale(1, 1, 0.62)
    // Stjörnulaga æðar sem leggjast á húðina.
    const sk = new THREE.Mesh(L.hud), R = new THREE.Raycaster(), a = (x: number, y: number): P3 | null => { R.set(new THREE.Vector3(x, y, 4), new THREE.Vector3(0, 0, -1)); const h = R.intersectObject(sk)[0]; return h ? [h.point.x, h.point.y, h.point.z + 0.012] : null }
    const stj = [[-0.55, 4], [0.35, 3.75], [0.7, 4.15], [-0.2, 3.5]].map(([x, y], s) => ({ m: V(a(x, y) ?? [x, y, 0.8]), g: Array.from({ length: 9 }, (_, k) => { const t = k * 0.698 + s, pt: P3[] = []; for (let i = 0; i <= 5; i++) { const u = i / 5, l = 0.17 * u * (0.7 + 0.5 * slembi(k, s)), q = a(x + Math.cos(t + 0.5 * u * Math.sin(k * 3)) * l, y + Math.sin(t + 0.5 * u * Math.sin(k * 3)) * l); if (q) pt.push(V(q)) } return pt.length > 2 ? ror(pt, 0.016, 20, 5) : null }).filter((q): q is THREE.TubeGeometry => !!q) }))
    return { kvid, vel: flaekja(A.velinda, 2.72, 4.2, 0.075, 0.2), stj }
  }, [L, A])
  const lof = useMemo(() => { const p = L.hud.attributes.position; let v = 99, vy = 0, vz = 0; for (let i = 0; i < p.count; i++) if (p.getX(i) < v) { v = p.getX(i); vy = p.getY(i); vz = p.getZ(i) } return [V([v + 0.28, vy, vz]), V([-v - 0.28, vy, vz])] }, [L])
  useFrame(({ clock }) => {
    const k = w.current, t = clock.elapsedTime; (hud.uniforms.c.value as THREE.Color).copy(litir[0]).lerp(litir[1], afl === 'gula' ? k : 0); hud.uniforms.s.value = 0.4 + (afl === 'gula' ? 0.35 * k : 0); heil.color.copy(litir[2]).lerp(litir[3], afl === 'heili' ? k : afl === 'sykur' ? 0.6 * k : 0)
    milta.current?.scale.setScalar(1 + (afl === 'port' ? 0.45 * k : 0)); if (vel.current) { vel.current.visible = afl === 'port' && k > 0.03; vel.current.children.forEach((c) => { ((c as THREE.Mesh).material as THREE.MeshPhysicalMaterial).opacity = k }) } if (poll.current) { poll.current.visible = afl === 'port' && k > 0.03; const s = 0.35 + 0.65 * k; poll.current.scale.set(s + 0.004 * Math.sin(t * 2), s, s) }
  })
  const agnir = afl === 'heili' ? '#c48bff' : afl === 'sykur' ? '#ffcf4a' : afl === 'hormon' ? '#ff7ad1' : LITIR.bili, mc = V([0.85, 2.37, 0.03]), hz = 0.09
  return <group>
    <group position={BUKUR.position} scale={BUKUR.scale}><mesh geometry={L.hud} material={hud} raycast={() => null} renderOrder={8} />{[O.smatharmar, O.ristill, O.hjarta, L.magi, A.velinda].map((x, i) => <mesh key={i} geometry={x} material={m2} raycast={() => null} renderOrder={4} />)}<mesh geometry={O.heili} material={heil} raycast={() => null} /></group>
    <Formlifur w={() => [0, w.current]} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /><Aed geo={g.p0} litur={LITIR.port} thensla={afl === 'port' && veik ? 0.05 : 0} puls={veik ? 0.25 : 0.8} hradi={veik ? 0.3 : 1} /><Aed geo={g.milta_v} litur={LITIR.port} thensla={afl === 'port' && veik ? 0.05 : 0} att={-1} />
    <group position={mc}><group ref={milta}><group position={[-mc[0], -mc[1], -mc[2]]}><mesh geometry={L.milta} position={BUKUR.position} scale={BUKUR.scale} raycast={() => null}><meshPhysicalMaterial color="#a8324a" roughness={0.45} clearcoat={0.4} /></mesh></group></group></group>
    <group ref={vel}>{M.vel.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><meshPhysicalMaterial color="#5f63cf" emissive="#5f63cf" emissiveIntensity={0.35} transparent roughness={0.35} /></mesh>)}</group>
    <mesh ref={poll} geometry={M.kvid} position={[0.5, -4.1, 0.55]} raycast={() => null} renderOrder={5}><meshPhysicalMaterial color="#e8c777" transparent opacity={0.34} roughness={0.12} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    {(afl === 'heili' || afl === 'sykur' || afl === 'hormon' || afl === 'gula') && <Agnir key={afl} n={180} litur="#fff" lita={(i, c) => { c.set(afl === 'heili' && slembi(i, 7) > w.current && (slembi(i, 2) + AG.t * hz) % 1 > 0.36 ? LITIR.thvag : agnir) }} ljos={0.55} f={(i, t, o) => {
      AG.t = t; const k = w.current, u = (slembi(i, 2) + t * hz) % 1, syk = slembi(i, 7) < k; let e = 1
      if (afl === 'heili') { if (syk && i % 2) LEIDIR.hja.getPoint(u, o.position); else if (u < 0.36) LEIDIR.inn.getPoint(u / 0.36, o.position); else (syk ? LEIDIR.upp : LEIDIR.nyru).getPoint((u - 0.36) / 0.64, o.position) }
      else if (afl === 'sykur') { if (slembi(i, 6) < k * 0.92) return false; [LEIDIR.upp, LEIDIR.v, LEIDIR.h][i % 3].getPoint(u, o.position) }
      else { const l = [LEIDIR.v, LEIDIR.h, LEIDIR.upp][i % 3]; if (slembi(i, 6) > 0.12 + k) return false; l.getPoint(1 - u, o.position); e = afl === 'hormon' && !syk ? mjuk(0, 0.25, 1 - u) : 1 }
      o.position.x += 0.3 * (slembi(i, 3) - 0.5); o.position.y += 0.3 * (slembi(i, 4) - 0.5); o.position.z += 0.3 * (slembi(i, 5) - 0.5); o.rotation.set(t + i, i, 0); o.scale.setScalar(e * Math.min(1, u * 10, (1 - u) * 10))
    }}><icosahedronGeometry args={[0.11, 0]} /></Agnir>}
    {afl === 'bjugur' && <Agnir n={320} litur="#8fd4ff" ljos={0.4} gegn={0.85} f={(i, t, o) => { const e = i % 2 ? 1 : -1, u = (slembi(i, 1) + t * 0.1) % 1, y = -4.4 - 4.3 * slembi(i, 2) ** 0.6, a = slembi(i, 3) * 6.283, ut = slembi(i, 4) < 0.08 + w.current, r = ut ? 0.05 + 0.4 * mjuk(0, 0.6, u) : 0.05, p = V([e * lerp(0.72, 1.02, (-y - 4.4) / 4.4) + Math.cos(a) * r * 0.7, y + (ut ? -0.25 * u : 1.2 * (0.5 - u)), -0.1 + Math.sin(a) * r * 0.7]); o.position.set(...p); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (ut ? 1.25 : 0.7)) }}><sphereGeometry args={[0.11, 12, 9]} /></Agnir>}
    {afl === 'hormon' && <group visible={veik}>{M.stj.map((s, i) => <group key={i}>{s.g.map((q, j) => <mesh key={j} geometry={q} raycast={() => null} renderOrder={9}><meshBasicMaterial color="#ff3040" transparent /></mesh>)}<mesh position={s.m} raycast={() => null} renderOrder={9}><sphereGeometry args={[0.055, 12, 10]} /><meshBasicMaterial color="#ff2030" transparent /></mesh></group>)}{lof.map((p, i) => <mesh key={i} position={p} scale={[0.5, 0.75, 0.45]} raycast={() => null} renderOrder={9}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#ff3040" transparent opacity={0.28} depthWrite={false} /></mesh>)}</group>}
    {afl === 'port' && veik && <><Merki position={V([0.12, 3.5, 0.1])} hlid={90} texti="Æðagúlar við vélindað" flokkur="lina fremst" /><Merki position={V([1.1, 2.3, 0])} hlid={50} texti="Miltað stækkar" flokkur="lina" /><Merki position={[2.4, -4.4, 1.4]} hlid={60} texti="Vökvi í kviðarholi" flokkur="lina" /></>}
    {afl === 'heili' && <><Merki position={V([0.55, 7, 0.3])} hlid={60} texti="Heili" flokkur={`lina ${veik ? 'fremst' : 'daufur'}`} /><Merki position={V([0.7, 0.8, 0.7])} hlid={80} texti="Ammóníak úr þörmum" flokkur="lina" /></>}{afl === 'bjugur' && <Merki position={V([1.15, -7.6, 0.3])} hlid={70} texti={veik ? 'Vökvi sígur út í vefina' : 'Vökvinn helst í æðunum'} flokkur="lina fremst" />}
    {afl === 'hormon' && veik && <><Merki position={M.stj[1].m} hlid={110} texti="Stjörnuæðar" flokkur="lina" /><Merki position={lof[1]} hlid={-60} texti="Rauðir lófar" flokkur="lina" /></>}{afl === 'sykur' && <Merki position={[1.8, 1.3, 1.6]} hlid={90} texti={veik ? 'Lítill sykur losnar' : 'Sykur út í blóðið'} flokkur="lina" />}
  </group>
}
const AG = { t: 0 }
/** Sár á æð. Storkuþættir breyta fíbrínógeni í net sem lokar því. */
function Storka({ v }: { v: number }) {
  const N = useNet('blodfrumur'), w = useMjukt(v, 1.6), g = useMemo(() => { const c = new THREE.CylinderGeometry(1.55, 1.55, 16, 72, 90, true, 0.35, 5.6), p = c.attributes.position, ix = c.index!, b: number[] = []; for (let i = 0; i < ix.count; i += 3) { const q = [0, 1, 2].map((k) => ix.getX(i + k)), y = q.reduce((s, k) => s + p.getY(k), 0) / 3, x = q.reduce((s, k) => s + p.getX(k), 0) / 3, z = q.reduce((s, k) => s + p.getZ(k), 0) / 3; if (Math.hypot(y - 0.4, z * 0.9) < 0.85 && x < 0) continue; b.push(...q) } c.setIndex(b); c.rotateZ(-Math.PI / 2).rotateX(0); return c }, []), m = useVef({ a: '#d9705e', b: '#9a3a34', tid: 2, hryf: 0.03, tvihlida: true }), bit = useMemo(blodkorn, []), net = useRef<THREE.Group>(null)
  const thr = useMemo(() => Array.from({ length: 34 }, (_, i) => { const a = slembi(i, 1) * 6.283, b = a + 2 + 2.2 * slembi(i, 2), r = 0.95, k = (q: number, s: number): P3 => [0.4 + Math.cos(q) * s, 1.45 + 0.32 * slembi(i, 3) - 0.1 * s, Math.sin(q) * s]; const m0: P3 = [0.4 + 0.5 * (slembi(i, 4) - 0.5), 1.62 + 0.35 * slembi(i, 5), 0.5 * (slembi(i, 6) - 0.5)]; return ror([k(a, r), m0, k(b, r)], 0.035, 24, 6) }), [])
  useFrame(() => { net.current?.children.forEach((c, i) => { const k = mjuk(i / 40, i / 40 + 0.12, w.current); c.visible = k > 0.03; c.scale.setScalar(Math.max(0.01, k)) }) })
  return <group position={[0, -0.6, 0]}>
    <mesh geometry={g} material={m} raycast={() => null} /><group ref={net}>{thr.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><meshPhysicalMaterial color="#c9a25a" roughness={0.5} clearcoat={0.2} /></mesh>)}</group>
    <Agnir n={18} litur="#a87ac0" ljos={0.03} f={(i, t, o) => { const a = i * 2.4, r = 0.28 + 0.6 * Math.sqrt(slembi(i, 1)), k = mjuk(0, 0.4, 0.35 + w.current); o.position.set(0.4 + Math.cos(a) * r, 1.42 + 0.12 * slembi(i, 2), Math.sin(a) * r); o.rotation.set(1.57 + 0.3 * Math.sin(i), 0, i + 0.02 * Math.sin(t)); o.scale.setScalar(0.24 * k) }}><primitive object={N.flaga} attach="geometry" /></Agnir>
    <Agnir n={150} litur="#c8262c" ljos={0.12} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.12) % 1, lek = slembi(i, 2) > 0.45 + 0.6 * w.current && u > 0.52, x = -8 + 16 * u, r = 1.05 * Math.sqrt(slembi(i, 3)), a = slembi(i, 4) * 6.283; if (lek) { const s = (u - 0.52) / 0.48; const h = 4.5 + 5.5 * slembi(i, 8); o.position.set(0.4 + 7 * s * (slembi(i, 5) - 0.5), 0.6 + h * s - 7 * s * s, 0.5 * (slembi(i, 6) - 0.5) + 5 * s * (slembi(i, 7) - 0.3)) } else o.position.set(x, Math.sin(a) * r, Math.cos(a) * r); o.rotation.set(t * 1.4 + i, i, t); o.scale.setScalar(1.15 * Math.min(1, u * 12, (1 - u) * 12)) }}><primitive object={bit} attach="geometry" /></Agnir>
    <Merki position={[0.4, 3.5, 0]} texti={v > 0.7 ? 'Fíbrínnet lokar sárinu' : v > 0.35 ? 'Netið er gisið' : 'Ekkert net, það blæðir'} flokkur="fremst" />
  </group>
}

/* ---------- Flipinn ---------- */
const STIG = [['Heil lifur', 'Slétt og rauðbrún. Settu álag á hana og fylgstu með. Hættu svo þegar þú vilt og sjáðu hvað gengur til baka.', 'Ro 603'], ['Fitulifur', 'Fita safnast í frumurnar. Lifrin verður stór, gul og mjúk og getur vegið 4 til 6 kg. Þetta stig gengur til baka ef álagið hættir.', 'Ro 621, 624'], ['Bandvefur myndast', 'Bólgan vekur Ito-frumurnar. Þær hætta að geyma A-vítamín og leggja út kollagen, fyrst í miðju blaðkanna.', 'Ro 607, 622'], ['Skorpulifur', 'Brún, skroppin og hnútótt. Þykk ör umlykja eyjar af frumum sem reyna að fjölga sér. Blóðið kemst illa í gegn.', 'Ro 607, 622']] as const
const HORN: Record<Syn, Horn> = { skera: { fra: MJO ? [0, -0.2, 18] : [0.8, 1, 14], a: [0, MJO ? -0.8 : -0.3, 0.4] }, seint: { fra: MJO ? [0, -0.5, 18] : [0.8, 1, 13], a: [0, MJO ? -1.2 : -0.5, 0.4] }, afleid: AFL.port.horn }, FHORN: Horn = { fra: MJO ? [0.2, -2.4, 21] : [0.4, 0.9, 17], a: [0, MJO ? -3 : -0.5, 0] }
/** Á síma er spjaldið yfir neðri helmingi myndarinnar, svo myndefnið er fært ofar og minnkað. */
const simi = (() => { const M = new Map<Horn, Horn>(); return (h: Horn): Horn => { if (!MJO) return h; let q = M.get(h); if (!q) { const l = (h.a[1] > 1 ? 0.03 : 0.12) * (h.fra[2] - h.a[2]); q = { fra: [h.a[0], h.fra[1] - l, h.fra[2] * 1.15], a: [h.a[0], h.a[1] - l, h.a[2]] }; M.set(h, q) } return q } })()
export default function Endurnyjun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['skera', 'seint', 'afleid'] as const, 'skera')), [valdir, setValdir] = useState<number[]>([]), [skorid, setSkorid] = useState(false), [bolga, setBolga] = useState(false), [hlut, setHlut] = useState<number[]>([]), [vk, setVk] = useState({ t: 0, m: 1 })
  const [alag, setAlag] = useState(false), [se, setSe] = useState({ st: 0, t: 0, s: 1, mest: 0, b: 0, f: 0 }), [naer, setNaer] = useState(false), [afl, setAfl] = useState<Afl>('port'), [veik, setVeik] = useState(true), [sto, setSto] = useState(0.15)
  const nyLifur = () => { nullaSk(); setSkorid(false); setValdir([]); setVk({ t: 0, m: 1 }) }, nyttMal = () => { nullaSe(); setAlag(false); setSe({ st: 0, t: 0, s: 1, mest: 0, b: 0, f: 0 }) }
  useEffect(() => { nyLifur(); nyttMal(); setNaer(false); if (syn === 'skera') return tifa(() => { tifSk(0.035); setVk({ t: SK.t, m: SK.m }) }, 60); if (syn === 'seint') return tifa(() => { if (!SE.alag && !SE.t) return; tifSe(0.06); setSe({ st: stigid(), t: SE.t, s: starf(), mest: SE.mest, b: SE.b, f: SE.f }) }, 60) }, [syn])
  SK.bolga = bolga
  const burt = valdir.reduce((s, k) => s + (hlut[k] ?? 0), 0), eftir = 1 - burt, pr = (x: number) => `${Math.round(x * 100)}%`
  const velja = (k: number) => setValdir(valdir.includes(k) ? valdir.filter((x) => x !== k) : [...valdir, k])
  const skera = () => { Object.assign(SK, { t: 0, m0: eftir, m: eftir, hgf: 0, tgf: 0, gangur: true, p: { m: [[0, eftir]], h: [[0, 0]], g: [[0, 0]] } }); setSkorid(true) }
  const stodva = (a: boolean) => { SE.alag = a; setAlag(a) }, laeknast = !alag && se.t > 0, d = AFL[afl]
  const sk = !skorid && bolga ? ['Hvað ef lifrin er bólgin?', <>Bólga og veirusýking trufla merkin sem reka frumurnar áfram. Skerðu nú af lifrinni og berðu vöxtinn saman við heila lifur. <H b="Gu 838" /></>] : !skorid ? ['Hvað má taka mikið?', <>Ýttu á geira til að skera þá burt. Lifrin þolir að missa allt að 70% og stækkar aftur í nær fulla stærð á nokkrum mánuðum. <H b="Gu 838" r={['ibrahim05', 'guglielmi12']} /></>] : eftir < 0.2 ? ['Of mikið', <>Þegar 80 til 90% af starfseminni eru farin bregst lifrin. Það sem er eftir nær ekki að halda líkamanum gangandi nógu lengi til að vaxa. <H b="Ro 604" /></>] : bolga ? ['Vöxturinn stöðvast', <>Bólga og veirusýking trufla merkin sem reka frumurnar áfram. Lifrin nær sér þá hægt og illa. <H b="Gu 838" /></>] : vk.m > 0.95 ? ['Aftur í fullri stærð', <>Boðefnið TGF-β hemur skiptinguna og er talið eiga stóran þátt í að stöðva hana þegar réttri stærð er náð. Blöðin sem voru skorin burt vaxa ekki aftur heldur stækkar það sem var eftir. <H b="Gu 838" /></>] : ['Frumurnar skipta sér', <>Vaxtarþátturinn HGF rýkur upp og ýtir frumum í skiptingu sem annars hvíla. Fólk fær mest af massanum aftur á 4 til 6 vikum. <H b="Gu 838; Ro 603" /></>]
  const eftirAlag = se.mest < 0.16 ? ['Ekki of seint', <>Fitan hverfur og lifrin verður aftur eins og hún var. <H b="Ro 624" /></>] : se.mest < 0.62 ? ['Að mestu tímabært', <>Fitan hverfur og hluti örvefjarins leysist upp, því líkaminn brýtur kollagen niður jafnt og hann myndar það. <H b="Ro 607, 624" /></>] : ['Seint, en ekki til einskis', <>Örin minnka aðeins og skorpulifur hverfur sjaldan alveg. Lifunin batnar samt mikið: um 90% þeirra sem hætta að drekka áður en gula, vökvi í kvið eða blæðing kemur eru á lífi eftir fimm ár en um 46% þeirra sem drekka áfram. <H b="Ro 607, 624" r={['kalambokis24']} /></>]
  const blad = <><Takkar merki="Sýn" kostir={[['skera', 'Skerðu af lifrinni'], ['seint', 'Hvenær er of seint?'], ['afleid', 'Afleiðingar']]} gildi={syn} velja={setSyn} />
    {syn === 'skera' ? <><h2>{sk[0]}</h2><Mal>{sk[1]}</Mal>
      <div className="maelar thett"><div><span>Skorið burt</span><b style={{ color: burt > 0.7 ? '#ff8a6a' : undefined }}>{pr(burt)}</b></div><div><span>Lifur núna</span><b>{pr(skorid ? vk.m : eftir)}</b></div><div><span>Tími</span><b>{vk.t.toFixed(0)} vikur</b></div></div>
      {!skorid && <Takkar merki="Algengar aðgerðir" kostir={[['h', 'Hægri helmingur'], ['v', 'Vinstra blað'], ['m', 'Allt nema II og III']]} gildi={null} velja={(o) => setValdir(o === 'h' ? [5, 6, 7, 8] : o === 'v' ? [2, 3] : [1, 4, 5, 6, 7, 8])} />}
      <div className="takkar">{skorid ? <button type="button" className="adal" onClick={nyLifur}>Ný lifur</button> : <button type="button" className="adal" disabled={!valdir.length || valdir.length === 8} onClick={skera}>Skera</button>}<button type="button" aria-pressed={bolga} onClick={() => setBolga(!bolga)}>{bolga ? 'Laga bólguna' : 'Hvað ef lifrin er bólgin?'}</button></div>
      <Mal className="smatt vikur">Hlutföllin eru reiknuð úr rúmmáli geiranna í líkaninu. Hjá rottum tekur þetta aðeins 5 til 7 daga. <H b="Gu 838" /></Mal></>
    : syn === 'seint' ? <><h2>{laeknast ? eftirAlag[0] : STIG[se.st][0]}</h2><Mal>{laeknast ? eftirAlag[1] : <>{STIG[se.st][1]} <H b={STIG[se.st][2]} /></>}</Mal>
      <div className="maelar thett"><div><span>Fita</span><b>{pr(se.f * (1 - 0.7 * se.b))}</b></div><div><span>Örvefur</span><b>{pr(se.b)}</b></div><div><span>Starfsgeta</span><b style={{ color: se.s < 0.5 ? '#ff8a6a' : undefined }}>{pr(se.s)}</b></div></div>
      <div className="takkar">{alag ? <button type="button" className="adal" onClick={() => stodva(false)}>Hætta álagi</button> : <button type="button" className={se.t ? undefined : 'adal'} disabled={se.t >= 60} onClick={() => stodva(true)}>{se.t ? 'Álag aftur' : 'Setja álag á lifrina'}</button>}{se.t > 0 && <button type="button" className={laeknast ? 'adal' : undefined} onClick={nyttMal}>Byrja aftur</button>}<button type="button" aria-pressed={naer} onClick={() => setNaer(!naer)}>Skoða frumurnar</button></div>
      <Mal className="smatt vikur">Algengustu orsakirnar eru áfengi, fita og bólga í lifrinni og langvinn veirusýking. Tölurnar eru dæmi og raunverulegt ferli tekur ár. <H b="Gu 838; Ro 607" /></Mal></>
    : <>{afl === 'port' && <Mal className="smatt">Í skorpulifur er lifrin full af örvef. Hér sérðu hvað fer úr skorðum þegar hún nær ekki að vinna verkin sín. <H b="Gu 838; Ro 607" /></Mal>}<h2>{afl === 'storka' ? (sto > 0.7 ? 'Netið heldur' : d.t) : veik ? d.t : 'Heil lifur'}</h2><Mal>{veik || afl === 'storka' ? d.x : d.h} <H b={d.b} /></Mal>
      <Takkar merki="Afleiðing" kostir={(Object.keys(AFL) as Afl[]).map((k) => [k, AFL[k].n])} gildi={afl} velja={setAfl} />
      {afl === 'storka' ? <Sledi n="Storkuþættir frá lifrinni" gildi={sto > 0.7 ? 'nóg' : sto > 0.35 ? 'of lítið' : 'nær ekkert'} v={sto} set={setSto} /> : <div className="takkar"><button type="button" aria-pressed={!veik} onClick={() => setVeik(false)}>Heil lifur</button><button type="button" aria-pressed={veik} onClick={() => setVeik(true)}>Skorpulifur</button></div>}</>}</>
  const nidri = syn === 'skera' && skorid ? <Ritid x0="0 til 10 vikur" xm={10} ym={1.08} lysing="Stærð lifrar, HGF og TGF-beta eftir aðgerð" linur={() => [{ n: 'Lifur', l: '#ff9a80', p: SK.p.m, feit: true }, { n: 'HGF', l: '#7fe0b0', p: SK.p.h }, { n: 'TGF-β', l: '#9ab8ff', p: SK.p.g }]} /> : syn === 'seint' ? <Ritid x0="Tími" xm={60} ym={1.08} lysing="Fita, örvefur og starfsgeta lifrar yfir tíma" linur={() => [{ n: 'Starfsgeta', l: '#7fe0b0', p: SE.saga.s, feit: true }, { n: 'Fita', l: '#ffcf4a', p: SE.saga.f }, { n: 'Örvefur', l: '#e9c0ff', p: SE.saga.b }]} /> : undefined
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'afleid' ? `${afl}${veik}` : syn === 'seint' ? `${laeknast}${se.st}` : String(skorid)}`} blad={blad} nidri={nidri}>
    <Strigi key={syn + (naer ? 'n' : '') + (syn === 'afleid' && afl === 'storka' ? 's' : '')} horn={syn === 'afleid' ? simi(d.horn) : naer ? FHORN : HORN[syn]} hlidrun={0.11} ljomi={0.3} min={5} max={60} lysing={{ skera: 'Lifur skipt í átta geira sem má skera burt', seint: naer ? 'Lifrarfrumur með fitudropum og kollageni' : 'Lifur sem breytist úr heilli í fitulifur og skorpulifur', afleid: `Glær líkami: ${d.t}` }[syn]}><Suspense fallback={null}>
      {syn === 'skera' ? <Skurdur valdir={valdir} skorid={skorid} onVelja={velja} setHlut={setHlut} /> : syn === 'seint' ? (naer ? <Frumurnar /> : <Seint />) : afl === 'storka' ? <Storka v={sto} /> : <Bukurinn afl={afl} veik={veik} />}
    </Suspense></Strigi>
  </Leiksvid>
}
