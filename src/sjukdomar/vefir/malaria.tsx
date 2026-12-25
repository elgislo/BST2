import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { grein, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'
import { Madur, madurStad } from './sameiginlegt/Madur'
import { BOGI, Lag, type Leid } from './sameiginlegt/pipa'

/** fl: flugan. sp: sníkjudýr úr flugunni. li: fjölgun í lifur. sy: hlutfall sýktra blóðkorna. fe: sýkt korn festast. hi: hæð hitakasta. he: súrefnisskortur í heila. mi: miltað. net: flugnanet. mo: mótefni. */
const STIG = [
  { fl: 0, sp: 0, li: 0, sy: 0, fe: 0, hi: 0, he: 0, mi: 0, net: 0, mo: 0, merki: 'Blóðkornin renna frjáls', mad: '' },
  { fl: 1, sp: 1, li: 0.08, sy: 0, fe: 0, hi: 0, he: 0, mi: 0, net: 0, mo: 0, merki: 'Sníkjudýr úr munnvatni flugunnar', mad: 'Þau stefna í lifrina' },
  { fl: 0, sp: 0, li: 1, sy: 0.12, fe: 0, hi: 0, he: 0, mi: 0.1, net: 0, mo: 0, merki: 'Lifrarfruma full af sníkjudýrum', mad: 'Engin einkenni enn' },
  { fl: 0, sp: 0, li: 0, sy: 1, fe: 0.08, hi: 1, he: 0.1, mi: 0.8, net: 0, mo: 0, merki: 'Blóðkorn springa', mad: 'Hitinn rýkur upp' },
  { fl: 0, sp: 0, li: 0, sy: 1, fe: 1, hi: 1, he: 1, mi: 1, net: 0, mo: 0, merki: 'Sýkt korn stífla smáæðina', mad: 'Heilinn fær of lítið blóð' },
  { fl: 1, sp: 0, li: 0, sy: 0, fe: 0, hi: 0, he: 0, mi: 0, net: 1, mo: 0, merki: 'Flugan kemst ekki í gegn', mad: '' },
  { fl: 1, sp: 1, li: 0, sy: 0, fe: 0, hi: 0, he: 0, mi: 0, net: 0, mo: 1, merki: 'Mótefni stöðva sníkjudýrin', mad: 'Þau komast ekki í lifrina' },
]
type P3 = [number, number, number]
const X0 = -2.45, X1 = 2.3, YV = 0.12, R0 = 0.6, HUD = 1.52, NAL: P3 = [-0.42, YV + 0.5, 0.05], FR: P3 = [1.2, -1.42, -0.05], NS = 15, NM = 8, HR = 9, SPR = 0.7
const LEID: Leid = (u) => [lerp(X0, X1, u), YV, 0, 1]
/** Hvar sýktu kornin festast þegar æðin stíflast: staður eftir æðinni, horn og fjarlægð frá miðju. */
const FAST = Array.from({ length: NS }, (_, i) => ({ u: 0.3 + 0.5 * (i / NS) + 0.03 * Math.sin(i * 5), k: [0.1, 0.9, 0.5, 0.2, 0.78][i % 5], q: [0.72, 0.72, 0.15, 0.5, 0.5][i % 5] }))
/** Fluga af ættkvíslinni Anopheles. Hún hallar sér fram og afturbolurinn vísar upp. */
function useFluga() {
  return useMemo(() => {
    const f = (g: THREE.BufferGeometry) => { const h = g.index ? g.toNonIndexed() : g; h.deleteAttribute('uv'); return h }
    const bolur = mergeGeometries([f(new THREE.SphereGeometry(1, 30, 22).scale(0.2, 0.155, 0.14).rotateZ(-0.6)), f(new THREE.SphereGeometry(0.085, 22, 16).translate(0.23, -0.19, 0)), ...[1, -1].flatMap((s) => [f(new THREE.SphereGeometry(0.045, 16, 12).translate(0.255, -0.17, s * 0.06)), f(grein([[0.28, -0.22, s * 0.03], [0.42, -0.24, s * 0.08], [0.55, -0.34, s * 0.12]], 0.008, 0.003, 1))])])!
    const faetur = mergeGeometries([[0.12, 0.62], [0, 0.05], [-0.1, -0.62]].flatMap(([x, d], i) => [1, -1].map((s) => f(grein([[x, -0.08, s * 0.08], [x + d * 0.5, 0.2 - 0.08 * i, s * 0.3], [x + d * 0.95, -0.32, s * 0.42], [x + d * 1.15, -0.66, s * 0.46], [x + d * 1.35, -0.68, s * 0.5]], 0.018, 0.007, 1)))))!
    const vaengur = new THREE.Shape(); vaengur.moveTo(0, 0); vaengur.bezierCurveTo(0.2, 0.15, 0.7, 0.17, 0.86, 0.04); vaengur.bezierCurveTo(0.86, -0.08, 0.4, -0.13, 0, 0)
    return { bolur, faetur, vaengur: new THREE.ShapeGeometry(vaengur, 20), aftur: new THREE.SphereGeometry(1, 30, 22), rani: new THREE.CylinderGeometry(0.012, 0.007, 1, 10).translate(0, -0.5, 0) }
  }, [])
}
/** Fluga á húðinni, æð, lifrarfruma og líkaminn til hliðar með hitamæli. */
export function Hringrasin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), lf = useNet('liffaeri'), lk = useNet('likami'), fg = useFluga()
  const FL = useMjukt(a.fl, 0.7), SP = useMjukt(a.sp, 0.8), LI = useMjukt(a.li, 0.6), SY = useMjukt(a.sy, 0.5), FE = useMjukt(a.fe, 0.5), HI = useMjukt(a.hi, 0.6), HE = useMjukt(a.he, 0.5), MI = useMjukt(a.mi, 0.5), NE = useMjukt(a.net, 0.8), MO = useMjukt(a.mo, 0.8), T = useRef(0), F = useRef(0), C = useRef(0), hiti = useRef(37), fluga = useRef<THREE.Group>(null), rani = useRef<THREE.Mesh>(null), vaengir = useRef<(THREE.Mesh | null)[]>([]), aftur = useRef<THREE.Mesh>(null), net = useRef<THREE.Group>(null), poki = useRef<THREE.Mesh>(null), frum = useRef<THREE.Group>(null), sula = useRef<THREE.Mesh>(null), milta = useRef<THREE.Mesh>(null)
  const hud = useVef({ a: '#d8a488', b: '#a86c54', tid: 2.6, hryf: 0.04, gljai: 0.2, tvihlida: true }), vefur = useVef({ a: '#c87e70', b: '#8e4a42', tid: 2.2, hryf: 0.05, gljai: 0.25, tvihlida: true }), thel = useVef({ a: '#eca098', b: '#c4605c', tid: 5, hryf: 0.03, gljai: 0.7, tvihlida: true }), vodvi = useVef({ a: '#b04440', b: '#762024', tid: 5, hryf: 0.05, gljai: 0.4, tvihlida: true }), raud = useVef({ a: '#cc282e', b: '#8e1218', tid: 4, hryf: 0.01, gljai: 0.7 }), sykt = useVef({ a: '#a03040', b: '#581420', tid: 5, hryf: 0.03, gljai: 0.5 }), snik = useVef({ a: '#6a92e4', b: '#2c4c9c', tid: 5, hryf: 0.03, gljai: 0.5 }), lifur = useVef({ a: '#a05440', b: '#6c3024', tid: 4, hryf: 0.04, gljai: 0.4 }), kj = useVef({ a: '#7a5ac0', b: '#46307c', tid: 5, hryf: 0.03 }), fl = useVef({ a: '#6a4c34', b: '#2e2018', tid: 7, hryf: 0.03, gljai: 0.4 }), mann = useVef({ a: '#9a868e', b: '#746068', tid: 1.2, hryf: 0.01, gljai: 0.3, brun: 0.5, gegn: 0.3 })
  const M = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.35, ...x }); return { vaengur: m('#c8d4e0', { transparent: true, opacity: 0.38, side: THREE.DoubleSide, roughness: 0.2, depthWrite: false }), aftur: m('#7a2a24', { emissive: '#400a08', emissiveIntensity: 0.4 }), rani: m('#3a2418'), net: m('#c8d8d0', { roughness: 0.7, clearcoat: 0 }), poki: m('#8ea8e0', { transparent: true, opacity: 0.22, depthWrite: false }), mot: m('#f0c860', { emissive: '#a07010', emissiveIntensity: 0.35 }), kristall: m('#4a2a12'), gler: m('#c8dcec', { transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false }), sula: m('#d8303a', { emissive: '#80101a', emissiveIntensity: 0.3 }), strik: m('#ffd060', { emissive: '#a07010', emissiveIntensity: 0.5 }), heili: m('#e88070'), lif: m('#b45048'), milta: m('#8a3a6a') } }, [])
  const G = useMemo(() => {
    const hrein = (g: THREE.BufferGeometry) => { const h = g.index ? g.toNonIndexed() : g.clone(), q = new THREE.BufferGeometry(), p = h.attributes.position; const P = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) P.set([p.getX(i), p.getY(i), p.getZ(i)], i * 3); q.setAttribute('position', new THREE.BufferAttribute(P, 3)); q.computeVertexNormals(); return q }
    const korn = bf.raudkorn_ein, p = korn.attributes.position, hnudar = Array.from({ length: 46 }, (_, i) => { const j = Math.floor(slembi(i, 1) * p.count); return hrein(new THREE.SphereGeometry(0.075, 7, 5).translate(p.getX(j), p.getY(j), p.getZ(j))) }), slett = korn.clone(); Object.keys(slett.attributes).forEach((n) => { if (n !== 'position' && n !== 'normal') slett.deleteAttribute(n) })
    const lina = (x0: number, y0: number, x1: number, y1: number) => { const l = Math.hypot(x1 - x0, y1 - y0), g = new THREE.CylinderGeometry(0.0085, 0.0085, l, 5, 1); g.rotateZ(Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2); return g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0) }
    const mot = mergeGeometries([new THREE.CapsuleGeometry(0.018, 0.09, 4, 8).translate(0, -0.05, 0), ...[1, -1].map((k) => new THREE.CapsuleGeometry(0.018, 0.07, 4, 8).rotateZ(-k * 0.75).translate(k * 0.04, 0.035, 0))])
    return { kula: new THREE.SphereGeometry(1, 22, 16), hnudott: mergeGeometries([hrein(slett), ...hnudar])!, spor: new THREE.CapsuleGeometry(0.014, 0.1, 4, 8).rotateZ(Math.PI / 2), hringur: new THREE.TorusGeometry(0.4, 0.11, 10, 28), fruma: new THREE.SphereGeometry(1, 44, 30), net: mergeGeometries([...Array.from({ length: 31 }, (_, i) => lina(-2.25 + i * 0.15, -0.6, -2.25 + i * 0.15, 0.6)), ...Array.from({ length: 9 }, (_, i) => lina(-2.25, -0.6 + i * 0.15, 2.25, -0.6 + i * 0.15))]), mot, sula: new THREE.CylinderGeometry(0.062, 0.062, 1, 20).translate(0, 0.5, 0), kristall: new THREE.BoxGeometry(0.03, 0.07, 0.03), nef: new THREE.CylinderGeometry(0.02, 0.02, 1, 8) }
  }, [bf])
  const L = useMemo(() => ({ upp: ['#f0a888', '#c05a4c', '#a04c7c'].map((c) => new THREE.Color(c)), gra: new THREE.Color('#4c4668'), roda: new THREE.Color('#d8584c'), hud: new THREE.Color('#9a868e'), ljos: new THREE.Color('#88b0ff') }), [])
  const SM = madurStad(sima, 4.2, 0.05)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current; F.current += dt * lerp(0.13, 0.022, FE.current); C.current = (C.current + dt / HR) % 1
    const c = C.current, bylgja = c > 0.55 ? mjuk(SPR, SPR + 0.09, c) : 1 - mjuk(0.02, 0.3, c); hiti.current = 37 + HI.current * (0.3 + 3.1 * bylgja)
    if (sula.current) { sula.current.scale.y = 2.6 * ((hiti.current - 34.5) / 6.5) }
    if (fluga.current) { const k = FL.current; fluga.current.visible = k > 0.12; fluga.current.position.set(-0.86 - 1.6 * (1 - k), lerp(3.6, HUD + 0.7, mjuk(0, 1, k)) + 0.38 * NE.current + 0.012 * Math.sin(t * 5), 0.05); fluga.current.rotation.z = 0.02 * Math.sin(t * 3) + 0.12 * NE.current; fluga.current.scale.setScalar(Math.max(0.01, k)) }
    if (rani.current) rani.current.scale.y = lerp(1.32, 0.42, NE.current)
    if (aftur.current) { const f = 1 + 0.35 * (1 - NE.current) * FL.current * (0.6 + 0.4 * Math.sin(t * 0.8)); aftur.current.scale.set(0.37, 0.085 * f, 0.085 * f) }
    vaengir.current.forEach((o, i) => { if (o) o.rotation.x = (i ? 1 : -1) * (0.45 + 0.5 * (1 - mjuk(0.85, 1, FL.current)) * Math.sin(t * 60) + 0.05 * Math.sin(t * 7)) })
    if (net.current) { net.current.visible = NE.current > 0.02; net.current.scale.setScalar(Math.max(0.01, NE.current)); net.current.position.y = HUD + 0.42 + 0.02 * Math.sin(t) }
    if (poki.current && frum.current) { const v = mjuk(0, SPR - 0.06, c) * LI.current, b = mjuk(SPR, SPR + 0.05, c) * (1 - mjuk(0.93, 1, c)) * mjuk(0.3, 0.8, LI.current), k = 0.12 + 0.88 * v; poki.current.visible = LI.current > 0.02; poki.current.scale.set(0.56 * k, 0.36 * k, 0.3 * k).multiplyScalar(1 - b); frum.current.scale.setScalar(1 + 0.06 * v - 0.12 * b) }
    M.heili.color.copy(L.upp[0]).lerp(L.gra, HE.current * 0.95); M.heili.emissive.copy(L.upp[0]); M.heili.emissiveIntensity = 0.22 * (1 - HE.current)
    M.lif.emissive.copy(L.ljos); M.lif.emissiveIntensity = Math.max(SP.current * (1 - MO.current), LI.current) * (0.22 + 0.12 * Math.sin(t * 4)); M.milta.emissive.copy(L.upp[2]); M.milta.emissiveIntensity = 0.3
    if (milta.current) { const k = 1 + 0.55 * MI.current; milta.current.scale.setScalar(k); milta.current.position.set(0.85 * (1 - k), 2.37 * (1 - k), 0.05 * (1 - k)) }
    mann.color.copy(L.hud).lerp(L.roda, 0.75 * HI.current * bylgja)
  })
  const l = () => 0, iAed = (u: number, k: number, q: number, o: THREE.Object3D) => { const w = BOGI(k), r = R0 * q; o.position.set(lerp(X0 + 0.1, X1 - 0.1, u), YV + Math.sin(w) * r, Math.cos(w) * r + 0.12) }, jadar = (u: number) => Math.min(1, u * 14, (1 - u) * 14)
  /** Sýkt blóðkorn: rennur með blóðinu þar til það festist við vegginn. */
  const syktStad = (i: number, o: THREE.Object3D) => { const f = FAST[i], g = FE.current * (i % 1 === 0 ? 1 : 0), u = (slembi(i, 2) + F.current * (0.7 + 0.3 * slembi(i, 3))) % 1, st = mjuk(i * 0.04, i * 0.04 + 0.35, g); iAed(lerp(u, f.u, st), lerp(slembi(i, 4), f.k, st), lerp(0.7 * Math.sqrt(slembi(i, 5)), f.q, st), o); return lerp(jadar(u), 1, st) }
  const sprengt = (i: number) => { const c = C.current - 0.03 * slembi(i, 6); return mjuk(SPR, SPR + 0.03, c) * (1 - mjuk(0.9, 0.99, c)) * (1 - 0.65 * FE.current * (i % 3 ? 1 : 0)) }
  const synd = (i: number) => mjuk(i / NS - 0.03, i / NS + 0.07, SY.current), V = useMemo(() => new THREE.Vector3(), [])
  const virk = stig || s
  return <group position={sima ? [-0.12, 2.25, 0] : [-0.25, 0, 0]} scale={sima ? 0.68 : 1}>
    <group rotation={[0.12, 0.08, 0]}>
      <Jardlag x0={X0} x1={X1} dypt={1.5} n={60} topp={(x, z) => HUD + 0.03 * Math.sin(x * 4 + z * 3) + 0.02 * Math.sin(x * 9)} botn={() => 1.2} efni={hud} lykill={l} /><Jardlag x0={X0} x1={X1} dypt={1.5} n={60} topp={() => 1.21} botn={() => YV + R0 + 0.12} efni={vefur} lykill={l} />
      <Lag n={70} m={40} inn={() => R0} ut={() => R0 + 0.05} efni={thel} lykill={l} leid={LEID} /><Lag n={50} m={30} inn={() => R0 + 0.05} ut={() => R0 + 0.14} efni={vodvi} lykill={l} leid={LEID} />
      <Eintok n={50} geo={bf.raudkorn_ein} efni={raud} f={(i, o, t) => { const u = (slembi(i, 7) + F.current * (0.8 + 0.4 * slembi(i, 8))) % 1; if (slembi(i, 9) < 0.5 * FE.current + 0.2 * SY.current) return false; iAed(u, slembi(i, 10), 0.74 * Math.sqrt(slembi(i, 11)), o); o.rotation.set(t * 0.7 + i, i * 2, t * 0.4); o.scale.setScalar(0.12 * jadar(u)) }} />
      {/* Sýkt blóðkorn með sníkjudýri sem vex, skiptir sér og sprengir kornið */}
      <Eintok n={NS} geo={G.hnudott} efni={sykt} f={(i, o, t) => { const v = synd(i); if (v < 0.03) return false; const k = syktStad(i, o), e = sprengt(i); if (e > 0.97) return false; o.rotation.set(1.2 + 0.4 * Math.sin(i), i * 2 + t * 0.15 * (1 - FE.current), 0.3 * Math.sin(t * 0.5 + i)); o.scale.setScalar(0.155 * v * k * (1 + 0.35 * mjuk(0, 0.5, e)) * (1 - mjuk(0.5, 1, e))) }} />
      <Eintok n={NS} geo={G.hringur} efni={snik} f={(i, o, t) => { const v = synd(i) * (1 - mjuk(0.3, 0.45, C.current)); if (v < 0.03) return false; const k = syktStad(i, o); o.position.z += 0.12; o.rotation.z = t * 0.3 + i; o.scale.setScalar(0.15 * v * k) }} />
      <Eintok n={NS * NM} geo={G.kula} efni={snik} f={(i, o) => {
        const n = Math.floor(i / NM), j = i % NM, v = synd(n) * mjuk(0.32, 0.6, C.current); if (v < 0.03) return false; const k = syktStad(n, o), e = sprengt(n), w = j * 2.4 + n, r = 0.075 * Math.sqrt((j + 0.3) / NM) + 0.34 * mjuk(0.3, 1, e) * (0.5 + 0.5 * slembi(i, 12)), burt = e > 0.5 ? 1 - mjuk(SPR + 0.1, SPR + 0.2, C.current) : 1
        o.position.x += Math.cos(w) * r + 0.1 * mjuk(0.5, 1, e); o.position.y = Math.max(YV - R0 * 0.9, Math.min(YV + R0 * 0.9, o.position.y + Math.sin(w) * r)); o.position.z += 0.14; o.scale.setScalar(0.034 * v * k * burt)
      }} />
      <Eintok n={NS * 3} geo={G.kristall} efni={M.kristall} f={(i, o, t) => { const n = Math.floor(i / 3), v = synd(n) * mjuk(0.2, 0.5, C.current); if (v < 0.05) return false; const k = syktStad(n, o), e = sprengt(n), w = i * 2.1; o.position.x += Math.cos(w) * (0.03 + 0.3 * e); o.position.y = Math.max(YV - R0 * 0.9, Math.min(YV + R0 * 0.9, o.position.y + Math.sin(w) * (0.03 + 0.25 * e))); o.position.z += 0.17; o.rotation.set(i + t * e, i * 2, i); o.scale.setScalar(v * k * (1 - mjuk(0.93, 1, C.current))) }} />
      {/* Sníkjudýr úr flugunni: niður ranann, eftir æðinni og inn í lifrarfrumu */}
      <Eintok n={34} geo={G.spor} efni={snik} f={(i, o, t) => {
        if (slembi(i, 13) > SP.current) return false; const q = (slembi(i, 14) + t * 0.075) % 1, mo = MO.current, w = i * 2.4
        const x1 = lerp(FR[0] - 0.5 + 0.9 * slembi(i, 15), lerp(-0.2, 1.7, slembi(i, 15)), mo), y1 = YV + 0.35 * Math.sin(w) * R0
        if (q < 0.45) { const p = mjuk(0, 0.45, q); o.position.set(lerp(NAL[0], x1, p), lerp(NAL[1], y1, mjuk(0, 0.3, q)), 0.32); o.rotation.z = -0.5 * (1 - p) + 0.25 * Math.sin(t * 5 + i) }
        else { const p = mjuk(0.45, 0.95, q) * (1 - mo); o.position.set(lerp(x1, FR[0] + 0.3 * Math.cos(w), p), lerp(y1, FR[1] + 0.2 * Math.sin(w), p), lerp(0.32, 0.4, p)); o.rotation.z = lerp(0.25 * Math.sin(t * 5 + i), -1.4, Math.sin(Math.PI * p)) }
        o.scale.setScalar(Math.min(1, q * 20, (1 - q) * 8) * 1.15)
      }} />
      <Eintok n={102} geo={G.mot} efni={M.mot} f={(i, o, t) => {
        if (slembi(i, 16) > MO.current) return false
        if (i < 68) { const n = i % 34, q = (slembi(n, 14) + t * 0.075) % 1, w = n * 2.4, k = mjuk(0.14, 0.34, q), x1 = lerp(-0.2, 1.7, slembi(n, 15)), y1 = YV + 0.35 * Math.sin(w) * R0, p = mjuk(0, 0.45, q), h = i < 34 ? 1 : -1; o.position.set(lerp(NAL[0], x1, p) + h * 0.03, lerp(NAL[1], y1, mjuk(0, 0.3, q)) + h * lerp(0.4, 0.09, k), 0.34); o.rotation.z = h > 0 ? Math.PI : 0; o.scale.setScalar(k * Math.min(1, (1 - q) * 8) * 0.95) } else { const u = (slembi(i, 17) + t * 0.05) % 1; iAed(u, slembi(i, 18), 0.8 * Math.sqrt(slembi(i, 19)), o); o.position.z += 0.18; o.rotation.set(0, 0, t * 0.6 + i); o.scale.setScalar(jadar(u) * 0.85) }
      }} />
      {/* Lifrarfrumur undir æðinni */}
      {[[-1.72, 0.68], [-0.3, 0.68]].map(([x, r], i) => <group key={i} position={[x, FR[1], -0.12]}><mesh geometry={G.fruma} material={lifur} scale={[r, 0.5, 0.42]} raycast={() => null} /><mesh geometry={G.kula} material={kj} position={[0.12, 0.05, 0.38]} scale={[0.15, 0.14, 0.08]} raycast={() => null} /></group>)}
      <group ref={frum} position={[FR[0], FR[1], -0.12]}><mesh geometry={G.fruma} material={lifur} scale={[0.76, 0.54, 0.42]} raycast={() => null} /><mesh geometry={G.kula} material={kj} position={[-0.56, 0.12, 0.28]} scale={[0.12, 0.12, 0.08]} raycast={() => null} /></group>
      <mesh ref={poki} geometry={G.fruma} material={M.poki} position={[FR[0] + 0.08, FR[1], 0.24]} renderOrder={5} raycast={() => null} />
      <Eintok n={150} geo={G.kula} efni={snik} f={(i, o) => {
        const c = C.current, v = mjuk(0.02 + 0.55 * (i / 150), 0.12 + 0.55 * (i / 150), c) * LI.current; if (v < 0.04) return false; const w = i * 2.39996, q = Math.sqrt((i + 0.5) / 150), ut = mjuk(0.3, 0.8, LI.current) * mjuk(SPR, 0.93, c - 0.05 * slembi(i, 20)), x = FR[0] + 0.08 + Math.cos(w) * 0.5 * q, y = FR[1] + Math.sin(w) * 0.31 * q
        o.position.set(lerp(x, lerp(0.3, 2.1, slembi(i, 21)), ut), lerp(y, YV + 0.7 * R0 * (slembi(i, 22) - 0.5), ut), 0.36 + 0.14 * Math.sqrt(1 - q * q) + 0.05 * Math.sin(ut * Math.PI)); o.scale.setScalar(0.036 * v * (1 - mjuk(0.94, 1, c)))
      }} />
      {/* Flugan */}
      <group ref={fluga} visible={false}><group scale={1}><mesh geometry={fg.bolur} material={fl} raycast={() => null} /><mesh geometry={fg.faetur} material={fl} raycast={() => null} />
        <mesh ref={aftur} geometry={fg.aftur} material={M.aftur} position={[-0.42, 0.26, 0]} rotation={[0, 0, -0.62]} raycast={() => null} />
        {[1, -1].map((m, i) => <mesh key={m} ref={(o) => { vaengir.current[i] = o }} geometry={fg.vaengur} material={M.vaengur} position={[-0.02, 0.13, m * 0.06]} rotation={[m * 0.45, 0, 2.62]} raycast={() => null} />)}
        <mesh ref={rani} geometry={fg.rani} material={M.rani} position={[0.27, -0.24, 0]} rotation={[0, 0, 0.13]} raycast={() => null} /></group></group>
      <group ref={net} visible={false} rotation={[-0.95, 0, 0]} position={[-0.05, HUD + 0.42, 0]}><mesh geometry={G.net} material={M.net} raycast={() => null} /></group>
    </group>
    {/* Hitamælir. Strikið er við 37 gráður. */}
    <group position={[2.74, 0, 0.2]}>
      <mesh position={[0, -0.25, 0]} material={M.gler} renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.1, 2.6, 8, 24]} /></mesh><mesh position={[0, -1.62, 0]} material={M.sula} raycast={() => null}><sphereGeometry args={[0.13, 24, 18]} /></mesh>
      <mesh ref={sula} geometry={G.sula} material={M.sula} position={[0, -1.55, 0]} raycast={() => null} />
      <mesh position={[0, -1.55 + (2.6 * 2.5) / 6.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.strik} raycast={() => null}><torusGeometry args={[0.115, 0.014, 8, 32]} /></mesh>
    </group>
    <group position={SM.p} rotation={[0, sima ? 0 : -0.22, 0]} scale={SM.k}><Madur efni={mann} />
      <mesh geometry={lf.heili} material={M.heili} raycast={() => null} /><mesh geometry={lk.lifur} material={M.lif} raycast={() => null} /><mesh ref={milta} geometry={lk.milta} material={M.milta} raycast={() => null} />
    </group>
    <Merki position={a.net ? [0.75, HUD + 0.95, 0.6] : a.li > 0.5 ? [FR[0] - (sima ? 0.95 : 0.1), FR[1] - (sima ? 0.86 : 0.72), 0.6] : a.sp && !a.mo ? [0.95, HUD + 0.55, 0.6] : [0.45, YV + 0.98, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    <Merki position={[2.74, -1.98, 0.3]} texti="Líkamshiti" flokkur="daufur" /><Merki position={[2.74, -1.55 + (2.6 * 2.5) / 6.5, 0.3]} hlid={sima ? 0 : -22} texti="37°" flokkur={sima ? 'daufur' : 'lina daufur'} />
    {a.li < 0.5 && <Merki position={[-1.05, FR[1] - 0.68, 0.5]} texti="Lifrarfrumur" flokkur="daufur" />}<Merki position={[-1.9, YV - 0.02, 0.9]} texti={a.he > 0.5 ? 'Smáæð í heila' : 'Blóð'} flokkur="daufur" />
    {a.mad && <Merki position={SM.a(sima ? 0.35 : 0, a.he > 0.5 ? 2.55 : 0.55)} hlid={sima ? 46 : 0} flokkur={sima ? 'lina' : ''} texti={a.mad} />}
  </group>
}
