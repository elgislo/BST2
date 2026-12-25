/** Senur ofskynjunarefna: lokið yfir LSD, takturinn í heilaberki, sveppurinn og hraðinn. Allt er eigin smíð nema LSD-sameindin, sem er úr mældum atómhnitum. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import lsd from '../data/mork/lsd.json'
import { Himna, Lyfjasameind, type Sameind } from '../lyfin/Senur'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Ferlar, useMjor, useVaegi, type Ferilgerd, type Senulisti } from './Senur'

const lerp = THREE.MathUtils.lerp, EFNI = '#ffd24a', SERO = '#7fb8ff', BOD = '#ffe07a', FOSFAT = '#ff8a3c', EITUR = '#ff4a4a'

/* ---------- Lokið: hluti viðtakans leggst yfir LSD ---------- */
// Sjö þræðir viðtakans standa í hring og vasinn er efst á milli þeirra. Fremstu þræðirnir eru styttri svo sjáist inn.
const THRAEDIR = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + (i / 7) * Math.PI * 2 + 0.45; return { x: Math.cos(a) * 1.05, z: -Math.sin(a) * 0.85, l: -Math.sin(a) > 0.35 ? 1.7 : 3 } })
function Lokid({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), fast = () => Math.min(1, v.b.current + v.c.current), lok = useRef<THREE.Group>(null), lyf = useRef<THREE.Group>(null), k = useRef(0), hel = useVef({ a: '#8f9bff', b: '#3f478f', tid: 2.6, hryf: 0.02 })
  const lokform = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0.35, 0.45, 0.35], [1.05, 0.55, 0.55], [1.7, 0.35, 0.35], [2.1, 0, 0]].map(([x, y, z]) => new THREE.Vector3(x, y, z))), 60, 0.17, 14), [])
  useFrame(({ clock }, dt) => {
    k.current = (k.current + Math.min(dt, 0.05) * 0.4) % 1
    const f = fast(), t = clock.elapsedTime
    if (lok.current) lok.current.rotation.z = lerp(1.25 + 0.12 * Math.sin(t * 1.3), 0.02 + 0.03 * Math.sin(t * 2), f)
    if (lyf.current) { lyf.current.visible = f > 0.03; lyf.current.position.y = lerp(4.4, 1.35, f); lyf.current.rotation.z = 0.06 * Math.sin(t * 1.7) }
  })
  // Serótónín situr aðeins augnablik í vasanum í hverri umferð.
  const inni = () => mjuk(0.22, 0.32, k.current) * (1 - mjuk(0.5, 0.58, k.current))
  return (
    <group position={mjor ? [0.2, 0.9, 0] : [0.9, -0.1, 0]} scale={mjor ? 0.52 : 0.92} rotation={[0.12, -0.1, 0]}>
      <Himna r={mjor ? 4.6 : 5.6} gat={1.5} h={0.9} />
      {THRAEDIR.map((q, i) => <mesh key={i} position={[q.x, q.l / 2 - 1.75, q.z]} material={hel} raycast={() => null}><capsuleGeometry args={[0.27, q.l, 10, 20]} /></mesh>)}
      <group ref={lok} position={[-1.05, 1.95, 0.35]}><mesh geometry={lokform} raycast={() => null}><meshPhysicalMaterial color="#ff9ad0" emissive="#ff9ad0" emissiveIntensity={0.25} roughness={0.4} clearcoat={0.5} /></mesh></group>
      <group ref={lyf} position={[0, 1.35, 0.35]} scale={1.5}><Lyfjasameind m={lsd.lyf as unknown as Sameind} r={0.085} /></group>
      <Agnir n={1} litur={SERO} ljos={0.8} r={0.22} f={(_i, _t, o) => { if (v.a.current < 0.05) return false; const u = k.current, i = mjuk(0.05, 0.27, u), ut = mjuk(0.52, 0.8, u); o.position.set(lerp(1.8, 0, i) - 2.4 * ut, lerp(4.2, 1.35, i) + 2.8 * ut, 0.4); o.scale.setScalar(v.a.current * Math.min(1, u * 12, (1 - u) * 6)) }} />
      <Agnir n={26} litur={SERO} ljos={0.45} r={0.12} f={(i, t, o) => { o.position.set((slembi(i, 1) - 0.5) * 8 + 0.15 * Math.sin(t * 0.7 + i), 2.7 + slembi(i, 2) * 1.9 + 0.1 * Math.cos(t + i), (slembi(i, 3) - 0.5) * 1.6) }} />
      {/* LSD á sveimi. Fáar sameindir eru eftir þegar frá líður. */}
      <Agnir n={18} litur={EFNI} ljos={0.6} f={(i, t, o) => { if (slembi(i, 4) > v.b.current + 0.15 * v.c.current) return false; o.position.set((slembi(i, 5) - 0.5) * 7.5, 2.8 + slembi(i, 6) * 1.7 + 0.1 * Math.sin(t + i), (slembi(i, 7) - 0.5) * 1.6); o.rotation.set(t * 0.4 + i, i, 0) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
      {/* Boðin inni í frumunni */}
      <Agnir n={70} litur={BOD} ljos={0.95} r={0.085} f={(i, t, o) => { if (slembi(i, 8) > Math.max(fast(), 0.75 * v.a.current * inni())) return false; const u = (slembi(i, 9) + t * 0.32) % 1; o.position.set((slembi(i, 10) - 0.5) * (0.7 + 4.5 * u), -1.7 - 1.9 * u, 0.4 + (slembi(i, 11) - 0.5) * 0.9); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
      <Merki position={[st ? -0.2 : -0.8, st ? 2.35 : 3.6, 0.8]} hlid={mjor ? -10 : -70} texti={st ? 'Lokið er lagst yfir' : 'Lok viðtakans er opið'} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[0.35, 1.35, 0.6]} hlid={mjor ? 20 : 90} texti={['Serótónín stoppar stutt', 'LSD situr fast', 'LSD er enn í vasanum'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
      <Merki position={[1.2, -2.35, 0.6]} hlid={mjor ? 10 : 60} texti={['Stutt boð', 'Stöðug boð', 'Boðin halda áfram'][st]} flokkur={st ? 'lina fremst' : 'lina'} />
    </group>
  )
}

/* ---------- Börkurinn: samstilltur taktur leysist upp ---------- */
const PYR = Array.from({ length: 16 }, (_, i) => { const r = i % 2, k = Math.floor(i / 2); return { x: -4.3 + k * 1.22 + r * 0.6, y: -1.1 + (slembi(i, 1) - 0.5) * 0.35, z: r ? -0.9 : 0.5, f: slembi(i, 2) * 6.28, h: 0.7 + slembi(i, 3) * 1.6 } })
const rennt = (p: number[][], n = 60, k = 72) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(n), k); g.computeVertexNormals(); return g }
function Borkur({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), g = useMemo(() => rennt([[0.001, -0.42], [0.3, -0.4], [0.4, -0.22], [0.27, 0.15], [0.12, 0.55], [0.06, 1.1], [0.045, 2.1]], 40, 24), []), l = useMemo(() => ({ kold: new THREE.Color('#5a4a9e'), heit: new THREE.Color(BOD) }), []), T = useRef(0)
  useFrame(({ clock }) => { T.current = clock.elapsedTime })
  // Virkni frumu i: allar í sama takti án efnis en hver í sínum takti í vímu.
  const slag = (i: number) => { const t = T.current, s = Math.max(0, Math.sin(t * 2.2)) ** 3, q = PYR[i], o = Math.max(0, Math.sin(t * 2.2 * q.h * 1.6 + q.f)) ** 2; return lerp(s, o, v.b.current) }
  const lina = (x: number, t: number) => lerp(0.55 * Math.sin(x * 2.1 - t * 2.2), 0.2 * Math.sin(x * 5.3 - t * 3.1) + 0.16 * Math.sin(x * 9.1 + t * 4.3) + 0.12 * Math.sin(x * 2.7 - t * 1.3), v.b.current)
  return (
    <group position={mjor ? [0.2, 0.85, 0] : [0.9, 0.1, 0]} scale={mjor ? 0.5 : 0.84} rotation={[0.16, -0.14, 0]}>
      <Agnir n={16} litur="#fff" ljos={0.05} lita={(i, c) => { c.copy(l.kold).lerp(l.heit, slag(i)) }} f={(i, _t, o) => { const q = PYR[i]; o.position.set(q.x, q.y, q.z); o.scale.setScalar(1.12) }}><primitive object={g} attach="geometry" /></Agnir>
      {/* Griplur neðst og efst */}
      {[-1, 1].map((h) => <Agnir key={h} n={16} litur="#7a68c4" ljos={0.15} f={(i, _t, o) => { const q = PYR[i]; o.position.set(q.x + h * 0.42, q.y - 0.55, q.z); o.rotation.set(0, 0, h * 0.95) }}><capsuleGeometry args={[0.04, 0.7, 6, 8]} /></Agnir>)}
      {[-1, 1].map((h) => <Agnir key={h + 5} n={16} litur="#7a68c4" ljos={0.15} f={(i, _t, o) => { const q = PYR[i]; o.position.set(q.x + h * 0.2, q.y + 2.55, q.z); o.rotation.set(0, 0, -h * 0.7) }}><capsuleGeometry args={[0.035, 0.6, 6, 8]} /></Agnir>)}
      <Agnir n={16} litur="#7a68c4" ljos={0.15} f={(i, _t, o) => { const q = PYR[i]; o.position.set(q.x, q.y - 1.15, q.z) }}><cylinderGeometry args={[0.035, 0.03, 1.5, 8]} /></Agnir>
      {/* Efnið á frumunum og glútamat sem losnar á milli þeirra */}
      <Agnir n={32} litur={EFNI} ljos={0.8} f={(i, t, o) => { const b = v.b.current, q = PYR[i % 16]; if (b < 0.04) return false; o.position.set(q.x + (i < 16 ? 0.24 : -0.2), q.y + 0.35 + (i < 16 ? 0 : 0.6) + (1 - b) * 2, q.z + 0.2); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(b) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
      <Agnir n={110} litur="#7ee0a0" ljos={0.7} r={0.055} f={(i, t, o) => { if (slembi(i, 20) > 0.2 + 0.8 * v.b.current) return false; const a = PYR[i % 16], b = PYR[(i * 7 + 3) % 16], u = (slembi(i, 21) + t * 0.22) % 1; if (Math.abs(a.x - b.x) > 3.2) return false; o.position.set(lerp(a.x, b.x, u), lerp(a.y, b.y, u) + 0.7 * Math.sin(u * 3.14) + 0.2, lerp(a.z, b.z, u) + 0.3); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
      {/* Heilaritið fyrir ofan */}
      <Agnir n={260} litur={BOD} ljos={0.9} r={0.045} f={(i, t, o) => { const x = -5 + (i / 259) * 10; o.position.set(x, 3 + lina(x, t), 0) }} />
      <Merki position={[-3.2, 3.9, 0]} hlid={mjor ? 10 : 30} texti={st ? 'Takturinn leysist upp' : 'Heilarit: jafn taktur'} flokkur={st ? 'fremst' : ''} />
      <Merki position={[2.9, -1, 0.9]} hlid={mjor ? 0 : 60} texti={st ? 'Hver fruma í sínum takti' : 'Frumurnar vinna saman'} flokkur={st ? 'lina fremst' : 'lina'} />
      {st > 0 && <Merki position={[-1.9, 0.4, 0.8]} hlid={mjor ? -10 : 60} texti="Meira glútamat" flokkur="lina" />}
      <Merki position={[-2.4, -2.9, 0.5]} texti="Taugafrumur í heilaberki" flokkur="daufur" />
    </group>
  )
}

/* ---------- Sveppurinn: psílósíbín verður psílósín, eða rangur sveppur ---------- */
const LIFRARF = Array.from({ length: 10 }, (_, i) => { const r = i < 3 ? 0 : i < 7 ? 1 : 2, k = i - [0, 3, 7][r]; return { x: 1.55 + k * 1.02 + (r === 1 ? -0.5 : 0), y: 1 - r * 0.95, n: slembi(i, 1) } })
function Sveppur({ x, z = 0, s = 1 }: { x: number; z?: number; s?: number }) {
  const hattur = useVef({ a: '#b98a5a', b: '#6e4526', tid: 1.8, hryf: 0.03, tvihlida: true }), stafur = useVef({ a: '#eadfc8', b: '#a89878', tid: 4, hryf: 0.02 })
  const g = useMemo(() => ({ h: rennt([[0.001, 1.15], [0.35, 1.08], [0.8, 0.75], [1.12, 0.22], [1.2, -0.08], [1.1, -0.1], [0.8, 0.08], [0.22, 0.14]]), s: rennt([[0.2, 0.2], [0.17, -0.8], [0.19, -1.9], [0.3, -2.6], [0.24, -2.9], [0.001, -2.95]]) }), [])
  return <group position={[x, 0.75, z]} scale={s}>
    <mesh geometry={g.h} material={hattur} raycast={() => null} /><mesh geometry={g.s} material={stafur} raycast={() => null} />
    <Agnir n={46} litur="#7a5a40" ljos={0.05} f={(i, _t, o) => { const a = (i / 46) * 6.283; o.position.set(Math.cos(a) * 0.66, -0.03, Math.sin(a) * 0.66); o.rotation.set(0, -a, 0) }}><boxGeometry args={[0.85, 0.2, 0.018]} /></Agnir>
  </group>
}
function Sveppurinn({ st }: { st: number }) {
  const mjor = useMjor(), v = useVaegi(st), ensim = useRef<THREE.Group>(null), frumur = useRef<THREE.Group>(null), l = useMemo(() => ({ heil: new THREE.Color('#c4564a'), daud: new THREE.Color('#4d4648') }), [])
  useFrame(({ clock }) => {
    if (ensim.current) { ensim.current.visible = v.b.current > 0.04; ensim.current.scale.setScalar(Math.max(0.01, v.b.current)); ensim.current.rotation.z = 0.08 * Math.sin(clock.elapsedTime * 2) }
    if (frumur.current) { frumur.current.visible = v.c.current > 0.04; frumur.current.scale.setScalar(Math.max(0.01, v.c.current)) }
  })
  // Sameindin fer úr sveppnum til hægri. Fosfatið losnar þegar hún fer fram hjá ensíminu.
  const ferd = (i: number, t: number) => { const u = (i / 22 + t * 0.075) % 1; return { u, x: lerp(-1.3, 4, u), y: 0.7 + 0.5 * Math.sin(u * 5 + i) * (1 - mjuk(0.3, 0.45, u) * (1 - mjuk(0.55, 0.7, u))), z: 0.7 + (slembi(i, 5) - 0.5) * 0.5 } }
  const iSvepp = (i: number, t: number, x: number, o: THREE.Object3D) => { const a = slembi(i, 6) * 6.283 + t * 0.1, r = 0.3 + 0.65 * slembi(i, 7); o.position.set(x + Math.cos(a) * r, 1.05 + (1 - r) * 0.75 * slembi(i, 8), 0.2 + Math.abs(Math.sin(a)) * r + 0.35) }
  return (
    <group position={mjor ? [0.1, 0.95, 0] : [0.5, 0.35, 0]} scale={mjor ? 0.5 : 0.92} rotation={[0.1, -0.08, 0]}>
      <Sveppur x={-2.4} /><Sveppur x={-3.7} z={-0.9} s={0.72} />
      <Agnir n={20} litur={EFNI} ljos={0.6} r={0.1} f={(i, t, o) => { const m = Math.max(v.a.current, 0.5 * v.b.current); if (slembi(i, 9) > m) return false; iSvepp(i, t, -2.4, o) }} />
      <Agnir n={20} litur={FOSFAT} ljos={0.6} r={0.075} f={(i, t, o) => { const m = Math.max(v.a.current, 0.5 * v.b.current); if (slembi(i, 9) > m) return false; iSvepp(i, t, -2.4, o); o.position.x += 0.15; o.position.y += 0.06 }} />
      {/* Í líkamanum */}
      <Agnir n={22} litur={EFNI} ljos={0.8} r={0.13} f={(i, t, o) => { if (slembi(i, 10) > v.b.current) return false; const q = ferd(i, t); o.position.set(q.x, q.y, q.z); o.scale.setScalar(Math.min(1, q.u * 10, (1 - q.u) * 8)) }} />
      <Agnir n={22} litur={FOSFAT} ljos={0.7} r={0.095} f={(i, t, o) => { if (slembi(i, 10) > v.b.current) return false; const q = ferd(i, t), f = mjuk(0.5, 0.85, q.u); o.position.set(q.x + 0.19 - 0.6 * f, q.y + 0.08 - 2.3 * f, q.z); o.scale.setScalar(Math.min(1, q.u * 10) * (1 - mjuk(0.75, 0.88, q.u))) }} />
      <group ref={ensim} position={[1.35, 0.7, 0.1]}>{[-1, 1].map((h) => <mesh key={h} position={[0, h * 0.62, 0]} rotation={[0, 0, h * 0.3]} raycast={() => null}><sphereGeometry args={[0.62, 32, 24]} /><meshPhysicalMaterial color="#5f8ee0" roughness={0.45} clearcoat={0.4} /></mesh>)}</group>
      {/* Rangur sveppur: eitrið fer í lifrarfrumur */}
      <Agnir n={20} litur={EITUR} ljos={0.8} r={0.1} f={(i, t, o) => { if (slembi(i, 9) > v.c.current) return false; iSvepp(i, t, -2.4, o) }} />
      <Agnir n={34} litur={EITUR} ljos={0.8} r={0.09} f={(i, t, o) => { if (slembi(i, 11) > v.c.current) return false; const u = (slembi(i, 12) + t * 0.12) % 1, q = LIFRARF[i % 10]; o.position.set(lerp(-1.4, q.x, u), lerp(1, q.y, u) + 0.5 * Math.sin(u * 3.14), 0.75); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
      <group ref={frumur}>
        <Agnir n={10} litur="#fff" ljos={0.03} lita={(i, c) => { c.copy(l.heil).lerp(l.daud, mjuk(0.25 + 0.4 * LIFRARF[i].n, 0.65 + 0.35 * LIFRARF[i].n, v.c.current)) }} f={(i, _t, o) => { const q = LIFRARF[i]; o.position.set(q.x, q.y, 0); o.rotation.set(Math.PI / 2, Math.PI / 6, 0) }}><cylinderGeometry args={[0.56, 0.56, 0.5, 6]} /></Agnir>
        <Agnir n={10} litur="#f2c9a0" ljos={0.15} r={0.19} f={(i, _t, o) => { const q = LIFRARF[i]; o.position.set(q.x, q.y, 0.24) }} />
      </group>
      <Merki position={[-2.4, 2.3, 0.3]} hlid={mjor ? 0 : 20} texti={['Psílósíbín í sveppnum', 'Psílósíbín er forlyf', 'Eitraður sveppur'][st]} flokkur={st === 2 ? 'fremst' : ''} />
      {st === 1 && <Merki position={[1.35, mjor ? 3.2 : 2.3, 0.4]} texti="Ensím klippir fosfat af" flokkur="fremst" />}
      {st === 1 && <Merki position={[mjor ? 2.6 : 3.4, -0.7, 0.7]} texti="Psílósín, virka efnið" flokkur="" />}
      {st === 2 && <Merki position={[2.6, -1.9, 0.4]} texti="Lifrarfrumur deyja" flokkur="fremst" />}
    </group>
  )
}

/* ---------- Hraðinn ---------- */
const bunga = (t: number, a: number, p: number, q: number, e: number) => (t < p ? mjuk(a, p, t) : t < q ? 1 : 1 - mjuk(q, e, t))
const TIMAR: [number, number, number, number][] = [[20, 200, 330, 690], [20, 90, 130, 330], [15, 100, 190, 520], [0, 6, 9, 50]]
const OFF: Ferilgerd = {
  V: [{ n: 'LSD', c: '#ffd24a' }, { n: 'Sveppir', c: '#e8a06a' }, { n: 'NBOMe', c: '#ff5a6a' }, { n: 'Salvía', c: '#6fe08a' }], TX: 720, tikk: [0, 180, 360, 540, 720], titill: 'Styrkur áhrifanna', eining: (t) => `${t / 60} klst.`,
  f: (t, k) => 0.9 * bunga(t, ...TIMAR[k]),
  hamark: (k) => [265, 110, 145, 8][k], merki: ['Varir í 10 til 12 tíma', 'Varir í um 4 tíma', 'Varir í 3 til 10 tíma', 'Hámark á nokkrum mínútum'],
}

export const SENUR_OF: Senulisti = {
  lokid: { S: Lokid, horn: { fra: [1.2, 2, 14.5], a: [0.5, 0.2, 0] } },
  borkur: { S: Borkur, horn: { fra: [1.4, 1.8, 14.5], a: [0.5, 0.3, 0] } },
  sveppur: { S: Sveppurinn, horn: { fra: [1, 1.2, 14], a: [0.5, 0, 0] } },
  hradiOf: { S: ({ st }) => <Ferlar st={st} g={OFF} />, horn: { fra: [1.4, 1.4, 14.5], a: [0.5, -0.1, 0] } },
}
