import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { L, lerp, Mast, Passa, useMjukt, useNet, useVef } from './grunnur'

/* Leikurinn Krossbinding: vakar eru dregnir að mastfrumu og kveikja á henni þegar sami vakinn grípur í tvö IgE. */
type Teg = 'birki' | 'ambrosia' | 'maur' | 'hneta' | 'hratt' | 'bakad'
type Utkoma = 'kross' | 'einn' | 'rangt' | 'bakad' | 'upptekid'
const NOFN: Record<Teg, string> = { birki: 'Birki', ambrosia: 'Ambrósía', maur: 'Rykmaur', hneta: 'Jarðhneta', hratt: 'Hrátt epli', bakad: 'Bakað epli' }
const PASSAR = (k: Teg) => k === 'birki' || k === 'hratt'
const MARK = 3
interface Bord { n: string; t: string; x: string; vakar: Teg[]; por: number; sveifla: boolean; lok: string; b?: string; r?: string[] }
export const BORD: Bord[] = [
  { n: 'Rétti vakinn', t: 'Hvaða vaki passar?', x: 'IgE á þessari mastfrumu þekkir aðeins einn vaka. Dragðu vakana að frumunni og finndu hann.', vakar: ['birki', 'maur', 'ambrosia', 'birki', 'hneta', 'birki', 'maur', 'ambrosia'], por: 4, sveifla: false, lok: 'IgE þekkir lögunina á birkivakanum. Hinir vakarnir rákust á það en festust ekki. Önnur fruma með annað IgE hefði svarað þeim.', b: 'Ja 613' },
  { n: 'Tvö í einu', t: 'Hittu á milli tveggja', x: 'Nú reka viðtakarnir um himnuna. Slepptu birkivakanum á milli tveggja IgE þegar þau eru nógu nálægt hvort öðru. Þá birtist grænn hringur.', vakar: ['birki', 'birki', 'hneta', 'birki', 'birki', 'maur', 'birki', 'birki'], por: 3, sveifla: true, lok: 'Eitt IgE dugar ekki. Vakinn þarf að draga tvo viðtaka saman og þá fyrst fer boð inn í frumuna.', b: 'Ja 613' },
  { n: 'Tvífarinn', t: 'Hver líkist birki?', x: 'Fruman er með sama IgE gegn birki, en nú er ekkert birki á ferðinni. Getur eitthvað annað kveikt á henni?', vakar: ['bakad', 'hratt', 'hneta', 'hratt', 'bakad', 'ambrosia', 'hratt', 'bakad'], por: 4, sveifla: false, lok: 'Eplavakinn er svo líkur birkivakanum að sama IgE grípur í báða. Hitinn eyðileggur formið, svo bakað epli rennur af.', r: ['ahammer17', 'bohle06'] },
]
const SVAR = (u: Utkoma, k: Teg): [boolean, string] => u === 'kross' ? [true, 'Krossbinding! Tvö IgE halda í sama vakann.'] : u === 'einn' ? [false, 'Vakinn náði bara í eitt IgE. Ekkert boð fer inn. Bíddu eftir græna hringnum.'] : u === 'bakad' ? [false, 'Bakað epli rennur af. IgE finnur ekki formið sem það þekkir.'] : u === 'upptekid' ? [false, 'Þetta par er þegar tengt. Reyndu annars staðar.'] : [false, `${NOFN[k]} passar ekki í þetta IgE.`]

/* ---------- Rúmfræði ---------- */
/** R er himnan, S stærð IgE, HORN hornið frá viðtaka að hliðararmi hans og RS fjarlægð bindistaðarins frá miðju. */
const R = 1.9, S = 0.2, HORN = 0.4436, RS = 2.7, SAMAN = 0.55, NAER = 0.7
const midja = (i: number, n: number) => (i / n) * 6.2832 + (n === 4 ? 0.7854 : 1.5708)
const REITIR: [number, number][] = [[-4.55, 2.75], [4.55, 2.75], [-4.75, 0.95], [4.75, 0.95], [-4.75, -0.95], [4.75, -0.95], [-4.55, -2.75], [4.55, -2.75]]
const vik = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
const Z = new THREE.Vector3(0, 0, 1), HALF = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI)
interface Hlutur { k: Teg; hv: 'flot' | 'dreg' | 'flug' | 'einn' | 'fast' | 'snyr'; p: THREE.Vector3; fra: THREE.Vector3; t: number; bid: number; par: number; hlid: 1 | -1; hd: number; m: number }
interface Par { h: number; tengt: boolean; fratekid: boolean }
/** Hnapparnir í spjaldinu senda vaka af stað hér í gegn, svo hægt sé að spila án þess að draga. */
const BRU: { senda: ((k: Teg) => void) | null } = { senda: null }

