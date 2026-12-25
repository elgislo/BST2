import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eggbuin } from '../../sjukdomar/vefir/skjaldkirtill'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Bodkedja } from './sameiginlegt/bodkedja'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#ff9ad0', TV = '#6aa8f0', PD1 = '#f0605a', PDL = '#e8b04a', MHC = '#b07ac8', BUT = '#ffe14a'
const useSima = () => useThree((q) => q.size.width < q.size.height)
const kula = (i: number, n: number) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r) }, UPP = new THREE.Vector3(0, 1, 0)

/* ---------- Bremsan: PD-L1 ýtir á PD-1, eða mótefnið situr þar í staðinn ---------- */
function Himna({ w, y, gat }: { w: number; y: number; gat?: (x: number, z: number) => boolean }) { return <><Fitulag w={w} d={5.2} y={y} k={1.45} gat={gat} /><mesh position={[0, y, -2.4]} raycast={() => null}><boxGeometry args={[w - 0.4, 1.5, 0.1]} /><meshStandardMaterial color="#4a3424" roughness={0.9} /></mesh></> }
const slanga = (p: P3[], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 30, r, 12)
const PY = 2.2, EFRI = 9.95, SNU = 0.75
export function Bremsan({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-pembrolizumab'), T = useTimi(lyf), V = useMjukt(lyf ? 1 : 0, 0.5), mo = useRef<THREE.Group>(null), pl = useRef<THREE.Group>(null), sh = useRef<THREE.Mesh>(null), virk = useRef(0), [st, setSt] = useState(0), sid = useRef(0)
  const e = { t: useVef({ a: TV, b: '#2a4a90', tid: 2.4, hryf: 0.04 }), c: useVef({ a: '#6fc8b8', b: '#246a60', tid: 2.4, hryf: 0.04 }), m: useVef({ a: MHC, b: '#5a2f78', tid: 2.4, hryf: 0.04 }), p: useVef({ a: PD1, b: '#8a2420', tid: 2.4, hryf: 0.04 }), l: useVef({ a: PDL, b: '#8a5a14', tid: 2.4, hryf: 0.04 }), y: useVef({ a: LYF, b: '#983a70', tid: 2.4, hryf: 0.04 }), f: useVef({ a: '#ffd4ea', b: '#a06a88', tid: 2.4, hryf: 0.04 }) }
  const L = useMemo(() => ({ but: new THREE.MeshPhysicalMaterial({ color: BUT, emissive: '#d0a010', emissiveIntensity: 0.45, roughness: 0.4 }), shp: new THREE.MeshPhysicalMaterial({ color: '#8a7a80', roughness: 0.5, clearcoat: 0.4, emissive: '#ff3a2a', emissiveIntensity: 0 }), a: slanga([[0, -PY - 2.1, 0], [0.12, -PY, 0], [-0.1, -PY + 1.2, 0.05], [0, 0.1, 0]], 0.19), b: slanga([[0, 4.75, 0], [0.12, 5.6, 0.05], [0, EFRI - PY, 0], [0, EFRI - PY + 1.4, 0]], 0.19), mh: slanga([[1.51, 8.5, -1.7], [1.4, 9.2, -1.4], [1.4, EFRI, -1.2], [1.4, EFRI + 1.3, -1.2]], 0.24) }), [])
  useFrame(({ clock }) => {
    const t = T.current, c = clock.elapsedTime, a = lyf ? mjuk(0.2, 1.7, t) * V.current : V.current, b = lyf ? mjuk(1.1, 3, t) : 0
    virk.current = lyf ? mjuk(3, 4.2, t) : lerp(virk.current, 0, 0.05)
    pl.current?.position.set(-1.1 * a, 0.35 * a + 0.03 * Math.sin(c * 1.2), -1.7 * a)
    if (mo.current) { mo.current.visible = lyf; mo.current.position.set(3 * (1 - b), 0.04 * Math.sin(c) - 0.4 * (1 - b), 6 * (1 - b)); mo.current.scale.setScalar(Math.max(0.001, Math.min(1, t * 1.5))) }
    const s = 1 - virk.current; L.shp.color.set('#8a7a80').lerp(new THREE.Color('#f0483a'), s); L.shp.emissiveIntensity = 0.35 * s * (0.75 + 0.25 * Math.sin(c * 3)); if (sh.current) { sh.current.position.y = -2.75 - 0.9 * virk.current; sh.current.scale.setScalar(1 + 0.05 * s * Math.sin(c * 3)) }
    const n = !lyf ? 0 : t < 3.2 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const S = sima ? 0.25 : 0.34, TX = sima ? -3.4 : -3.6, PX = sima ? 1.6 : 1.9
  return <group position={sima ? [0.3, 0.55, 0] : [1.05, -0.75, 0]} scale={S}><group position={[0, 0, -1]}>
    <Himna w={sima ? 21 : 27} y={0} gat={(x, z) => Math.hypot(x - TX, z + 0.2) < 1.7 || Math.hypot(x - PX, z) < 0.4} /><Himna w={sima ? 21 : 27} y={EFRI} />
    <group position={[TX, 0, 0]}><mesh geometry={g.tcr} material={e.t} raycast={() => null} /><mesh geometry={g.cd3} material={e.c} raycast={() => null} /><mesh geometry={g.mhc} material={e.m} raycast={() => null} /><mesh geometry={L.mh} material={e.m} raycast={() => null} /><mesh geometry={g.pep} material={L.but} raycast={() => null} /></group>
    <group position={[PX, PY, 0]} rotation={[0, SNU, 0]}><mesh geometry={g.pd1} material={e.p} raycast={() => null} /><mesh geometry={L.a} material={e.p} raycast={() => null} />
      <group ref={pl}><mesh geometry={g.pdl1} material={e.l} raycast={() => null} /><mesh geometry={L.b} material={e.l} raycast={() => null} /></group>
      <group ref={mo}><mesh geometry={g.armar} material={e.y} raycast={() => null} /><mesh geometry={g.fc} material={e.f} raycast={() => null} /></group></group>
    {/* Bremsuensímið SHP2 undir PD-1 */}
    <mesh ref={sh} position={[PX, -2.75, 0]} material={L.shp} raycast={() => null}><icosahedronGeometry args={[0.72, 6]} /></mesh>
    <group scale={sima ? 1.9 : 2.1} position={[0, -2.6, 0.4]}><Bodkedja fra={[TX / 2, -0.1, 0]} til={[PX / 2 - 0.1, -0.95, 0]} kjarni={[PX / 2 + (sima ? 0.85 : 1.35), sima ? -1.6 : -1.35, -0.6]} virk={() => virk.current} /></group>
    <Merki position={[TX - 1.6, sima ? 3.6 : 2.8, 1.4]} hlid={sima ? 0 : -50} texti="T-frumuviðtaki" flokkur={sima ? '' : 'lina'} />
    <Merki position={[TX + 0.9, 5.6, 0.9]} hlid={sima ? 0 : 60} texti="Bútur úr meininu" flokkur={sima ? 'daufur' : 'lina'} />
    <Merki position={[PX + 0.4, sima ? 1.5 : 2.6, 1.6]} hlid={sima ? 0 : lyf ? -50 : 60} texti="PD-1" flokkur={sima ? '' : 'lina'} /><Merki position={[PX + (lyf ? -1.4 : 0.4), sima ? 7.7 : 7.4, 1]} hlid={sima ? 0 : lyf ? -30 : 60} texti="PD-L1" flokkur={sima ? '' : 'lina'} />
    {lyf && <Merki position={sima ? [PX + 3, 8.6, 3] : [PX + 5, 7.9, 3]} texti="Pembrólízúmab" flokkur="fremst" />}
    <Merki position={[sima ? -5 : -6.2, EFRI + 1.9, 0]} texti="Krabbameinsfruma" flokkur="daufur" /><Merki position={[sima ? -6.2 : -7, -1.9, 0]} texti="T-fruma" flokkur="daufur" />
    <Merki position={[PX + (sima ? 1.7 : 2.6), sima ? -8.3 : -2.2, 1.5]} texti={st === 2 ? 'Dreptu!' : 'Bremsan er á'} flokkur="fremst" />
  </group></group>
}

/* ---------- Drápið: T-frumur vakna, skipta sér og drepa ---------- */
const NK = 64, MEIN = Array.from({ length: 2400 }, (_, i): P3 => { const r = 2.05 * Math.cbrt(slembi(i, 1680)), y = 2 * slembi(i, 1681) - 1, w = slembi(i, 1682) * 6.283, s = Math.sqrt(1 - y * y); return [Math.cos(w) * s * r, y * r, Math.sin(w) * s * r] }).reduce<P3[]>((u, p) => (u.length < NK && u.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > 0.72) ? [...u, p] : u), []).sort((a, b) => Math.hypot(...b) - Math.hypot(...a)), NM = MEIN.length
const LITIR = ['#c04a8a', '#a03a80', '#d06090', '#8a3a8e'].map((c) => new THREE.Color(c)), NT = 26, LOTA = 17
export function Drapid({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('sjuk'), T = useTimi(lyf), Q = useRef(0), illt = useVef({ a: '#dcc4d4', b: '#9a6c8c', tid: 3, hryf: 0.04, gljai: 0.6 }), tf = useVef({ a: '#ffffff', b: '#9aa4c8', tid: 3, hryf: 0.04 }), [st, setSt] = useState(0), sid = useRef(0)
  const V = useMjukt(lyf ? 1 : 0, 0.8), gr = useMemo(() => new THREE.Color('#8a90a4'), []), bl = useMemo(() => new THREE.Color(TV), [])
  useFrame(() => { const t = T.current % LOTA; Q.current = lyf ? mjuk(2.4, 12.5, t) * 0.94 * (1 - mjuk(15.6, 16.9, t)) : lerp(Q.current, 0, 0.06); const n = !lyf ? 0 : t < 3 || t > 15.4 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) } })
  /** Hvenær fruma númer j deyr. Ystu frumurnar fara fyrst. */
  const dau = (j: number) => { const m = j / NM; return mjuk(m - 0.03, m + 0.05, Q.current) }, rad = () => lerp(2.25, 0.85, Q.current)
  return <group position={sima ? [0, 1.05, 0] : [1.25, 0, 0]} scale={sima ? 0.62 : 1.02}>
    {[0, 1, 2].map((h) => <Eintok key={h} n={Math.ceil(NM / 3)} geo={g[`krabbi${h}`]} efni={illt} lita={(i, c) => { c.copy(LITIR[(i * 3 + h) % 4]) }} f={(i, o, t) => { const j = i * 3 + h, p = MEIN[j]; if (!p) return false; const d = dau(j); if (d > 0.6) return false; o.position.set(p[0] + 0.03 * Math.sin(t * 22) * (d > 0.05 ? 1 : 0), p[1] + 0.02 * Math.sin(t + j), p[2]); o.rotation.set(j, j * 2, 0); o.scale.setScalar(0.42 * (0.9 + 0.2 * slembi(j, 1683)) * (1 - 0.5 * mjuk(0, 0.6, d))) }} />)}
    <Agnir n={NM * 5} litur="#b8588e" ljos={0.05} f={(i, _t, o) => { const j = Math.floor(i / 5), d = dau(j); if (d < 0.5 || d > 0.99) return false; const v = kula(i % 5, 5), p = MEIN[j], k = mjuk(0.5, 1, d); o.position.set(p[0] + v.x * (0.15 + 0.5 * k), p[1] + v.y * (0.15 + 0.5 * k), p[2] + v.z * (0.15 + 0.5 * k)); o.scale.setScalar(0.15 * (1 - k)) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {/* T-frumurnar. Án lyfs eru þær fáar og daufar. */}
    <Eintok n={NT} geo={g.tfruma} efni={tf} lita={(_i, c) => { c.lerpColors(gr, bl, V.current) }} f={(i, o, t) => { const k = i < 7 ? 1 : V.current * mjuk((i - 7) / 24, (i - 7) / 24 + 0.12, Q.current * 1.15); if (k < 0.03) return false; const v = kula((i * 7) % NT, NT), w = t * 0.12 * lerp(0.15, 1, V.current) * (i % 2 ? 1 : -1), c = Math.cos(w), s = Math.sin(w), r = rad() + 0.28 + (1 - k) * 1.6 + 0.05 * Math.sin(t * 1.7 + i); o.position.set((v.x * c - v.z * s) * r, v.y * r * 0.95, (v.x * s + v.z * c) * r); o.rotation.set(t * 0.1 + i, i, 0); o.scale.setScalar(0.31 * k * (1 + 0.04 * Math.sin(t * 2 + i))) }} />
    {/* Drápskorn sem losna þar sem T-fruma snertir meinið */}
    <Agnir n={48} litur="#ff7a4a" ljos={0.8} r={0.05} f={(i, t, o) => { const v = V.current; if (v < 0.4 || Q.current < 0.03 || Q.current > 0.93) return false; const u = (slembi(i, 1684) + t * 0.7) % 1, d = kula(i, 48), r = lerp(rad() + 0.05, rad() - 0.45, u); o.position.set(d.x * r, d.y * r, d.z * r); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 4)) }} />
    {/* Bremsumerki á þreyttu frumunum, eða mótefni á þeim */}
    <Agnir n={7} litur={PD1} ljos={0.5} r={0.085} f={(i, t, o) => { const k = 1 - V.current; if (k < 0.05) return false; const v = kula((i * 7) % NT, NT), w = t * 0.12 * 0.15 * (i % 2 ? 1 : -1), c = Math.cos(w), s = Math.sin(w), r = rad() + 0.62; o.position.set((v.x * c - v.z * s) * r, v.y * r * 0.95, (v.x * s + v.z * c) * r); o.scale.setScalar(k) }} />
    <Agnir n={54} litur={LYF} ljos={0.45} f={(i, t, o) => { const v = V.current; if (v < 0.05) return false; const u = (slembi(i, 1685) + t * 0.07) % 1, w = slembi(i, 1686) * 6.283, r = lerp(4, rad() + 0.6, u); o.position.set(Math.cos(w) * r, Math.sin(w) * r * 0.8, 0.9 * (slembi(i, 1687) - 0.3)); o.rotation.set(i, t * 0.5 + i, i * 2); o.scale.setScalar(v * Math.min(1, u * 6, (1 - u) * 6)) }}><capsuleGeometry args={[0.035, 0.1, 6, 10]} /></Agnir>
    <Merki position={[0, sima ? -3.2 : -2.95, 0.5]} texti={!lyf ? 'T-frumurnar gera ekkert' : st === 2 ? 'T-frumurnar drepa' : 'Bremsan fer af'} flokkur="fremst" />
    <Merki position={sima ? [0, 3.1, 0.5] : [0, 2.95, 0.5]} texti="Krabbamein" flokkur="daufur" />
  </group>
}
/** KEYNOTE-054: sortuæxli tekið með skurðaðgerð, án endurkomu eftir þrjú ár. */
export function Lifun() {
  const X = (n: number) => 40 + n * 2.3, R: [number, string, string][] = [[44, '#9aa4b8', 'með lyfleysu'], [64, LYF, 'með lyfinu']]
  return <svg viewBox="0 0 340 78" className="ferilgraf" role="img" aria-label="Laus við sortuæxli eftir þrjú ár: 44 af hverjum 100 með lyfleysu og 64 með lyfinu.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Laus við meinið eftir 3 ár, af 100</text>
    {R.map(([v, c, m], j) => <g key={m}><rect x="14" y={28 + j * 22} width={X(v) - 40} height="15" rx="7" fill={c} /><text x={X(v) - 18} y={40 + j * 22} style={{ fill: c }}>{v} {m}</text></g>)}
  </svg>
}

/* ---------- Bútarnir: stökkbreytt prótein koma upp um krabbameinið ---------- */
const NH = 96, NF = 9
export function Butarnir({ lyf: ph }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-pembrolizumab'), sj = useNet('sjuk'), L = useMjukt(ph ? 1 : 0, 0.5), fr = useVef({ a: '#b0507e', b: '#54203c', tid: 3, hryf: 0.05 }), m = useVef({ a: MHC, b: '#5a2f78', tid: 2.4, hryf: 0.04 }), tf = useVef({ a: TV, b: '#2a4a90', tid: 3, hryf: 0.05 }), R = 1.75
  const geo = useMemo(() => g.mhcs.clone().translate(-1.2, -8.6, 0.8).rotateX(Math.PI), [g]), pt = useMemo(() => Array.from({ length: NH }, (_, i) => kula(i, NH)), []), sn = useMemo(() => new THREE.Vector3(), [])
  const erl = (i: number) => (i % 32 === 5 ? 1 : slembi(i, 1688) < 0.42 ? mjuk(slembi(i, 1689) * 0.7, slembi(i, 1689) * 0.7 + 0.3, L.current) : 0)
  const til = useMemo(() => Array.from({ length: NF }, (_, i) => { const w = (i / NF) * 6.283 + 0.35, y = Math.sin(w); return new THREE.Vector3(Math.cos(w), y, 0.42 + 0.3 * Math.sin(i * 2.4)).normalize() }), [])
  return <group position={sima ? [0, 1.1, 0] : [1.2, 0, 0]} scale={sima ? 0.62 : 1.05}>
    <mesh material={fr} raycast={() => null}><sphereGeometry args={[R, 64, 44]} /></mesh>
    <Eintok n={NH} geo={geo} efni={m} f={(i, o) => { const p = pt[i]; o.position.copy(p).multiplyScalar(R - 0.03); o.quaternion.setFromUnitVectors(UPP, p); o.rotateY(i * 1.7); o.scale.setScalar(0.09) }} />
    {/* Bútarnir í sætinu yst á MHC-sameindunum. Gráir eru úr eigin próteinum en gulir úr stökkbreyttum. */}
    <Eintok n={NH} geo={useMemo(() => new THREE.CapsuleGeometry(0.034, 0.075, 6, 12).rotateZ(Math.PI / 2), [])} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.4, clearcoat: 0.5 }), [])} lita={(i, c) => { c.set('#8a90a4').lerp(new THREE.Color(BUT), erl(i)) }} f={(i, o) => { const p = pt[i]; o.position.copy(p).multiplyScalar(R + 0.3); o.quaternion.setFromUnitVectors(UPP, p); o.rotateY(i * 1.7); o.scale.setScalar(lerp(1, 1.5, erl(i))) }} />
    <Agnir n={NH} litur={BUT} ljos={0.9} r={0.03} f={(i, t, o) => { const k = erl(i); if (k < 0.3) return false; o.position.copy(pt[i]).multiplyScalar(R + 0.36); o.scale.setScalar(k * (0.8 + 0.4 * Math.sin(t * 3 + i))) }} />
    <Eintok n={NF} geo={sj.tfruma} efni={tf} f={(i, o, t) => { const k = i === 1 ? 0.55 : L.current, r = lerp(2.85 + 0.2 * (i % 2), R + 0.78, k), w = (1 - k) * 0.35 * Math.sin(t * 0.4 + i * 2); sn.copy(til[i]).applyAxisAngle(UPP, w); o.position.copy(sn).multiplyScalar(r); o.position.y += 0.06 * Math.sin(t + i) * (1 - k); o.rotation.set(t * 0.2 * (1 - k) + i, i, 0); o.scale.setScalar(0.42) }} />
    <Merki position={[0, sima ? 3.7 : 0, sima ? 0.5 : R + 0.6]} texti={ph ? 'Margir framandi bútar' : 'Fáir framandi bútar'} flokkur="fremst" />
    <Merki position={sima ? [0, -3.7, 0.5] : [-1.9, -2.35, 0.5]} texti={ph ? 'T-frumur þekkja frumuna' : 'T-frumur fara fram hjá'} flokkur="" />
  </group>
}
/** Hlutfall fólks með dreift ristilkrabbamein þar sem æxlið minnkaði. */
export function Svorun() {
  const R: [string, number, number, string, string][] = [['Fáar stökkbreytingar', 0, 18, '0 af 18', '#9aa4b8'], ['Margar stökkbreytingar', 4, 10, '4 af 10', LYF]]
  return <svg viewBox="0 0 340 112" className="ferilgraf" role="img" aria-label="Æxlið minnkaði hjá engum af 18 með fáar stökkbreytingar og hjá 4 af 10 með margar.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Æxlið minnkaði með lyfinu</text>
    {R.map(([n, a, b, s, c], i) => { const y = 36 + i * 42; return <g key={n}><text x="14" y={y}>{n}</text><text x="240" y={y} style={{ fill: c }}>{s}</text>{Array.from({ length: b }, (_, j) => <circle key={j} cx={21 + j * 16} cy={y + 14} r="6" style={{ fill: j < a ? c : '#ffffff26' }} />)}</g> })}
  </svg>
}

/* ---------- Skjaldkirtillinn: sama vörn ræðst á heilbrigðan vef ---------- */
export const Kirtillinn = ({ lyf }: Senueigindi) => <Eggbuin s={0} stig={lyf ? 2 : 0} />
