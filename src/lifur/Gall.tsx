import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { blodkorn } from '../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, ror, Sledi, Takkar, undirslod, useLifur, type Rammi } from './efni'
import { S3, Sameind, useHnodri, type Sam } from './Sameind'

type Syn = 'bladran' | 'hringur' | 'leid' | 'spaejari'
const lerp = THREE.MathUtils.lerp, kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal')

/* ---------- Gallblaðran ---------- */
type Orsok = 'vatn' | 'solt' | 'kol' | 'bolga'
const ORSAKIR: Record<Orsok, { n: string; x: string }> = {
  vatn: { n: 'Of mikið vatn sogað', x: 'Gallið þykknar um of og kólesterólið á erfiðara með að haldast uppleyst.' },
  solt: { n: 'Of mikið af gallsýrum sogað', x: 'Gallsýrurnar halda kólesterólinu uppleystu. Þegar þær hverfa úr gallinu fellur það út.' },
  kol: { n: 'Of mikið kólesteról', x: 'Lifrin býr til meira kólesteról þegar fæðið er fituríkt árum saman og hluti þess fer út í gallið.' },
  bolga: { n: 'Bólga í slímhúðinni', x: 'Bólgin slímhúð sýgur upp vatn og gallsölt en skilur kólesterólið eftir. Litlir kristallar myndast á henni og stækka.' },
}
const GB = { klst: 0, sam: 0, sog: 0, steinn: 0, fast: false, o: new Set<Orsok>() }
/** Gall sem lifrin hefur búið til og það sem er eftir í blöðrunni, í ml. Um 450 ml á 12 klst. komast fyrir í 30 til 60 ml. */
const gallid = () => { const buid = 10 + 37.5 * GB.klst, v = 10 + 35 * (1 - Math.exp(-GB.klst / 2)); return { buid, v, c: Math.min(20, (buid / v) * (GB.o.has('vatn') ? 1.9 : 1)) } }
const UTL: [number, number][] = [[0, -2], [0.75, -1.86], [1.25, -1.35], [1.47, -0.6], [1.34, 0.2], [0.95, 1], [0.52, 1.7], [0.3, 2.15], [0.24, 2.55]]
const snid2 = (() => { const c = new THREE.SplineCurve(UTL.map(([x, y]) => new THREE.Vector2(x, y))); return (d: number, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const p = c.getPoint(i / n), t = c.getTangent(i / n); return new THREE.Vector2(Math.max(0, p.x - t.y * d), p.y + t.x * d) }) })()
const geislI = (y: number) => { for (let i = 1; i < UTL.length; i++) if (y < UTL[i][1]) { const [a, b] = [UTL[i - 1], UTL[i]]; return lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1])) } return 0.24 }
const LAUSN = 1.9, OP = 2.1
function Bladran({ onSteinn }: { onSteinn: () => void }) {
  const hopur = useRef<THREE.Group>(null), M = useMemo(() => {
    const ut = snid2(0), inn = snid2(0.17), veggur = new THREE.LatheGeometry([...ut, ...inn.slice().reverse()], 72, OP / 2, Math.PI * 2 - OP), s = new THREE.Shape([...ut, ...inn.slice().reverse()]), flotur = new THREE.ShapeGeometry(s)
    const vk = inn.map((p) => new THREE.Vector2(Math.max(0, p.x - 0.02), Math.min(LAUSN, p.y))).filter((p, i, a) => i === 0 || p.y > a[i - 1].y + 1e-4), vokvi = new THREE.LatheGeometry([...vk, new THREE.Vector2(0, vk.at(-1)!.y)], 64)
    return { veggur, flotur, vokvi, gall: ror([[0.05, 2.45, 0], [0.25, 2.95, 0.1], [0.7, 3.15, 0], [1.05, 2.85, -0.1], [1.5, 3, 0], [2, 2.75, 0], [2.36, 2.2, 0]], 0.2, 60, 14), rasin: ror([[2.4, 5.6, -0.2], [2.25, 4.2, 0], [2, 2.7, 0], [1.95, 1, 0.05], [2.05, -0.8, 0.1], [2.3, -2.2, 0.1]], 0.27, 80, 16), gorn: new THREE.TubeGeometry(kurva([[0.7, -1.9, -0.6], [2.3, -2.55, -0.1], [3.4, -3.5, 0], [2.9, -4.9, 0.1], [0.8, -5.5, 0.2]]), 90, 0.85, 28) }
  }, [])
  const vegg = useVef({ a: '#d9a27a', b: '#a86a4c', tid: 5, hryf: 0.03, tvihlida: true }), gangar = useVef({ a: '#c9a86a', b: '#8d7440', tid: 5, hryf: 0.02, tvihlida: true }), gorn = useVef({ a: '#e0a08c', b: '#a8604f', tid: 3, hryf: 0.04 }), galli = useMemo(() => new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.4, roughness: 0.45, clearcoat: 0.25, envMapIntensity: 0.4, depthWrite: false }), []), litir = useMemo(() => [new THREE.Color('#c7c04a'), new THREE.Color('#1c3a08'), new THREE.Color('#d9a27a'), new THREE.Color('#e0503c')], []), hringv = useRef<THREE.Mesh>(null)
  const stada = useMemo(() => Array.from({ length: 460 }, (_, i) => { const y = -1.78 + 3.4 * slembi(i, 1) ** 1.25, w = slembi(i, 2) * 6.283, r = (geislI(y) - 0.3) * Math.sqrt(slembi(i, 3)); return new THREE.Vector3(Math.cos(w) * r, y, Math.sin(w) * r) }), [])
  const leid = useMemo(() => kurva([[-1.6, 1.2, 0], [-1.1, 2, 0], [-0.62, 2.8, 0.1], [-0.05, 3.05, 0], [0.4, 2.85, -0.1], [0.95, 2.9, 0], [1.25, 2.1, 0.05], [1.35, 0.3, 0.1], [1.6, -1.6, 0.1], [2.3, -2.9, 0.3], [2.6, -4, 0.5]]), [])
  const bol = useRef(0)
  useFrame((_, dt) => {
    const { c } = gallid(), k = mjuk(1, 14, c); galli.color.copy(litir[0]).lerp(litir[1], k); galli.opacity = 0.3 + 0.52 * k; bol.current += ((GB.o.has('bolga') ? 1 : 0) - bol.current) * Math.min(1, dt * 2); vegg.color.copy(litir[2]).lerp(litir[3], bol.current * 0.75)
    const v = GB.klst / 12, s = GB.fast ? 0.04 * Math.sin(performance.now() / 140) : 0; hopur.current?.scale.set((0.84 + 0.16 * mjuk(0, 0.4, v)) * (1 - 0.34 * GB.sam) + s, 1 - 0.13 * GB.sam, (0.84 + 0.16 * mjuk(0, 0.4, v)) * (1 - 0.34 * GB.sam) + s); hringv.current?.scale.setScalar(1 + 0.45 * GB.sam)
  })
  const eykst = () => GB.klst > 0.05 && GB.sam < 0.05 ? GB.sog : 0
  return <group position={[0, 0.6, 0]}>
    <group position={[-0.72, 0.1, 0]} rotation={[0, 0, -0.12]}><group ref={hopur} position={[-0.6, 2.55, 0]}><group position={[0, -2.55, 0]}>
      <mesh geometry={M.veggur} material={vegg} rotation={[0, 0, 0]} raycast={() => null} />{[OP / 2, -OP / 2].map((w) => <mesh key={w} geometry={M.flotur} rotation={[0, w - Math.PI / 2, 0]} raycast={() => null}><meshPhysicalMaterial color="#f0c4a0" roughness={0.6} side={THREE.DoubleSide} /></mesh>)}
      <mesh geometry={M.vokvi} material={galli} renderOrder={4} raycast={() => null} />
      {/* Gallsölt: fleiri eftir því sem gallið þéttist */}
      <Agnir n={230} litur={LITIR.gall} ljos={0.25} f={(i, t, o) => { if (i > gallid().c * 11.5 * (GB.o.has('solt') ? 0.45 : 1) * (1 - 0.8 * GB.sam)) return false; o.position.copy(stada[i]); o.position.y += 0.05 * Math.sin(t + i); o.rotation.set(t * 0.4 + i, i, 0) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
      <Agnir n={70} litur="#ffe08a" ljos={0.2} f={(i, t, o) => { if (i > gallid().c * 2.2 * (GB.o.has('kol') ? 2.6 : 1)) return false; o.position.copy(stada[i + 230]); o.position.x += 0.04 * Math.sin(t * 1.2 + i) }}><boxGeometry args={[0.13, 0.13, 0.05]} /></Agnir>
      <Agnir n={150} litur={LITIR.thvag} ljos={0.3} f={(i, t, o) => { if (i > 150 / gallid().c ** 0.8) return false; o.position.copy(stada[i + 300]); o.position.y += 0.07 * Math.sin(t * 1.6 + i) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir>
      {/* Natríum er dælt út og vatnið eltir */}
      <Agnir n={110} litur="#fff" lita={(i, c) => { c.set(i % 4 ? LITIR.thvag : '#ff9a3c') }} ljos={0.4} f={(i, t, o) => { const k = eykst(); if (slembi(i, 5) > k) return false; const u = (slembi(i, 6) + t * 0.28) % 1, y = -1.5 + 3 * slembi(i, 7), w = OP / 2 + 0.1 + (Math.PI * 2 - OP - 0.2) * slembi(i, 8), r = geislI(y) - 0.45 + u * (i % 4 ? 1.25 : 1.4); o.position.set(Math.sin(w) * r, y, Math.cos(w) * r); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }}><sphereGeometry args={[0.065, 12, 9]} /></Agnir>
      {/* Kristallar og steinar */}
      <Agnir n={90} litur="#ffe9a0" ljos={0.3} f={(i, t, o) => { const k = mjuk(0, 0.3, GB.steinn) * (1 - 0.6 * mjuk(0.5, 1, GB.steinn)); if (slembi(i, 9) > k) return false; const y = -1.75 + 1.5 * slembi(i, 10) ** 2, w = slembi(i, 11) * 6.28, r = geislI(y) - 0.26; o.position.set(Math.sin(w) * r, y, Math.cos(w) * r); o.rotation.set(i, t * 0.3 + i, 0) }}><boxGeometry args={[0.1, 0.1, 0.03]} /></Agnir>
      <Agnir n={8} litur="#d9b24a" ljos={0.05} f={(i, _t, o) => { const g = mjuk(0.25 + i * 0.05, 0.7 + i * 0.04, GB.steinn); if (g < 0.02 || (i === 7 && GB.fast)) return false; const P: P3[] = [[-0.35, -1.45, 0.1], [0.38, -1.4, 0.05], [0, -1.42, 0.55], [0.05, -0.95, 0.15], [-0.6, -0.92, 0.25], [0.62, -0.88, 0.25], [0.05, -1, -0.55], [0.25, -0.5, 0.35]]; o.position.set(...P[i]); o.rotation.set(i * 1.3, i * 2.1, i * 0.7); o.scale.setScalar(g * (0.85 + 0.35 * slembi(i, 12))) }}><dodecahedronGeometry args={[0.33, 0]} /></Agnir>
      {GB.fast && <><mesh position={[0, 1.5, 0.22]} raycast={() => null}><dodecahedronGeometry args={[0.37, 0]} /><meshPhysicalMaterial color="#e0b84a" roughness={0.4} clearcoat={0.5} emissive="#ff3a1a" emissiveIntensity={0.45} /></mesh><Merki position={[0.1, 1.5, 0.5]} hlid={-80} texti="Steinn fastur í hálsinum" flokkur="lina fremst" onSmell={onSteinn} /></>}
      <Merki position={[-1.35, 0.1, 0]} hlid={-34} texti="Gallblaðra" flokkur="lina daufur" />
    </group></group></group>
    <mesh geometry={M.gall} material={gangar} position={[-1.1, 0.2, 0]} raycast={() => null} /><mesh geometry={M.rasin} material={gangar} position={[-0.75, 0, 0]} raycast={() => null} /><mesh geometry={M.gorn} material={gorn} raycast={() => null} />
    <mesh ref={hringv} position={[1.38, -1.55, 0.1]} rotation={[Math.PI / 2 - 0.15, 0.12, 0]} raycast={() => null}><torusGeometry args={[0.36, 0.13, 16, 40]} /><meshPhysicalMaterial color="#c8483c" roughness={0.45} clearcoat={0.4} /></mesh>
    {/* Gall á leið út og CCK á leið til blöðrunnar */}
    <Agnir n={90} litur={LITIR.gall} ljos={0.5} f={(i, t, o) => { if (GB.sam < 0.05 || GB.fast || slembi(i, 1) > GB.sam * 1.2) return false; const u = (slembi(i, 2) + t * 0.35) % 1; leid.getPoint(u, o.position); o.position.x += 0.18 * (slembi(i, 3) - 0.5); o.position.z += 0.45 + 0.1 * slembi(i, 4) * (u > 0.8 ? 4 : 1) }}><sphereGeometry args={[0.09, 12, 9]} /></Agnir>
    <Agnir n={26} litur="#ff7ad1" ljos={0.6} f={(i, t, o) => { if (GB.sam < 0.02) return false; const u = (slembi(i, 2) + t * 0.3) % 1, a = 1.2 * Math.sin(u * 3.14); o.position.set(lerp(2.6, i % 3 ? -0.2 : 1.6, u) + a * 0.7, lerp(-3, i % 3 ? 0.2 : -1.5, u), 1.1 + 0.6 * a); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><tetrahedronGeometry args={[0.13, 0]} /></Agnir>
    <Merki position={[1.55, 3.9, 0]} hlid={50} texti="Gall frá lifur" flokkur="lina daufur" /><Merki position={[1.7, -1.55, 0.2]} hlid={60} texti="Hringvöðvi" flokkur="lina daufur" /><Merki position={[2.9, -3.9, 0.7]} texti="Skeifugörn" flokkur="daufur" />
  </group>
}

/* ---------- Verkurinn í öxlinni ---------- */
const AXLIR: P3 = [-1.75, 4.15, 0.25]
function Oxl() {
  const L = useNet('likami'), g = useLifur(), gler = useMemo(() => glerefni('#caa7b8', 0.45), []), thind = useMemo(() => glerefni('#ffb59e', 1), []), T = useMemo(() => ({ taug: ror([[-0.65, 3.05, 0.45], [-0.5, 3.7, 0.3], [-0.35, 4.6, 0.1], [-0.12, 5.35, -0.15]], 0.028, 60, 8), oxl: ror([[-0.12, 5.35, -0.15], [-0.7, 4.85, 0], [-1.25, 4.5, 0.15], AXLIR], 0.028, 60, 8), kup: new THREE.SphereGeometry(0.95, 48, 20, 0, 6.283, 0, 1.15).scale(1.35, 0.62, 0.85).translate(-0.12, 2.75, 0.15) }), [])
  const A = useMemo(() => kurva([[-0.45, 2.15, 0.6], [-0.65, 3.05, 0.45], [-0.5, 3.7, 0.3], [-0.35, 4.6, 0.1], [-0.12, 5.35, -0.15]]), []), B = useMemo(() => kurva([[-0.12, 5.35, -0.15], [-0.7, 4.85, 0], [-1.25, 4.5, 0.15], AXLIR]), []), bl = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const p = Math.max(0, Math.sin(clock.elapsedTime * 2.4)); if (bl.current) { bl.current.scale.setScalar(0.85 + 0.25 * p) } })
  return <group>
    <mesh geometry={L.hud} material={gler} raycast={() => null} renderOrder={8} /><mesh geometry={T.kup} material={thind} raycast={() => null} renderOrder={5} />
    <group scale={0.4} position={[-0.15, 2.54, 0.146]}><Hluti geo={g.heil} gerd={LIFRARGERD} birta={0.75} rod={2} /><Hluti geo={g.gallbladra} gerd={GALLGERD} litur="#e8503a" valid /></group>
    <Aed geo={T.taug} litur="#ffd23c" puls={1.4} hradi={1.6} /><Aed geo={T.oxl} litur="#ffd23c" birta={0.45} puls={0.8} hradi={1.6} />
    <Agnir n={16} litur="#fff2a0" ljos={1} f={(i, t, o) => { const u = (i / 16 + t * 0.25) % 1; (u < 0.6 ? A : B).getPoint(u < 0.6 ? u / 0.6 : (u - 0.6) / 0.4, o.position) }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir>
    <group ref={bl} position={AXLIR}>{[0.14, 0.22, 0.31, 0.41, 0.52].map((q) => <mesh key={q} raycast={() => null} renderOrder={9}><sphereGeometry args={[q, 32, 24]} /><meshBasicMaterial color="#ff3a1a" transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>)}</group>
    <Merki position={[-0.47, 2.1, 0.7]} hlid={-60} texti="Bólgin gallblaðra" flokkur="lina" /><Merki position={[0.75, 3.05, 0.6]} hlid={50} texti="Þind" flokkur="lina daufur" /><Merki position={[-0.1, 5.35, 0]} hlid={60} texti="Mænuhluti C3 til C5" flokkur="lina" /><Merki position={AXLIR} hlid={-40} texti="Verkur í hægri öxl" flokkur="lina fremst" />
  </group>
}

/* ---------- Hringrásin milli lifrar og þarma ---------- */
const GORN: P3[] = [[-0.55, 0.55, 0.6], [-1.35, 0.25, 0.55], [-1.6, -0.65, 0.5], [-0.8, -1.15, 0.5], [0.7, -0.75, 0.55], [2.15, -0.7, 0.4], [2.6, -1.45, 0.4], [1.3, -1.95, 0.55], [-0.9, -1.85, 0.6], [-1.8, -2.45, 0.5], [-0.8, -3, 0.5], [1.2, -2.85, 0.55], [2.35, -3.3, 0.45], [1.3, -3.95, 0.5], [-0.6, -3.85, 0.55], [-2, -4.1, 0.4]]
const GKURVA = kurva(GORN), UTKURVA = kurva([[-2, -4.1, 0.4], [-2.8, -4.3, 0.3], [-3.15, -5, 0.3], [-3.2, -6, 0.3]]), HEIM = kurva([[-1.5, -4, 0.2], [-0.4, -3.3, -0.6], [0.15, -1.6, -0.75], [0, 0.2, -0.5], [-0.35, 1.6, 0.3], [-0.6, 2.4, 0.5]]), NIDUR = kurva([[-0.6, 2.4, 0.5], [-0.45, 1.5, 0.7], [-0.5, 0.95, 0.65], [-0.55, 0.55, 0.6]])
/** u er einn hringur: lifur og gallrás, þarmur, portæð. */
const hringur = (u: number, o: THREE.Vector3) => u < 0.14 ? NIDUR.getPoint(u / 0.14, o) : u < 0.74 ? GKURVA.getPointAt((u - 0.14) / 0.6, o) : HEIM.getPoint((u - 0.74) / 0.26, o)
const HR2 = { u: 0, n: 1, lifir: true, gall: 1, spola: false }
function Hringras({ gallid: g1 }: { gallid: boolean }) {
  const g = useLifur(), gl = useMemo(() => glerefni('#ffb09a', 0.75), []), G = useMemo(() => ({ gorn: new THREE.TubeGeometry(GKURVA, 420, 0.42, 22), ut: new THREE.TubeGeometry(UTKURVA, 60, 0.5, 22), port: ror([[-1.5, -4, 0.2], [-0.4, -3.3, -0.6], [0.15, -1.6, -0.75], [0, 0.2, -0.5], [-0.35, 1.6, 0.3]], 0.17, 160, 14) }), []), gm = useMjukt(g1 ? 1 : 0, 1.2), v = useMemo(() => new THREE.Vector3(), []), hetja = useRef<THREE.Group>(null)
  useFrame(() => { HR2.gall = gm.current; if (hetja.current) { hetja.current.visible = g1; if (HR2.lifir) hringur(HR2.u, hetja.current.position); else UTKURVA.getPoint(Math.min(1, HR2.u), hetja.current.position) } })
  return <group position={[0, 0.9, 0]}>
    <group scale={0.62} position={[0, 2.5, 0]}><Hluti geo={g.heil} gerd={LIFRARGERD} birta={0.55} rod={3} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /><Aed geo={g.r0} litur={LITIR.gall} att={-1} puls={g1 ? 0.9 : 0} /></group>
    <mesh geometry={G.gorn} material={gl} raycast={() => null} renderOrder={6} /><mesh geometry={G.ut} material={gl} raycast={() => null} renderOrder={6} /><Aed geo={G.port} litur={LITIR.port} birta={0.55} puls={0.8} hradi={1.2} />
    {/* Gallsölt */}
    <Agnir n={150} litur={LITIR.gall} ljos={0.45} f={(i, t, o) => { if (slembi(i, 1) > gm.current) return false; const u = (slembi(i, 2) + t * 0.05) % 1, tyn = i % 17 === 0; if (tyn && u > 0.74) UTKURVA.getPoint((u - 0.74) / 0.26, o.position); else hringur(u, o.position); const d = u > 0.14 && u < 0.74 ? 0.5 : 0.18; o.position.x += d * (slembi(i, 3) - 0.5); o.position.y += d * (slembi(i, 4) - 0.5); o.position.z += d * (slembi(i, 5) - 0.5) }}><icosahedronGeometry args={[0.075, 0]} /></Agnir>
    {/* Fitan: stórir dropar án galls, smáir með galli */}
    <Agnir n={150} litur="#ffc94a" ljos={0.12} f={(i, t, o) => {
      const k = Math.floor(i / 6), j = i % 6, u = (k / 25 + t * 0.03) % 1, u1 = 0.1 + u * 1.15, gk = gm.current, brot = gk * mjuk(0.1, 0.3, u1), tapast = k % 5 < 2
      if (u1 < 1) GKURVA.getPointAt(Math.min(1, u1), o.position); else UTKURVA.getPoint(Math.min(1, (u1 - 1) / 0.25), o.position)
      const w = j * 1.047 + t * 0.8, d = 0.26 * brot; o.position.x += Math.cos(w) * d; o.position.y += Math.sin(w) * d; o.position.z += d * 0.6 * Math.cos(w * 2)
      const eftir = lerp(tapast ? 1 : 1 - mjuk(0.4, 0.95, u1), 1 - mjuk(0.35, 0.9, u1), gk); v.setScalar(lerp(j ? 0.98 : 1, 0.42, brot) * Math.max(0, eftir) * Math.min(1, u * 14, (1 - u) * 10)); o.scale.copy(v)
    }}><sphereGeometry args={[0.27, 20, 14]} /></Agnir>
    <group ref={hetja}><mesh raycast={() => null} renderOrder={9}><icosahedronGeometry args={[0.2, 1]} /><meshBasicMaterial color="#eaff8a" toneMapped={false} /></mesh><Merki position={[0, 0.3, 0]} texti="Þín" flokkur="fremst" /></group>
    <Merki position={[1.05, 3.4, 0.9]} hlid={50} texti="Lifur" flokkur="lina daufur" /><Merki position={[0.15, -1.2, -0.6]} hlid={0} texti="Portæð" flokkur="daufur" /><Merki position={[2.95, -1.5, 0.5]} hlid={24} texti="Smágirni" flokkur="lina daufur" /><Merki position={[-2.75, -4.35, 0.8]} texti="Ristill" flokkur="daufur" />
  </group>
}

/* ---------- Leið bilirúbíns ---------- */
const SKREF: { t: string; x: string; b: string; lit: string }[] = [
  { t: 'Rautt blóðkorn deyr', x: 'Eftir um 120 daga springur himnan og átfruma étur leifarnar. Hem úr blóðrauðanum verður fyrst grænt (bilíverdín) og svo gult: bilirúbín.', b: 'Gu 840; Ro 605', lit: 'Fituleysið' },
  { t: 'Fær far með albúmíni', x: 'Bilirúbín leysist ekki í vatni. Í blóðinu situr það því fast á próteininu albúmíni. Svona kemst það ekki út um nýrun.', b: 'Gu 840, 842; Ro 605', lit: 'Fituleysið og óbundið við sykur' },
  { t: 'Lifrin gerir það vatnsleysið', x: 'Lifrarfruman grípur bilirúbínið og festir á það glúkúrónsýru. Nú kallast það samtengt bilirúbín og getur farið út í gallið.', b: 'Gu 840; Ro 605', lit: 'Vatnsleysið' },
  { t: 'Bakteríurnar taka við', x: 'Í þörmunum klippa bakteríur sykurinn af og breyta bilirúbíni í litlausan úróbílínógen. Það oxast áfram í brúna litarefnið sterkóbílín.', b: 'Gu 841; Ro 605', lit: 'Úróbílínógen' },
  { t: 'Þess vegna er hægðin brún', x: 'Mest fer út með hægðum. Hluti fer aftur til lifrarinnar og um 5% enda í þvagi, þar sem efnið verður gult úróbílín.', b: 'Gu 841', lit: 'Sterkóbílín og úróbílín' },
]
const GLUK: Sam = (() => { const s = S3.magnyl[2], m = new Map(s.ny.map((k, i) => [k, i])), a = s.ny.map((k) => s.a[k]), c = [1, 2, 3].map((d) => a.reduce((q, x) => q + (x[d] as number), 0) / a.length); return { a: a.map((x) => [x[0], x[1] - c[0], x[2] - c[1], x[3] - c[2]]), t: s.t.filter(([i, j]) => m.has(i) && m.has(j)).map(([i, j]) => [m.get(i)!, m.get(j)!]), ny: a.map((_, i) => i), fer: [] } })()
function Leidin({ st }: { st: number }) {
  const T = useTimi(st), H2 = useNet('lifrarfrumur'), C = useNet('mark-cyp2d6'), B = useNet('blodfrumur'), bit = useMemo(blodkorn, []), al = useHnodri(6.2, 2.1), at = useHnodri(2.7, 3), alb = useVef({ a: '#c9a05c', b: '#8a6430', tid: 2, hryf: 0.03 }), atf = useMemo(() => glerefni('#c79aff', 1), []), kj = useVef({ a: '#8a5fc0', b: '#4d3080', tid: 1.4, hryf: 0.03 }), fr = useVef({ a: '#c07058', b: '#8a4436', tid: 1.6, hryf: 0.03, tvihlida: true }), gorn = useMemo(() => new THREE.LatheGeometry(Array.from({ length: 80 }, (_, i) => new THREE.Vector2(2.35 + 0.22 * Math.abs(Math.sin(i * 0.32)), -8 + i * 0.2)), 80, Math.PI, Math.PI).rotateZ(Math.PI / 2), []), gm = useVef({ a: '#e59a86', b: '#a85a4c', tid: 3, hryf: 0.03, tvihlida: true })
  const hem = useRef<THREE.Mesh>(null), bi = useRef<THREE.Group>(null), hl = useMemo(() => [new THREE.Color('#ff2a1a'), new THREE.Color('#2fae4a'), new THREE.Color('#ff9d2e')], []), rbk = useRef<THREE.Mesh>(null), g1 = useRef<THREE.Group>(null), g2 = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = T.current, e = clock.elapsedTime
    if (st === 0) { const k = mjuk(1.4, 2.2, t); if (rbk.current) { rbk.current.scale.setScalar(Math.max(0.001, 1.5 * (1 - k))); rbk.current.position.set(lerp(-5, -0.5, mjuk(0, 1.4, t)), lerp(3, 0.3, mjuk(0, 1.4, t)), 1.2); rbk.current.rotation.set(e, e * 0.6, 0) } const m = hem.current; if (m) { const s = mjuk(2, 2.8, t) * (1 - mjuk(6.2, 7, t)); m.scale.setScalar(Math.max(0.001, 2.3 * s)); m.rotation.set(0.3, e * 0.5, 0); const q = m.material as THREE.MeshPhysicalMaterial; q.color.copy(hl[0]).lerp(hl[1], mjuk(3.6, 4.8, t)); q.emissive.copy(q.color) } if (bi.current) { bi.current.scale.setScalar(Math.max(0.001, 0.34 * mjuk(6.4, 7.2, t))); bi.current.rotation.set(0.2, e * 0.4, 0) } }
    if (st === 2) { const k = mjuk(1.2, 3, t), f = mjuk(5, 8.5, t); if (g1.current && g2.current) { g1.current.position.set(lerp(-6, -1.9, k), lerp(3.4, 0.2, k), 0); g2.current.position.set(lerp(6, 1.9, k), lerp(3.4, -0.2, k), 0) } if (bi.current) { bi.current.position.set(3.4 * f, 0.4 - 4.2 * f * f, 1.3 + f); bi.current.rotation.set(0.15 * Math.sin(e), 0.35 * Math.sin(e * 0.6), 0); bi.current.scale.setScalar(1 - 0.65 * f) } }
  })
  const Gulur = ({ s = 0.34 }: { s?: number }) => <group scale={s}><Sameind s={S3.bilirubin[0]} r={0.36} kol="#e8871c" /></group>
  return <group>
    {st === 0 && <><mesh geometry={at} material={atf} scale={[1.35, 1, 0.9]} raycast={() => null} renderOrder={6} /><mesh material={kj} position={[2, -0.8, -0.8]} scale={[1.15, 0.9, 0.8]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh><mesh ref={rbk} geometry={B.raudkorn_ein} raycast={() => null}><meshPhysicalMaterial color="#b8161c" roughness={0.4} clearcoat={0.4} /></mesh><mesh ref={hem} geometry={C.heme} position={[0, 0, 1]} raycast={() => null}><meshPhysicalMaterial color="#ff2a1a" emissiveIntensity={0.25} roughness={0.4} /></mesh><group ref={bi} position={[0, 0, 1]}><Sameind s={S3.bilirubin[0]} r={0.36} kol="#e8871c" /></group>
      <Agnir n={40} litur="#c8262c" ljos={0.2} f={(i, _t, o) => { const s = T.current - 1.6; if (s < 0 || s > 3) return false; o.position.set(-0.5 + (slembi(i) - 0.5) * 3.6 * s, 0.3 + (slembi(i, 1) - 0.5) * 2.4 * s, 1.2 + (slembi(i, 2) - 0.5) * s); o.scale.setScalar(1 - s / 3) }}><tetrahedronGeometry args={[0.16, 0]} /></Agnir><Merki position={[0, 3.2, 0]} texti="Átfruma í milta" flokkur="daufur" /></>}
    {st === 1 && <><group rotation={[0, 0, 0.05]}><mesh geometry={al} material={alb} position={[0, 0, 0]} raycast={() => null} /><group position={[0, 0.25, 2]}><Gulur s={0.21} /></group></group><Agnir n={46} litur="#c8262c" ljos={0.1} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.09) % 1; o.position.set(-10 + 20 * u, (slembi(i, 2) - 0.5) * 7, -2.4 - 4 * slembi(i, 3)); o.rotation.set(t * 0.6 + i, i * 2, t * 0.4); o.scale.setScalar(2.6) }}><primitive object={bit} attach="geometry" /></Agnir><Merki position={[0, 2.5, 0]} texti="Albúmín" flokkur="daufur" /><Merki position={[0.4, -0.5, 2.4]} hlid={90} texti="Bilirúbín" flokkur="lina fremst" /></>}
    {st === 2 && <><mesh geometry={H2.hepat} material={fr} scale={[6.6, 4, 2.4]} position={[0, 0, -1]} raycast={() => null} /><mesh material={kj} position={[-4, -1.8, -1]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh><group ref={bi}><Gulur /><group ref={g1} scale={0.34}><Sameind s={GLUK} r={0.36} /></group><group ref={g2} scale={0.34}><Sameind s={GLUK} r={0.36} /></group></group><Merki position={[-3.2, 2.2, 0.6]} texti="Glúkúrónsýra kemur frá báðum endum" flokkur="daufur" /><Merki position={[3.2, -3.7, 1.6]} hlid={0} texti="Út í gallið" flokkur="fremst" /></>}
    {st === 3 && <><mesh geometry={gorn} material={gm} rotation={[0.25, 0, 0]} raycast={() => null} />
      <Agnir n={44} litur={LITIR.bakt} ljos={0.2} f={(i, t, o) => { o.position.set(-4.5 + 9 * slembi(i, 1), -1.3 + 2.3 * slembi(i, 2), -1.2 + 1.8 * slembi(i, 3)); o.position.x += 0.4 * Math.sin(t * 0.7 + i * 2); o.position.y += 0.2 * Math.sin(t * 0.9 + i); o.rotation.set(0.4 * Math.sin(t + i), 0, i * 1.7 + 0.3 * Math.sin(t * 1.1 + i)) }}><capsuleGeometry args={[0.13, 0.42, 8, 16]} /></Agnir>
      <Agnir n={170} litur="#fff" lita={(i, c) => { const u = (slembi(i, 4) + BK.t * 0.06) % 1; c.set('#ff9d2e').lerp(BK.a, mjuk(0.3, 0.45, u)).lerp(BK.b, mjuk(0.62, 0.82, u)) }} ljos={0.25} f={(i, t, o) => { BK.t = t; const u = (slembi(i, 4) + t * 0.06) % 1, upp = i % 5 === 0 && u > 0.5; o.position.set(-7 + 14 * u, -1.1 + 2 * slembi(i, 5) + (upp ? (u - 0.5) * 7 : 0), -0.9 + 1.8 * slembi(i, 6)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (upp ? 0.8 - u : 1 - u) * 8) < 0 ? 0 : Math.min(1, u * 10, (upp ? 0.8 - u : 1 - u) * 8)) }}><icosahedronGeometry args={[0.13, 0]} /></Agnir>
      <Merki position={[-3.2, -1.9, 1]} texti="Bilirúbín" flokkur="daufur" /><Merki position={[0.2, -1.9, 1]} texti="Úróbílínógen" flokkur="daufur" /><Merki position={[3.7, -1.9, 1]} texti="Sterkóbílín" flokkur="fremst" /></>}
    {st === 4 && <group scale={1.55} position={[0, -2.6, 0]}><Likami gula={0} /><Utganga /></group>}
  </group>
}
const BK = { t: 0, a: new THREE.Color('#fff6dc'), b: new THREE.Color('#7a4518') }
const HAEGD = kurva([[0.2, 0.4, 0.6], [-0.75, 0.1, 0.4], [-0.75, 1.15, 0.45], [0, 1, 0.75], [0.8, 1.3, 0.3], [0.8, 0.2, 0.3], [0.1, -0.35, 0], [0, -1.1, -0.1]]), THV = [kurva([[0.2, 0.6, 0.6], [0, 1.9, 0.1], [-0.5, 1.6, -0.35], [-0.3, 0.6, -0.1], [-0.05, -0.35, 0.3], [0, -1.05, 0.35]]), kurva([[0.2, 0.6, 0.6], [0, 1.9, 0.1], [0.6, 1.7, -0.35], [0.35, 0.6, -0.1], [0.05, -0.35, 0.3], [0, -1.05, 0.35]])]
function Utganga() {
  return <><Agnir n={110} litur="#8a5020" ljos={0.35} f={(i, t, o) => { const u = (i / 110 + t * 0.06) % 1; HAEGD.getPoint(u, o.position); o.position.x += 0.12 * (slembi(i, 1) - 0.5); o.position.y += 0.12 * (slembi(i, 2) - 0.5) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir><Agnir n={16} litur="#ffe03c" ljos={0.7} f={(i, t, o) => { THV[i % 2].getPoint((i / 16 + t * 0.07) % 1, o.position) }}><sphereGeometry args={[0.045, 10, 8]} /></Agnir>
    <Merki position={[0.75, 0.9, 0.5]} hlid={70} texti="Brúnt, með hægðum" flokkur="lina fremst" /><Merki position={[-0.5, 1.55, -0.2]} hlid={-70} texti="Um 5% um nýrun" flokkur="lina" /></>
}

/* ---------- Líkaminn með gulu ---------- */
type Stadur = 'blod' | 'lifur' | 'gangur'
function Likami({ gula, valid, onVelja, ljos, rett }: { gula: number; valid?: Stadur | null; onVelja?: (s: Stadur) => void; ljos?: boolean; rett?: Stadur }) {
  const L = useNet('likami'), F = useNet('liffaeri'), g = useLifur(), hud = useMemo(() => glerefni('#caa7b8', 0.4), []), m2 = useMemo(() => glerefni('#ffb59e', 0.45), []), nyra = useVef({ a: '#8c3a34', b: '#5c1f1c', tid: 4, hryf: 0.01 }), k = useMjukt(gula, 1.2), litir = useMemo(() => [new THREE.Color('#caa7b8'), new THREE.Color('#ffc21a')], [])
  useFrame(() => { (hud.uniforms.c.value as THREE.Color).copy(litir[0]).lerp(litir[1], k.current); hud.uniforms.s.value = 0.4 + 0.35 * k.current })
  const l = (s: Stadur) => (valid === s ? 1 : 0)
  return <group>
    <mesh geometry={L.hud} material={hud} raycast={() => null} renderOrder={8} />{[F.smatharmar, F.ristill, F.thvagbladra].map((x, i) => <mesh key={i} geometry={x} material={m2} raycast={() => null} renderOrder={4} />)}<mesh geometry={L.nyru} material={nyra} raycast={() => null} />
    <Hluti geo={L.milta} gerd={{ a: '#a8324a', b: '#701a30', tid: 4, hryf: 0.01 }} valid={!!l('blod')} onVelja={onVelja && (() => onVelja('blod'))} />
    <group scale={0.4} position={[-0.15, 2.54, 0.146]}><Hluti geo={g.heil} gerd={LIFRARGERD} valid={!!l('lifur')} birta={valid === 'gangur' ? 0.4 : 0.85} onVelja={onVelja && (() => onVelja('lifur'))} /><Hluti geo={g.gallbladra} gerd={GALLGERD} valid={!!l('gangur')} onVelja={onVelja && (() => onVelja('gangur'))} /><Aed geo={g.r0} litur={LITIR.gall} att={-1} onVelja={onVelja && (() => onVelja('gangur'))} />{rett === 'gangur' && <mesh position={[-0.7, -1.75, 0.95]} raycast={() => null}><dodecahedronGeometry args={[0.3, 0]} /><meshPhysicalMaterial color="#e0b84a" emissive="#ff5a1a" emissiveIntensity={0.4} /></mesh>}</group>
    {ljos && <Blaaljos />}
    {onVelja && <><Merki position={[0.95, 2.6, -0.2]} hlid={60} texti="Blóðið og miltað" flokkur={`lina ${valid === 'blod' ? 'fremst' : ''}`} onSmell={() => onVelja('blod')} /><Merki position={[-0.95, 2.7, 0.7]} hlid={-60} texti="Lifrarfrumurnar" flokkur={`lina ${valid === 'lifur' ? 'fremst' : ''}`} onSmell={() => onVelja('lifur')} /><Merki position={[-0.42, 1.8, 0.6]} hlid={-90} texti="Gallgangurinn" flokkur={`lina ${valid === 'gangur' ? 'fremst' : ''}`} onSmell={() => onVelja('gangur')} /></>}
  </group>
}
function Blaaljos() {
  return <group><pointLight position={[0, 3, 3.5]} color="#3a7bff" intensity={90} distance={9} />
    <Agnir n={90} litur="#6fa0ff" ljos={1} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.5) % 1, y = 1.2 + 3 * slembi(i, 3); o.position.set((slembi(i, 2) - 0.5) * 2.6, lerp(5, y, u), lerp(4.1, 0.75, u)); o.rotation.x = Math.atan2(5 - y, 3.35); o.scale.set(1, 1, 6 * Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.022, 8, 6]} /></Agnir></group>
}