/** Teiknað prótein með eigin lögun fyrir vaka sem passa ekki. */
const klumpur = (f: number) => { const g = new THREE.IcosahedronGeometry(0.29, 14), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); v.multiplyScalar(1 + 0.2 * Math.sin(n.x * 4 + f) * Math.cos(n.y * 3.4 + f * 2) + 0.09 * Math.sin(n.z * 9 + f * 3) * Math.sin(n.x * 8 + f)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }
const eplaform = (bakad: boolean) => {
  const u: THREE.Vector2[] = [], n = 48
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI, d = 0.42 * (1 - 0.34 * Math.exp(-((a / 0.42) ** 2)) - 0.16 * Math.exp(-(((Math.PI - a) / 0.35) ** 2))); u.push(new THREE.Vector2(Math.max(0, Math.sin(a) * d * 1.04), Math.cos(a) * d * (bakad ? 0.78 : 0.98))) }
  const g = new THREE.LatheGeometry(u.reverse(), 64), p = g.attributes.position
  if (bakad) for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = Math.atan2(z, x), k = 1 + 0.035 * Math.sin(q * 11 + y * 9) + 0.03 * Math.sin(q * 5 - y * 14); p.setXYZ(i, x * k, y, z * k) }
  g.computeVertexNormals(); return g
}
function Stilkur() { const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.24, 0], [0.02, 0.36, 0], [0.08, 0.5, 0]].map((q) => new THREE.Vector3(...(q as [number, number, number])))), 16, 0.022, 10), []); return <mesh geometry={g} raycast={() => null}><meshPhysicalMaterial color="#5a3a20" roughness={0.8} /></mesh> }

