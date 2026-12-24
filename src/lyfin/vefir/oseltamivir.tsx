import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3 } from './sameiginlegt/grunnur'

/* ---------- Inflúensuveirur losna frá sýktri frumu eða sitja fastar ---------- */
const TOPP = -0.35, FB = 3.05, FX = [-4.6, -1.5, 1.6, 4.7], NV = 18, VR = 0.4
/** Hvar broddar sitja á veirunni: jafnt dreift, sjötti hver er neuramínidasi. */
const BRODDAR = Array.from({ length: 54 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 54, r = Math.sqrt(1 - y * y), a = i * 2.39996; return { v: new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), na: i % 6 === 2 } })
/** Veiran í þremur litum: hjúpur með HA-broddum, neuramínidasi eins og sveppur og lyfið ofan á honum. */
function veira() {
  const upp = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), a: THREE.BufferGeometry[] = [], n: THREE.BufferGeometry[] = [], l: THREE.BufferGeometry[] = []
  for (const b of BRODDAR) {
    q.setFromUnitVectors(upp, b.v)
    if (!b.na) { a.push(new THREE.CapsuleGeometry(0.055, 0.2, 5, 10).translate(0, 1.1, 0).applyQuaternion(q)); continue }
    n.push(new THREE.CylinderGeometry(0.028, 0.028, 0.24, 8).translate(0, 1.1, 0).applyQuaternion(q))
    for (let k = 0; k < 4; k++) n.push(new THREE.SphereGeometry(0.088, 14, 10).translate(Math.cos(k * 1.571) * 0.085, 1.26, Math.sin(k * 1.571) * 0.085).applyQuaternion(q))
    for (let k = 0; k < 4; k++) l.push(new THREE.SphereGeometry(0.052, 10, 8).translate(Math.cos(k * 1.571) * 0.1, 1.36, Math.sin(k * 1.571) * 0.1).applyQuaternion(q))
  }
  return { ha: mergeGeometries(a), na: mergeGeometries(n), lyf: mergeGeometries(l) }
}
/** Klasinn sem myndast með lyfinu: tvær raðir ofan á sýktu frumunum, veirurnar snertast. */
const KLASI: P3[] = Array.from({ length: NV }, (_, i) => { const r = Math.floor(i / 7), j = i % 7; return [-5.35 + j * 0.8 + (r % 2) * 0.4 + (slembi(i, 511) - 0.5) * 0.14, TOPP + 0.5 + r * 0.74, 0.35 - r * 0.12 + (slembi(i, 512) - 0.5) * 0.5] })
const STILKAR = 38 * 4
export function Losun({ lyf }: Senueigindi) {
  const T = useRef(0), sl = useRef(lyf), L = useMjukt(lyf ? 1 : 0, 1.4), g = useMemo(veira, []), mjo = useThree((q) => q.size.width < q.size.height), syking = useRef([1, 1, 0, 0])
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); syking.current = [1, 1, lyf ? 0 : mjuk(6, 11, T.current), lyf ? 0 : mjuk(10, 16, T.current)] })
  /** Staða veiru i: k er stærð. Án lyfs fer hún yfir á heila frumu, með lyfi sest hún í klasann. */
  const stada = (i: number, t: number, o: THREE.Object3D) => {
    const q = KLASI[i], u = (slembi(i, 513) + t * 0.085) % 1, bud = mjuk(0, 0.28, u), fer = mjuk(0.42, 0.95, u), mark = FX[2 + (i % 2)] + (slembi(i, 514) - 0.5) * 2, x0 = q[0]
    const x = lerp(x0, mark, fer), y = lerp(lerp(TOPP - 0.55, TOPP + 0.5, bud), TOPP + 0.35, fer) + Math.sin(Math.PI * fer) * (1.5 + slembi(i, 515) * 1.1) - 0.9 * mjuk(0.95, 1, u), s = L.current, inn = mjuk(0, 1.6, T.current - 0.4 - i * 0.38)
    const yk = lerp(TOPP - 0.55, q[1], inn)
    o.position.set(lerp(x, x0, s) + 0.03 * Math.sin(t * 1.3 + i), lerp(y, yk, s) + 0.03 * Math.cos(t * 1.1 + i * 2), lerp(q[2] + 0.5 * fer, q[2], s)); o.rotation.set(i + (1 - s) * t * 0.35 * fer, i * 2 + (1 - s) * t * 0.3 * fer, 0)
    const k = lerp(Math.min(1, 0.25 + bud) * (1 - mjuk(0.95, 1, u)), 0.25 + 0.75 * inn, s); o.scale.setScalar(Math.max(0.001, k * VR)); return k > 0.02
  }
  /** Stilkur s á yfirborði frumu. klippt segir hvort síalsýran er farin. */
  const stilkur = (s: number): P3 => { const f = s % 4, j = Math.floor(s / 4); return [FX[f] - FB / 2 + 0.28 + ((j % 19) / 18) * (FB - 0.56), TOPP + 0.02, j < 19 ? 0.12 : -0.7] }
  const klippt = (s: number) => syking.current[s % 4] * (1 - L.current) > 0.25 + 0.7 * slembi(s, 516)
  return <group position={mjo ? [0.75, 1.15, 0] : [1.05, 0.1, 0]} scale={mjo ? 0.52 : 0.82}>
    {FX.map((x, i) => <OpinFruma key={i} x={x} y={TOPP - 1.75} w={FB} h={3.5} d={1.9} a="#b9747a" b="#5f2f45" himna="#f0b0a4" />)}
    {FX.map((x, i) => <Kjarni key={i} p={[x, TOPP - 2.35, -0.55]} r={0.68} />)}
    {/* Erfðaefni veirunnar í sýktum frumum */}
    <Agnir n={4 * 34} litur="#ff5a6a" ljos={0.35} f={(i, t, o) => { const f = i % 4; if (slembi(i, 517) > syking.current[f] * 1.02 - 0.01) return false; const a = slembi(i, 518) * 6.283 + t * 0.12, r = 0.25 + slembi(i, 519); o.position.set(FX[f] + Math.cos(a) * r * 1.05, TOPP - 1.6 + Math.sin(a) * r * 1.1, 0.1 + 0.15 * Math.sin(t + i)); o.rotation.set(0, 0, i + t * 0.3); o.scale.setScalar(1) }}><capsuleGeometry args={[0.035, 0.2, 5, 9]} /></Agnir>
    {/* Sykrur með síalsýru á endanum */}
    <Agnir n={STILKAR} litur="#8fc0b8" ljos={0.05} f={(i, _t, o) => { const p = stilkur(i); o.position.set(p[0], p[1] + 0.14, p[2]) }}><cylinderGeometry args={[0.022, 0.03, 0.28, 8]} /></Agnir>
    <Agnir n={STILKAR} litur="#ff8ad0" ljos={0.3} r={0.075} f={(i, _t, o) => { if (klippt(i)) return false; const p = stilkur(i); o.position.set(p[0], p[1] + 0.32, p[2]) }} />
    <Agnir n={46} litur="#ff8ad0" ljos={0.4} r={0.065} f={(i, t, o) => { if (slembi(i, 520) < L.current * 1.05) return false; const u = (slembi(i, 521) + t * 0.12) % 1, p = stilkur((i % 23) * 4 + (i % 2)); o.position.set(p[0] + 0.5 * Math.sin(t * 0.5 + i) * u, p[1] + 0.32 + u * (1.6 + slembi(i, 522)), p[2] + 0.2); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    {/* Veirurnar */}
    <Agnir n={NV} litur="#7b66e6" ljos={0.1} f={(i, t, o) => stada(i, t, o)}><sphereGeometry args={[1, 40, 28]} /></Agnir>
    <Agnir n={NV} litur="#a79af7" ljos={0.12} f={(i, t, o) => stada(i, t, o)}><primitive object={g.ha} attach="geometry" /></Agnir>
    <Agnir n={NV} litur="#ff8a3c" ljos={0.18} f={(i, t, o) => stada(i, t, o)}><primitive object={g.na} attach="geometry" /></Agnir>
    {lyf && <Agnir n={NV} litur="#d9f25c" ljos={0.6} f={(i, t, o) => (T.current > 1 ? stada(i, t, o) : false)}><primitive object={g.lyf} attach="geometry" /></Agnir>}
    {lyf && <Agnir n={54} litur="#d9f25c" ljos={0.6} f={(i, t, o) => { o.position.set((slembi(i, 523) - 0.5) * 12 + 0.25 * Math.sin(t * 0.6 + i), lerp(4.5, TOPP + 0.8 + slembi(i, 524) * 2.7, mjuk(0, 1.4, T.current)) + 0.15 * Math.cos(t * 0.8 + i), slembi(i, 525) * 1.4 - 0.4); o.rotation.set(t * 0.5 + i, i, 0) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>}
    <Merki position={[-4.6, TOPP - 2.6, 0.4]} hlid={-90} texti="Sýkt fruma" flokkur="daufur" />
    <Merki position={[4.7, TOPP - 2.6, 0.4]} hlid={-90} texti={lyf ? 'Heil fruma' : 'Næsta fruma sýkist'} flokkur="daufur" />
    <Merki position={lyf ? [-1.6, TOPP + 1.45, 0.5] : [0.4, TOPP + 2.4, 0.4]} hlid={70} texti={lyf ? 'Veirurnar sitja fastar' : 'Nýjar veirur losna'} flokkur="lina fremst" />
  </group>
}

/* ---------- Fyrstu dagarnir: sýkingin breiðist um þekjuna ---------- */
const REITIR = (() => { const u: { x: number; y: number; d: number }[] = []; for (let r = -6; r <= 6; r++) for (let k = -9; k <= 9; k++) { const x = (k + (Math.abs(r) % 2) * 0.5) * 0.62, y = r * 0.537; if ((x / 4.9) ** 2 + (y / 3.05) ** 2 < 1) u.push({ x, y, d: 0 }) } u.forEach((q, i) => { q.d = Math.min(1, Math.hypot(q.x + 0.7, q.y - 0.2) / 5.2 + slembi(i, 526) * 0.16) }); return u })()
const DAGUR = 1.7, LOK = 6.6, BYRJUN = [3.5, 1.5]
/** Dagurinn sem reitur sýkist. Bylgjan er hröðust um annan dag og stöðvast um hálfum degi eftir að lyfið kemur. */
const smit = (d: number, lyf: boolean) => { const s = 0.35 + 2.7 * d ** 0.8, stopp = BYRJUN[lyf ? 1 : 0] + 0.35; return s > stopp && slembi(Math.round(d * 1e4), 527) < 0.93 ? 99 : s }
export function Dagarnir({ lyf }: Senueigindi) {
  const T = useRef(0), sl = useRef(lyf), [dagur, setDagur] = useState(0), dd = useRef(0), mjo = useThree((q) => q.size.width < q.size.height), litir = useMemo(() => ['#cf857c', '#a05cf0', '#4d3347'].map((x) => new THREE.Color(x)), [])
  const geo = useMemo(() => { const s = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; if (i) s.lineTo(Math.cos(a) * 0.29, Math.sin(a) * 0.29); else s.moveTo(Math.cos(a) * 0.29, Math.sin(a) * 0.29) } s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.07, bevelSegments: 4 }), p = g.attributes.position, m = g.attributes.normal, v = new THREE.Vector3()
    // Toppurinn fær skyggingu eins og púði svo hann glampi ekki allur í einu.
    for (let i = 0; i < p.count; i++) if (m.getZ(i) > 0.9) { v.set(p.getX(i) * 2.4, p.getY(i) * 2.4, 1).normalize(); m.setXYZ(i, v.x, v.y, v.z) } return g }, [])
  const nu = () => Math.min(LOK, T.current / DAGUR), byrjun = BYRJUN[lyf ? 1 : 0]
  useFrame((_, dt) => { if (sl.current !== lyf) { sl.current = lyf; T.current = 0 } T.current += Math.min(dt, 0.05); if (T.current > LOK * DAGUR + 2.5) T.current = 0; const d = Math.floor(nu()); if (d !== dd.current) { dd.current = d; setDagur(d) } })
  /** 0 heil, 1 sýkt, 2 skemmd. Skemmdar frumur endurnýjast í lokin. */
  const astand = (i: number) => { const s = smit(REITIR[i].d, lyf), t = nu(); return { a: mjuk(s, s + 0.3, t), b: mjuk(s + 1.3, s + 1.9, t), c: mjuk(5.2 + slembi(i, 528), 5.6 + slembi(i, 528), t) } }
  return <group position={mjo ? [0.3, 1.5, 0] : [0.95, 0.05, 0]} rotation={[-0.5, -0.1, 0]} scale={mjo ? 0.47 : 0.88}>
    <Agnir n={REITIR.length} litur="#fff" ljos={0.1} lita={(i, c) => { const { a, b, c: n } = astand(i); c.copy(litir[0]).lerp(litir[1], a).lerp(litir[2], b).lerp(litir[0], b * n) }} f={(i, t, o) => { const q = REITIR[i], { a, b, c } = astand(i); o.position.set(q.x, q.y, 0.18 * a * (1 - b) - 0.22 * b * (1 - c) + 0.012 * Math.sin(t * 1.6 + q.x * 2)); o.rotation.set((slembi(i, 534) - 0.5) * 0.34, (slembi(i, 535) - 0.5) * 0.34, 0) }}><primitive object={geo} attach="geometry" /></Agnir>
    <Agnir n={REITIR.length * 3} litur="#cbbcff" ljos={0.3} f={(i, t, o) => { const j = Math.floor(i / 3), q = REITIR[j], { a, b } = astand(j), k = a * (1 - b); if (k < 0.3) return false; const u = (slembi(i, 529) + t * 0.35) % 1, h = slembi(i, 530) * 6.283, stopp = nu() > byrjun + 0.35 ? 0.12 : 1; o.position.set(q.x + Math.cos(h) * u * 0.75 * stopp, q.y + Math.sin(h) * u * 0.75 * stopp, 0.62 + Math.sin(u * Math.PI) * 0.45 * stopp); o.scale.setScalar(k * Math.min(1, u * 6, stopp < 1 ? 1 : (1 - u) * 5)) }}><icosahedronGeometry args={[0.07, 1]} /></Agnir>
    <Agnir n={80} litur="#d9f25c" ljos={0.6} f={(i, t, o) => { const k = mjuk(byrjun - 0.05, byrjun + 0.35, nu()); if (k < 0.02) return false; const a = slembi(i, 531) * 6.283, r = Math.sqrt(slembi(i, 532)); o.position.set(Math.cos(a) * r * 4.7 + 0.12 * Math.sin(t + i), Math.sin(a) * r * 2.9, lerp(3.6, 0.75 + slembi(i, 533) * 0.7, k) + 0.08 * Math.sin(t * 1.3 + i)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(k) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>
    <Merki position={[-2.6, 3.05, 0.4]} hlid={90} texti={dagur ? `Dagur ${dagur} frá smiti` : 'Smit'} flokkur="fremst" />
    {dagur >= Math.floor(byrjun) && <Merki position={[3.2, -2.3, 0.7]} hlid={-60} texti={lyf ? 'Lyfið kemur þegar einkenni byrja' : dagur >= 3 ? 'Lyfið kemur tveimur dögum seinna' : ''} flokkur="lina" />}
  </group>
}