/* ---------- Spæjarinn ---------- */
interface Mal { n: string; saga: string; f: number; s: number; thvag: string; froda: string; haegd: string; hn: string; uro: string; st: Stadur; rett: [string, string, string]; vis: [string, string]; barn?: boolean }
const MAL: Mal[] = [
  { n: 'Fullorðin manneskja, þreytt og föl', saga: 'Hún varð gul á nokkrum dögum og er mjög þreytt. Þvagið er ekki dökkt.', f: 4.2, s: 0.3, thvag: '#e8c33a', froda: '#ffffff', haegd: '#4a2710', hn: 'Dökkbrúnar', uro: 'Mikill', st: 'blod', rett: ['Rauð blóðkorn springa', 'Lifrin er heilbrigð en hefur ekki undan. Nær allt bilirúbínið er ósamtengt og fast á albúmíni, svo það kemst ekki í þvagið. Meira berst í þarmana og þess vegna verður til meira af úróbílínógeni.', 'Gu 841, 842; Gr 341'], vis: ['Skoðaðu tölurnar. Nær allt bilirúbínið er ósamtengt. Er lifrin búin að fá það í hendurnar?', 'Gu 841'] },
  { n: 'Fullorðin manneskja með verk undir rifjum', saga: 'Verkurinn kom í hviðum hægra megin eftir máltíð. Nú er húðin gul og hægðirnar ljósar.', f: 0.8, s: 8.5, thvag: '#7a3a10', froda: '#ffd400', haegd: '#cfc3ab', hn: 'Leirlitar', uro: 'Enginn', st: 'gangur', rett: ['Steinn stíflar gallganginn', 'Lifrin vann sína vinnu og tengdi bilirúbínið, en það komst ekki út. Það lak aftur í blóðið og þaðan í þvagið. Ekkert barst í þarmana, svo hægðirnar misstu litinn.', 'Gu 841, 842; Gr 341'], vis: ['Leirlitar hægðir þýða að ekkert bilirúbín kemst í þarmana. Hvar gæti það stoppað?', 'Gu 842'] },
  { n: 'Fullorðin manneskja, nýkomin úr ferðalagi', saga: 'Hún er með ógleði, slöpp og aum undir rifjum. Lifrarensímin ALT og AST eru mjög há í blóðinu.', f: 3.4, s: 4.8, thvag: '#8a4a18', froda: '#ffdf3a', haegd: '#a88658', hn: 'Ljósari en venjulega', uro: 'Breytilegur', st: 'lifur', rett: ['Lifrarbólga', 'Skaddaðar frumur ráða illa við bæði að tengja bilirúbín og koma því út í gallið. Báðar gerðir safnast því upp. ALT og AST leka úr frumunum.', 'Ro 606; Gu 841; Go 474'], vis: ['Báðar gerðirnar eru háar og lifrarensím leka út í blóðið. Hvaða frumur eru þá skaddaðar?', 'Ro 606'] },
  { n: 'Nýfætt barn, þriggja daga', saga: 'Barnið drekkur vel en húðin er orðin gulleit.', f: 7, s: 0.3, thvag: '#f2e08a', froda: '#ffffff', haegd: '#8a5a24', hn: 'Eðlilegar', uro: 'Ekki mælt', st: 'lifur', barn: true, rett: ['Lifrin er ekki tilbúin', 'Ensímin sem tengja bilirúbín þroskast á fyrstu tveimur vikunum. Næstum öll nýfædd börn fá því væga gulu. Ef gildið verður mjög hátt getur bilirúbín sest í heilann og þess vegna er fylgst með því.', 'Ro 256, 606'], vis: ['Blóðkornin og gangarnir eru í lagi. Hvað er ekki fullþroskað hjá nýfæddu barni?', 'Ro 606'] },
]
const Froda = ({ m, hrist }: { m: Mal; hrist: number }) => <div className="thvagglas" key={hrist}><i style={{ background: m.thvag }}>{hrist > 0 && Array.from({ length: 16 }, (_, i) => <u key={i} style={{ left: `${4 + 88 * slembi(i, 1)}%`, bottom: `${72 + 26 * slembi(i, 2)}%`, width: 9 + 8 * slembi(i, 3), animationDelay: `${0.5 * slembi(i, 4)}s`, background: m.froda }} />)}</i><span>Þvag</span></div>
const Magn = ({ n, v, c }: { n: string; v: number; c: string }) => <div><span>{n}</span><i><u style={{ width: `${Math.min(100, v * 10)}%`, background: c }} /></i><b>{v.toFixed(1).replace('.', ',')}</b></div>