/** Hluturinn sem svífur um. Við snertingu hverfur hann og próteinið úr honum kemur í ljós. */
function Vaki({ h, gripa, efni }: { h: Hlutur; gripa: (h: Hlutur, e: ThreeEvent<PointerEvent>) => void; efni: ReturnType<typeof useEfni> }) {
  const r = useRef<THREE.Group>(null), hl = useRef<THREE.Group>(null), pr = useRef<THREE.Group>(null), sd = useMemo(() => Math.random() * 6, []), gl = useThree((s) => s.gl.domElement)
  useFrame(({ clock }) => {
    const e = clock.elapsedTime
    r.current?.position.copy(h.p)
    if (hl.current) { hl.current.scale.setScalar(Math.max(0.001, 1 - h.m)); hl.current.visible = h.m < 0.98; hl.current.rotation.set(0.25 * Math.sin(e * 0.5 + sd), h.k === 'hratt' || h.k === 'bakad' ? 0.5 * Math.sin(e * 0.4 + sd) : e * 0.25 + sd, 0.12 * Math.sin(e * 0.6 + sd)) }
    if (pr.current) { pr.current.scale.setScalar(Math.max(0.001, h.m)); pr.current.visible = h.m > 0.02; pr.current.rotation.set(0, h.hv === 'fast' ? 0 : e * 0.5, h.hv === 'fast' || h.hv === 'einn' ? Math.atan2(h.p.y, h.p.x) - Math.PI / 2 : 0) }
  })
  return <group ref={r}><group ref={hl}>{efni.hlutur[h.k]}</group><group ref={pr}>{efni.protein[h.k]}</group>
    <mesh onPointerDown={(e) => gripa(h, e)} onPointerOver={() => { gl.style.cursor = h.hv === 'flot' || h.hv === 'snyr' ? 'grab' : '' }} onPointerOut={() => { gl.style.cursor = '' }}><sphereGeometry args={[0.78, 16, 12]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>
    <Merki position={[0, -0.72, 0]} texti={NOFN[h.k]} flokkur="daufur i-leik" breyta={(e) => { e.style.opacity = h.hv === 'fast' || h.hv === 'einn' ? '0' : '1' }} /></group>
}
function useEfni() {
  const g = useNet('ofnaemi'), N = (geo: THREE.BufferGeometry, m: THREE.Material, s: number, r?: [number, number, number]) => <mesh geometry={geo} material={m} scale={s} rotation={r} raycast={() => null} />
  const bi = useVef({ a: '#e8c25a', b: '#a87a24', tid: 5, hryf: 0.02, gljai: 0.3 }), am = useVef({ a: '#c4cf6c', b: '#78822c', tid: 5, hryf: 0.02, gljai: 0.3 }), ma = useVef({ a: '#e6d2b4', b: '#a5805a', tid: 4, hryf: 0.02, gljai: 0.6 }), hn = useVef({ a: '#d9a566', b: '#94622e', tid: 5, hryf: 0.03 }), eh = useVef({ a: '#d8323a', b: '#a8c44a', tid: 2.2, hryf: 0.006, gljai: 1 }), eb = useVef({ a: '#b0702e', b: '#6a3a16', tid: 4, hryf: 0.02, gljai: 0.7 })
  const pb = useVef({ a: '#f4bd45', b: '#a8741c', tid: 1.4, hryf: 0.06 }), pe = useVef({ a: '#a8d468', b: '#5a8a2c', tid: 1.4, hryf: 0.06 }), pi = useVef({ a: '#ff6a4a', b: '#c23420', tid: 1.4, hryf: 0.06 }), pa = useVef({ a: '#cfd86a', b: '#7f8a30', tid: 6, hryf: 0.03 }), pm = useVef({ a: '#d8b48c', b: '#8a6440', tid: 6, hryf: 0.03 }), ph = useVef({ a: '#d08a4a', b: '#8a5222', tid: 6, hryf: 0.03 })
  return useMemo(() => {
    const kl = [klumpur(1), klumpur(2.6), klumpur(4.3)], ep = eplaform(false), ba = eplaform(true)
    const hlutur: Record<Teg, ReactNode> = { birki: N(g.frjo_birki, bi, 0.42), ambrosia: N(g.frjo_ambrosia, am, 0.42), maur: N(g.rykmaur, ma, 0.34, [0.5, 0, 0]), hneta: N(g.hneta, hn, 0.4, [0, 0, 0.5]), hratt: <>{N(ep, eh, 1)}<Stilkur /></>, bakad: <>{N(ba, eb, 1)}<Stilkur /></> }
    const protein: Record<Teg, ReactNode> = { birki: <>{N(g.birki, pb, 0.2)}{N(g.birki_epi, pi, 0.2)}</>, hratt: <>{N(g.epli, pe, 0.2)}{N(g.epli_epi, pi, 0.2)}</>, bakad: N(g.epli_sodid, pe, 0.11), ambrosia: N(kl[0], pa, 1), maur: N(kl[1], pm, 1), hneta: N(kl[2], ph, 1) }
    return { hlutur, protein }
  }, [g])
}

function Sena({ bord, buid, onSvar }: { bord: number; buid: boolean; onSvar: (u: Utkoma, k: Teg) => void }) {
  const B = BORD[bord], o = useNet('ofnaemi'), efni = useEfni(), rot = useRef<THREE.Group>(null), { camera, gl, controls } = useThree(), losun = useMjukt(buid ? 1 : 0, 0.8), svar = useRef(onSvar); svar.current = onSvar
  const lokid = useRef(buid); lokid.current = buid
  const hlutir = useMemo<Hlutur[]>(() => B.vakar.map((k) => [Math.random(), k] as const).sort((a, b) => a[0] - b[0]).map(([, k], i) => { const p = new THREE.Vector3(...REITIR[i], 0.5); return { k, hv: 'flot', p, fra: p.clone(), t: 0, bid: 0.3, par: -1, hlid: 1, hd: 0, m: 0 } }), [B])
  const por = useMemo<Par[]>(() => Array.from({ length: B.por }, () => ({ h: 0.62, tengt: false, fratekid: false })), [B])
  const igThung = useMemo(() => mergeGeometries([o.ige_thung]), [o]), geisli = useMemo(() => new THREE.Raycaster(), [])
  /** Skjápunktur færður á leikflötinn. */
  const aFlot = (x: number, y: number, ut: THREE.Vector3) => {
    const k = gl.domElement.getBoundingClientRect(), G = rot.current; if (!G) return
    geisli.setFromCamera(new THREE.Vector2(((x - k.left) / k.width) * 2 - 1, 1 - ((y - k.top) / k.height) * 2), camera)
    const inv = G.matrixWorld.clone().invert(), a = geisli.ray.clone().applyMatrix4(inv), s = (0.5 - a.origin.z) / a.direction.z
    ut.copy(a.origin).addScaledVector(a.direction, s); ut.x = THREE.MathUtils.clamp(ut.x, -5.6, 5.6); ut.y = THREE.MathUtils.clamp(ut.y, -4.4, 4.4); ut.z = 0.5
  }
  const fljuga = (h: Hlutur, par: number, hd: number, bid: number) => { h.hv = 'flug'; h.t = 0; h.bid = bid; h.fra.copy(h.p); h.par = par; h.hd = hd; h.hlid = hd < 0 ? -1 : 1; por[par].fratekid = true }
  const snua = (h: Hlutur) => { if (h.par >= 0 && !por[h.par].tengt) por[h.par].fratekid = false; h.par = -1; h.hv = 'snyr'; h.t = 0; h.fra.copy(h.p) }
  const sleppa = (h: Hlutur) => {
    if (Math.hypot(h.p.x, h.p.y) > 4.05) return snua(h)
    const a = Math.atan2(h.p.y, h.p.x), rada = por.map((q, i) => ({ q, i, d: vik(a, midja(i, B.por)) })).sort((x, y) => Math.abs(x.d) - Math.abs(y.d)), v = B.sveifla ? rada[0] : rada.find((x) => !x.q.tengt && !x.q.fratekid)
    if (!v || v.q.tengt || v.q.fratekid) { svar.current('upptekid', h.k); return snua(h) }
    fljuga(h, v.i, B.sveifla ? v.d : 0, 0.2)
  }
  const gripa = (h: Hlutur, e: ThreeEvent<PointerEvent>) => {
    if (lokid.current || (h.hv !== 'flot' && h.hv !== 'snyr')) return
    e.stopPropagation(); const id = e.pointerId, c = controls as unknown as { enabled: boolean } | null; if (c) c.enabled = false
    h.hv = 'dreg'; gl.domElement.style.cursor = 'grabbing'
    const f = (q: PointerEvent) => { if (q.pointerId === id && h.hv === 'dreg') aFlot(q.clientX, q.clientY, h.p) }
    const u = (q: PointerEvent) => { if (q.pointerId !== id) return; haetta.current?.(); if (h.hv === 'dreg') { if (q.type === 'pointerup') sleppa(h); else snua(h) } }
    haetta.current = () => { removeEventListener('pointermove', f); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); if (c) c.enabled = true; gl.domElement.style.cursor = ''; haetta.current = null }
    addEventListener('pointermove', f); addEventListener('pointerup', u); addEventListener('pointercancel', u)
  }
  const haetta = useRef<(() => void) | null>(null)
  useEffect(() => () => haetta.current?.(), [])
  useEffect(() => {
    BRU.senda = (k) => {
      const h = hlutir.find((x) => x.k === k && x.hv === 'flot'), v = por.map((q, i) => ({ q, i })).filter(({ q }) => !q.tengt && !q.fratekid).sort((a, b) => B.sveifla ? a.q.h - b.q.h : h ? Math.abs(vik(Math.atan2(h.p.y, h.p.x), midja(a.i, B.por))) - Math.abs(vik(Math.atan2(h.p.y, h.p.x), midja(b.i, B.por))) : 0)[0]
      if (h && v && !lokid.current) fljuga(h, v.i, 0, 0.6)
    }
    return () => { BRU.senda = null }
  }, [hlutir, por, B])
  const stadur = (a: number, r: number, v: THREE.Vector3) => v.set(Math.cos(a) * r, Math.sin(a) * r, 0.25), mk = useMemo(() => new THREE.Vector3(), []), klukka = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), t = (klukka.current += dt)
    por.forEach((q, i) => { const m = q.tengt ? SAMAN : B.sveifla ? 0.6 + 0.3 * (0.5 - 0.5 * Math.cos(t * (0.85 + 0.13 * i) + 1.5 + i * 2.1)) : 0.62; q.h += (m - q.h) * Math.min(1, dt * 5) })
    hlutir.forEach((h, i) => {
      h.t += dt; h.m += ((h.hv === 'flot' || h.hv === 'snyr' ? 0 : 1) - h.m) * Math.min(1, dt * 9)
      const [x, y] = REITIR[i], c = h.par >= 0 ? midja(h.par, B.por) : 0, heim = () => mk.set(x + 0.14 * Math.sin(t * 0.6 + i * 1.7), y + 0.16 * Math.sin(t * 0.8 + i * 2.3), 0.5)
      if (h.hv === 'flot') h.p.copy(heim())
      else if (h.hv === 'snyr') { const u = mjuk(0, 0.7, h.t); h.p.lerpVectors(h.fra, heim(), u); if (h.t > 0.7) h.hv = 'flot' }
      else if (h.hv === 'flug') {
        h.p.lerpVectors(h.fra, stadur(c + (B.sveifla ? h.hd : 0) * 0.6, RS + (PASSAR(h.k) ? 0 : 0.35), mk), mjuk(0, h.bid, h.t))
        if (h.t >= h.bid) {
          const q = por[h.par], u: Utkoma = h.k === 'bakad' ? 'bakad' : !PASSAR(h.k) ? 'rangt' : q.h < NAER && Math.abs(h.hd) < 0.36 ? 'kross' : 'einn'
          h.t = 0; if (u === 'kross') { h.hv = 'fast'; q.tengt = true } else if (u === 'einn') h.hv = 'einn'; else snua(h)
          svar.current(u, h.k)
        }
      } else if (h.hv === 'fast') h.p.lerp(stadur(c, RS, mk), Math.min(1, dt * 7))
      else if (h.hv === 'einn') { h.p.lerp(stadur(c + h.hlid * (por[h.par].h - HORN), RS, mk), Math.min(1, dt * 9)); if (h.t > 1.5) snua(h) }
    })
  })
  /** Viðtaki j: tveir í hverju pari og sá seinni snýr öfugt svo hliðararmarnir mætast. */
  const vid = (j: number, q: THREE.Object3D) => { const i = j >> 1, s = j & 1 ? 1 : -1, a = midja(i, B.por) + s * por[i].h; q.position.set(Math.cos(a) * R, Math.sin(a) * R, 0); q.quaternion.setFromAxisAngle(Z, a - Math.PI / 2); if (j & 1) q.quaternion.multiply(HALF); q.scale.setScalar(S) }
  const n = B.por * 2
  return <Passa b={11.4} d={17} y={0.3}><group ref={rot} scale={0.86} position={[0.1, 0.25, 0]}>
    <Mast p={[0, 0, 0]} k={R / 2.7} losun={() => losun.current} ige={() => 0} vid={false} />
    <Agnir key={`v${n}`} n={n} litur="#e8a35a" ljos={0.1} f={(j, _t, q) => vid(j, q)}><primitive object={o.fceri_litid} attach="geometry" /></Agnir>
    <Agnir key={`t${n}`} n={n} litur={L.ige} ljos={0.12} f={(j, _t, q) => vid(j, q)}><primitive object={igThung} attach="geometry" /></Agnir>
    <Agnir key={`l${n}`} n={n} litur="#4f86b0" ljos={0.12} f={(j, _t, q) => vid(j, q)}><primitive object={o.ige_lett} attach="geometry" /></Agnir>
    {/* Hringurinn sýnir að tvö IgE eru nógu nálægt fyrir sama vakann */}
    {B.sveifla && <Agnir n={B.por} litur="#7fe0b0" ljos={1.2} f={(i, t, q) => { const p = por[i]; if (p.tengt || p.h >= NAER) return false; const a = midja(i, B.por); q.position.set(Math.cos(a) * RS, Math.sin(a) * RS, 0.3); q.scale.setScalar(mjuk(0, 0.03, NAER - p.h) * (1 + 0.06 * Math.sin(t * 6))) }}><torusGeometry args={[0.44, 0.03, 12, 56]} /></Agnir>}
    {/* Boð frá tengdum viðtökum inn í frumuna */}
    <Agnir n={96} litur="#ffe04a" ljos={1} r={0.045} f={(j, t, q) => { const i = j % B.por; if (!por[i].tengt) return false; const u = (slembi(j, 821) + t * 0.45) % 1, a = midja(i, B.por) + ((j >> 2) & 1 ? 1 : -1) * por[i].h + (slembi(j, 822) - 0.5) * 0.35, r = lerp(R - 0.2, 0.75, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.35); q.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Agnir n={260} litur={L.his} ljos={0.8} r={0.055} f={(i, t, q) => { if (slembi(i, 823) > losun.current - 0.05) return false; const u = (slembi(i, 824) + t * 0.16) % 1, a = slembi(i, 825) * 6.283, r = lerp(1.7, 5.2, u); q.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.85, 0.3 + 0.7 * (slembi(i, 826) - 0.3)); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {hlutir.map((h, i) => <Vaki key={i} h={h} gripa={gripa} efni={efni} />)}
    <Merki position={[0, -0.15, 1]} texti={buid ? 'Histamín flæðir út' : 'Mastfruma'} flokkur={buid ? 'fremst i-leik' : 'daufur i-leik'} />
  </group></Passa>
}

/** Staða leiksins, spjaldið og senan. */
export function useKrossleikur() {
  const [bord, setBord] = useState(0), [umf, setUmf] = useState(0), [tengd, setTengd] = useState(0), [reynt, setReynt] = useState(0), [svar, setSvar] = useState<[boolean, string] | null>(null), B = BORD[bord], buid = tengd >= MARK, teg = [...new Set(B.vakar)]
  const byrja = (i: number) => { setBord(i); setUmf((u) => u + 1); setTengd(0); setReynt(0); setSvar(null) }
  const onSvar = (u: Utkoma, k: Teg) => { setSvar(SVAR(u, k)); if (u !== 'upptekid') setReynt((n) => n + 1); if (u === 'kross') setTengd((n) => n + 1) }
  const blad = <><p className="talning">Borð {bord + 1} af {BORD.length}, tengingar: {tengd} af {MARK}</p><h2>{buid ? 'Það kviknaði á frumunni' : B.t}</h2>
    {buid ? <><Mal>{B.lok} <H b={B.b} r={B.r} /></Mal><p className="smatt">Fjöldi tilrauna: {reynt}.{bord === 2 && ' Lögun annarra vaka en birkis og eplis er teiknuð.'}</p></> : <div aria-live="polite" style={{ minHeight: '4.9em' }}>{svar ? <p className={`domur ${svar[0] ? 'rett' : 'rangt'}`}>{svar[1]}</p> : <Mal>{B.x}</Mal>}</div>}
    {buid ? <div className="takkar"><button type="button" className="adal" onClick={() => byrja((bord + 1) % BORD.length)}>{bord < 2 ? 'Næsta borð' : 'Spila aftur'}</button><button type="button" onClick={() => byrja(bord)}>Sama borð aftur</button></div>
      : <><p className="smatt">Dragðu vakana eða sendu þá héðan:</p><div className="takkar" role="group" aria-label="Senda vaka að frumunni">{teg.map((k) => <button key={k} type="button" onClick={() => BRU.senda?.(k)}>{NOFN[k]}</button>)}</div></>}</>
  const nidri = <ol className="leidarkort">{BORD.map((b, i) => <li key={b.n}><button type="button" aria-pressed={i === bord} onClick={() => byrja(i)}>{b.n}</button></li>)}</ol>
  return { blad, nidri, sena: <Sena key={`${bord}.${umf}`} bord={bord} buid={buid} onSvar={onSvar} />, lykill: `leik${bord}${buid}`, lysing: `Mastfruma með IgE og vakar sem svífa í kring. ${B.x}` }
}