/* ---------- Flipinn ---------- */
const HORN: Record<Syn, Horn> = { bladran: { fra: MJO ? [0.5, -1.2, 21] : [0.6, 1, 17.5], a: [0.5, MJO ? -1.8 : 0, 0] }, hringur: { fra: MJO ? [0.2, 0, 21] : [0.6, 0.2, 22], a: [0, -0.4, 0] }, leid: { fra: MJO ? [0.2, 0.6, 18] : [0.4, 0.9, 17], a: [0, 0, 0] }, spaejari: { fra: MJO ? [0.2, 1.8, 15.5] : [0.5, 3, 14.5], a: [0, MJO ? 1.1 : 2.6, 0] } }
const OXLHORN: Horn = { fra: MJO ? [-0.4, 3.9, 13] : [-0.6, 3.9, 13], a: [-0.2, 3.4, 0] }
export default function Gall({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['bladran', 'hringur', 'leid', 'spaejari'] as const, 'bladran')), [klst, setKlst] = useState(0), [ors, setOrs] = useState<Orsok[]>([]), [nyjast, setNyjast] = useState<Orsok | null>(null), [mal, setMal] = useState(0), [fast, setFast] = useState(false), [oxl, setOxl] = useState(false), [stn, setStn] = useState(0)
  const [gallid1, setGallid] = useState(true), [spola, setSpola] = useState(false), [hr, setHr] = useState({ n: 1, lifir: true }), [st, setSt] = useState(0)
  const [nr, setNr] = useState(0), [svar, setSvar] = useState<Stadur | null>(null), [hrist, setHrist] = useState(0), [ljos, setLjos] = useState(false), [stig, setStig] = useState(0), [reyndi, setReyndi] = useState(false), [bi, setBi] = useState(7)
  const hreinsa = () => { Object.assign(GB, { klst: 0, sam: 0, sog: 0, steinn: 0, fast: false, o: new Set() }); setKlst(0); setOrs([]); setNyjast(null); setFast(false); setOxl(false); setStn(0); setMal(0) }
  useEffect(() => { hreinsa(); Object.assign(HR2, { u: 0, n: 1, lifir: true }) }, [syn])
  useEffect(() => { if (syn !== 'bladran') return; let sidast = 0; return tifa(() => { GB.sog += ((GB.klst > sidast ? 1 : GB.klst > 0 && GB.klst < 12 ? 0.35 : 0) - GB.sog) * 0.12; sidast = GB.klst; if (GB.o.size && !GB.fast) { GB.steinn = Math.min(1, GB.steinn + 0.0035 * GB.o.size); setStn(Math.round(GB.steinn * 20)) } }, 50) }, [syn])
  // Feit máltíð: CCK kemur, blaðran dregst saman og tæmist nema steinn sitji fastur í hálsinum.
  useEffect(() => { if (!mal) return; let t = 0; const byrjar = GB.klst, stifla = GB.steinn > 0.75; if (stifla) { GB.fast = true; setFast(true) } return tifa(() => { t += 0.05; if (stifla) { GB.sam = 0.25 + 0.2 * Math.sin(t * 3); return } GB.sam = mjuk(0, 1.2, t) * (1 - mjuk(5, 6.5, t)); if (t < 5.2) { GB.klst = byrjar * (1 - mjuk(0.6, 5, t)); setKlst(GB.klst) } if (t > 6.5) { GB.sam = 0; setMal(0) } }, 50) }, [mal])
  useEffect(() => { if (syn !== 'hringur' || !gallid1) return; return tifa(() => { if (!HR2.lifir) { HR2.u = Math.min(1, HR2.u + 0.012); return } HR2.u += spola ? 0.12 : 0.012; if (HR2.u >= 0.74 && HR2.u - (spola ? 0.12 : 0.012) < 0.74 && Math.random() < 0.06) { HR2.lifir = false; HR2.u = 0; setHr({ n: HR2.n, lifir: false }) } else if (HR2.u >= 1) { HR2.u -= 1; HR2.n++; setHr({ n: HR2.n, lifir: true }) } }, 50) }, [syn, gallid1, spola])
  useEffect(() => { if (!ljos) return; return tifa(() => setBi((b) => Math.max(1.4, b - 0.05)), 60) }, [ljos])
  const m = MAL[nr], leyst = svar === m.st, f = m.barn ? bi : m.f, gula = Math.min(1, (f + m.s) / 8), G = (() => { GB.klst = klst; return gallid() })()
  const velja = (s: Stadur) => { if (leyst) return; setSvar(s); if (s === m.st) { if (!reyndi) setStig(stig + 1) } else setReyndi(true) }
  const naest = () => { setNr((nr + 1) % MAL.length); setSvar(null); setHrist(0); setLjos(false); setReyndi(false); setBi(7); if (nr === MAL.length - 1) setStig(0) }
  const kveikja = (o: Orsok) => { const n = ors.includes(o) ? ors.filter((x) => x !== o) : [...ors, o]; setOrs(n); GB.o = new Set(n); setNyjast(n.includes(o) ? o : n.at(-1) ?? null) }
  const blad = <><Takkar merki="Sýn" kostir={[['bladran', 'Gallblaðran'], ['hringur', 'Hringrásin'], ['leid', 'Leið bilirúbíns'], ['spaejari', 'Spæjarinn']]} gildi={syn} velja={setSyn} />
    {syn === 'bladran' ? <>{klst < 0.5 && !mal && !fast && !nyjast && stn <= 14 && <Mal className="smatt">Þarmarnir þurfa gall til að melta fitu, en aðeins þegar matur kemur. Gallblaðran geymir það á milli mála og þykkir það. <H b="Gu 784, 785" /></Mal>}<h2>{oxl ? 'Af hverju öxlin?' : fast ? 'Steinninn situr fastur' : mal ? 'Fita í skeifugörninni' : stn > 14 ? 'Gallsteinar' : nyjast ? ORSAKIR[nyjast].n : klst < 0.5 ? 'Tóm eftir máltíð' : klst < 7 ? 'Gallið þykknar' : 'Hálfur sólarhringur í poka'}</h2>
      <Mal>{oxl ? <>Ef bólgan nær til lífhimnunnar undir þindinni ertir hún taugar úr mænuhlutum C3 til C5. Húðin yfir öxlinni notar sömu hluta. Heilinn ruglast og finnst verkurinn koma þaðan. <H b="Gr 341" /></> : fast ? <>Blaðran reynir að tæma sig en kemst ekki framhjá steininum. Samdrátturinn veldur miklum verk. <H b="Gr 341" /></> : mal ? <>Þarmurinn sendir hormónið CCK út í blóðið. Blaðran dregst saman og hringvöðvinn slaknar. Eftir fituríka máltíð tæmist hún á um klukkustund. <H b="Gu 785" /></> : nyjast ? <>{ORSAKIR[nyjast].x} <H b="Gu 786" /></> : <>Slímhúðin dælir natríum út og klóríð og vatn elta. Gallsöltin sitja eftir. Oftast þéttist gallið um fimmfalt en mest tuttugufalt. <H b="Gu 784" /></>}</Mal>
      {!oxl && !fast && <><Sledi n="Tími frá máltíð" gildi={`${Math.round(klst)} klst.`} v={klst} set={(v) => { GB.klst = v; setKlst(v) }} max={12} step={0.1} /><div className="maelar thett"><div><span>Frá lifur</span><b>{Math.round(G.buid)} ml</b></div><div><span>Í blöðru</span><b>{Math.round(G.v)} ml</b></div><div><span>Styrkur</span><b>{Math.round(G.c)}×</b></div></div></>}
      <div className="takkar">{fast ? <><button type="button" className="adal" onClick={() => setOxl(!oxl)}>{oxl ? 'Aftur að blöðrunni' : 'Hvar finnst verkurinn?'}</button><button type="button" onClick={hreinsa}>Byrja aftur</button></> : <><button type="button" className="adal" disabled={!!mal || klst < 1} onClick={() => setMal(mal + 1)}>Feit máltíð</button>{(ors.length > 0 || stn > 0) && <button type="button" onClick={hreinsa}>Byrja aftur</button>}</>}</div>
      {!fast && <><Mal className="smatt">Fjórar orsakir gallsteina. Kveiktu á þeim og sjáðu hvað gerist. <H b="Gu 786" /></Mal><div className="valkostir i-rod" role="group" aria-label="Orsakir gallsteina">{(Object.keys(ORSAKIR) as Orsok[]).map((o) => <button key={o} type="button" aria-pressed={ors.includes(o)} onClick={() => kveikja(o)}>{ORSAKIR[o].n}</button>)}</div></>}
      {stn > 14 && !fast && <Mal className="smatt">Um 80% gallsteina á Vesturlöndum eru úr kólesteróli. Hvað gerist núna ef þú borðar feita máltíð? <H b="Ro 639" /></Mal>}</>
    : syn === 'hringur' ? <><h2>{!gallid1 ? 'Hvað ef gallið vantar?' : hr.lifir ? `Hringur ${hr.n}` : `Þín entist í ${hr.n} ${hr.n % 10 === 1 && hr.n !== 11 ? 'hring' : 'hringi'}`}</h2><Mal>{!gallid1 ? <>Þá haldast fitudroparnir stórir og ensímin komast illa að þeim. Allt að 40% af fitunni tapast með hægðum. Þetta gerist til dæmis þegar steinn stíflar gallganginn. K-vítamín leysist í fitu og tapast líka, svo blóðið getur farið að storkna illa. <H b="Gu 458, 785" /></> : hr.lifir ? <>Fylgdu einni gallsaltsameind. Þarmurinn sogar 94% upp aftur í hverri ferð og portæðin skilar þeim til lifrarinnar. <H b="Gu 785" /></> : <>Hún slapp út með hægðunum. Að meðaltali fer hver sameind um 17 hringi og lifrin býr til nýjar í stað þeirra sem tapast. <H b="Gu 785" /></>}</Mal>
      <div className="maelar thett"><div><span>Gallsölt í umferð</span><b>{gallid1 ? 'um 2,5 g' : '0 g'}</b></div><div><span>Fita sem tapast</span><b style={{ color: gallid1 ? undefined : '#ff8a6a' }}>{gallid1 ? 'lítil' : 'allt að 40%'}</b></div></div>
      <div className="takkar"><button type="button" className="adal" onClick={() => setGallid(!gallid1)}>{gallid1 ? 'Hvað ef gallið vantar?' : 'Fá gallið aftur'}</button>{gallid1 && (hr.lifir ? <button type="button" aria-pressed={spola} onClick={() => setSpola(!spola)}>Spóla</button> : <button type="button" onClick={() => { Object.assign(HR2, { u: 0, n: 1, lifir: true }); setHr({ n: 1, lifir: true }) }}>Senda aðra</button>)}</div></>
    : syn === 'leid' ? <>{st === 0 && <Mal className="smatt">Bilirúbín er gult úrgangsefni sem verður til á hverjum degi. Komist það ekki út verður húðin gul. Fylgdu því alla leið. <H b="Gu 840, 841" /></Mal>}<h2>{SKREF[st].t}</h2><Mal>{SKREF[st].x} <H b={SKREF[st].b} /></Mal><div className="takkar"><button type="button" disabled={!st} onClick={() => setSt(st - 1)}>Til baka</button>{st < SKREF.length - 1 ? <button type="button" className="adal" onClick={() => setSt(st + 1)}>Næsta skref</button> : <button type="button" className="adal" onClick={() => setSyn('spaejari')}>Leysa málin</button>}</div><Mal className="smatt">Skref {st + 1} af {SKREF.length}. {SKREF[st].lit}.</Mal></>
    : <><h2>{leyst ? m.rett[0] : `Mál ${nr + 1}: af hverju gul?`}</h2><Mal>{leyst ? <>{m.rett[1]} <H b={m.rett[2]} /></> : svar ? <>{m.vis[0]} <H b={m.vis[1]} /></> : <><b>{m.n}.</b> {m.saga} Ýttu á staðinn þar sem vandinn er.</>}</Mal>
      <div className="lifrarsyni"><Froda m={m} hrist={hrist} /><div><i className="haegdir" style={{ background: m.haegd }} /><span>{m.hn} hægðir</span></div><button type="button" onClick={() => setHrist(hrist + 1)}>Hrista þvagið</button></div>
      {hrist > 0 && <Mal className="smatt">{m.froda === '#ffffff' ? 'Froðan er hvít. Það er ekkert samtengt bilirúbín í þvaginu.' : 'Froðan er skærgul. Samtengt bilirúbín er komið í þvagið.'} <H b="Gu 842" /></Mal>}
      <div className="bilimagn"><Magn n="Ósamtengt" v={f} c="#ff9d2e" /><Magn n="Samtengt" v={m.s} c={LITIR.thvag} /><small>mg/dl í blóði. Alls er eðlilegt undir 1,2. Úróbílínógen í þvagi: {m.uro.toLowerCase()}. <H b="Ro 605" /></small></div>
      {leyst && m.barn && <><div className="takkar"><button type="button" className="adal" aria-pressed={ljos} onClick={() => setLjos(!ljos)}>{ljos ? 'Slökkva ljósið' : 'Kveikja á bláu ljósi'}</button></div>{ljos && <Mal className="smatt">Ljósið breytir lögun bilirúbínsins í húðinni. Þá skilst það auðveldlega út. <H b="Ro 256" /></Mal>}</>}
      {leyst && <div className="takkar"><button type="button" className={m.barn ? undefined : 'adal'} onClick={naest}>{nr < MAL.length - 1 ? 'Næsta mál' : 'Byrja aftur'}</button><span className="smatt">{stig} af {nr + 1} í fyrstu tilraun</span></div>}
      {!leyst && !svar && <Mal className="smatt">Tilbúin dæmi, ekki raunverulegt fólk.{m.barn && ' Myndin sýnir fullorðinn líkama.'}</Mal>}</>}</>
  const lys: Record<Syn, string> = { bladran: 'Opin gallblaðra þar sem gall þéttist', hringur: 'Gallsölt fara hring milli lifrar og þarma', leid: SKREF[st].t, spaejari: 'Glær líkami með gulri húð og líffærum sem má velja' }
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'leid' ? st : syn === 'spaejari' ? `${nr}${svar}` : syn === 'bladran' ? `${fast}${oxl}` : ''}`} blad={blad}>
    <Strigi key={syn + (oxl ? 'o' : '')} horn={oxl ? OXLHORN : HORN[syn]} hlidrun={0.11} ljomi={0.3} min={5} max={40} lysing={oxl ? 'Verkur frá gallblöðru finnst í öxl' : lys[syn]}><Suspense fallback={null}>
      {syn === 'bladran' ? (oxl ? <Oxl /> : <Bladran key={String(fast)} onSteinn={() => setOxl(true)} />) : syn === 'hringur' ? <Hringras gallid={gallid1} /> : syn === 'leid' ? <Leidin st={st} /> : <Likami gula={gula} valid={svar} onVelja={velja} ljos={ljos} rett={leyst ? m.st : undefined} />}
    </Suspense></Strigi>
  </Leiksvid>
}
