import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import CYP from '../../data/mork/cyp2d6.json'
import GOGN from '../../data/mork/tamoxifen.json'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Gangur } from '../../sjukdomar/vefir/brjostakrabbamein'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'

const LYF = '#4aa8ff', ESTR = '#ffd24a', ER = '#c878b8', H12 = '#ff9a3c', HJALP = '#7fd88a', BREMS = '#9a94a8'
const D = GOGN as unknown as { est: Sameind; oht: Sameind; h1: P3; h2: P3; q2: [number, number, number, number]; festa: P3; byrjun: P3; hjalp: P3 }
const midja = (m: Sameind): P3 => [1, 2, 3].map((k) => m.a.reduce((s, a) => s + (a[k] as number), 0) / m.a.length) as P3
const faera = (m: Sameind, c: P3): Sameind => ({ ...m, a: m.a.map((a) => [a[0], a[1] - c[0], a[2] - c[1], a[3] - c[2]]) }) as Sameind
const ME = midja(D.est), ML = midja(D.oht), EST = faera(D.est, ME), OHT = faera(D.oht, ML)
/** OH-hópurinn sem lifrin bætir á er súrefni númer 14 í skránni. Án hans er sameindin tamoxífen. */
const OH = 14, TAM: Sameind = { a: OHT.a.filter((_, i) => i !== OH), t: OHT.t.filter((t) => !t.includes(OH)).map((t) => t.map((k) => (k > OH ? k - 1 : k))) } as Sameind

/* ---------- Rofinn: tólfta helixið er lok sem ræður hvort viðtakinn er virkur ---------- */
const QA = new THREE.Quaternion(), QB = new THREE.Quaternion(...D.q2), QO = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, -0.9, 0.7)), OPID: P3 = [D.h1[0] - 0.75, D.h1[1] + 0.95, D.h1[2] + 1.05]
export function Rofinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-tamoxifen'), T = useTimi(lyf), h = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), k = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0)
  const e = useVef({ a: ER, b: '#5f2c62', tid: 2.4, hryf: 0.03 }), h12 = useVef({ a: H12, b: '#a8501a', tid: 4, hryf: 0.03 }), hj = useVef({ a: HJALP, b: '#2f7a48', tid: 4, hryf: 0.03 }), b = useMemo(() => new THREE.Vector3(), []), m = lyf ? ML : ME
  useFrame(() => {
    const t = T.current, u = mjuk(0.2, 2.2, t), s = mjuk(2.6, 4.2, t), M = lyf ? D.h2 : D.h1
    if (l.current) { l.current.position.set(lerp(m[0] - 2.4, m[0], u), lerp(m[1] - 1.3, m[1], u), lerp(m[2] + 2.6, m[2], mjuk(0.9, 2.2, t))); l.current.rotation.set((1 - u) * 1.6, (1 - u) * 1.2, (1 - u) * 2); l.current.scale.setScalar(Math.max(0.001, Math.min(1, t * 2))) }
    if (h.current) { const sv = 0.05 * Math.sin(t * 1.7) * (1 - s); h.current.position.set(lerp(OPID[0], M[0], s) + sv, lerp(OPID[1], M[1], s) + sv, lerp(OPID[2], M[2], s) + 0.35 * Math.sin(s * Math.PI)); h.current.quaternion.copy(QO).slerp(lyf ? QB : QA, s) }
    // Hjálparpróteinið leitar að grópinni. Með lyfinu er helixið þar fyrir og það fer aftur.
    if (k.current) { const q = lyf ? ((t - 4.8 + 5) % 5) : 0, inn = lyf ? (t < 4.8 ? 0 : 0.68 * mjuk(0, 1.8, q) * (1 - mjuk(2.3, 4.4, q))) : mjuk(4.6, 6.4, t); k.current.position.set((1 - inn) * (sima ? 1.5 : 1.9), (1 - inn) * -0.9, (1 - inn) * 1.3); k.current.rotation.set((1 - inn) * 0.5, 0, (1 - inn) * 0.6) }
    const n = t < 2.4 ? 0 : t < 4.8 ? 1 : 2; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  return <group position={sima ? [-0.1, 1.05, 0] : [0.6, 0.05, 0]} rotation={[0.12, sima ? 0.3 : 0.38, 0]} scale={sima ? 0.66 : 1.12}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#e8bfe0" />
    <group ref={l}><Lyfjasameind m={lyf ? OHT : EST} r={0.075} kol={lyf ? LYF : ESTR} /></group>
    <group ref={h}><mesh geometry={g.h12} material={h12} raycast={() => null} /></group>
    {/* Lykkjan sem tengir lokið við viðtakann */}
    <Agnir n={13} litur={H12} ljos={0.05} r={0.075} f={(i, _t, o) => { const q = h.current; if (!q) return false; const w = i / 12; b.set(...D.byrjun).applyQuaternion(q.quaternion).add(q.position); const f = D.festa; o.position.set(lerp(f[0], b.x, w), lerp(f[1], b.y, w) + 0.25 * Math.sin(w * Math.PI), lerp(0.62, b.z, w) + 0.5 * Math.sin(w * Math.PI)) }} />
    <group ref={k}><mesh geometry={g.hjalp} material={hj} raycast={() => null} /><group position={[D.hjalp[0] + 0.75, D.hjalp[1] - 0.3, D.hjalp[2] + 0.35]}><mesh material={hj} scale={[0.62, 0.52, 0.5]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group></group>
    <Merki position={[-1.35, -1.15, 0.4]} hlid={sima ? -10 : -80} texti="Estrógenviðtaki" flokkur={sima ? '' : 'lina'} />
    {st === 0 && <Merki position={[OPID[0], OPID[1] + 0.25, OPID[2]]} hlid={sima ? 0 : -70} texti="Lokið er opið" flokkur={sima ? '' : 'lina'} />}
    {st > 0 && <Merki position={lyf ? [D.h2[0], D.h2[1] + 0.35, D.h2[2] + 0.4] : [D.h1[0] - 0.1, D.h1[1] + 0.35, D.h1[2] + 0.4]} hlid={sima ? 0 : lyf ? 90 : -90} texti={lyf ? 'Lokið lendir í grópinni' : 'Lokið lokast'} flokkur={sima ? 'fremst' : 'lina fremst'} />}
    <Merki position={[m[0], m[1] - 0.1, m[2] + 0.2]} hlid={sima ? -24 : -130} texti={lyf ? 'Lyfið' : 'Estrógen'} flokkur="lina" />
    {st > 1 && <Merki position={[D.hjalp[0] + 0.7, D.hjalp[1] - (sima ? 1.7 : 0.95), 1.8]} hlid={sima ? 0 : 20} texti={lyf ? 'Hjálparprótein kemst ekki að' : 'Hjálparprótein sest'} flokkur={sima ? '' : 'lina'} />}
  </group>
}

/* ---------- Vefirnir: sama lyf, ólík hjálparprótein í brjósti og legi ---------- */
const RNAF = (u: number, o: THREE.Vector3) => o.set(3.7 - 0.4 * Math.sin(u * 2.4) - 1.6 * u, -0.3 - 1.7 * u + 0.18 * Math.sin(u * 13), 0.55 + 0.25 * Math.sin(u * 7))
const HRV = 9
function Gen({ lyf, a, n, p, k, hlid }: { lyf: boolean; a: boolean; n: string; p: P3; k: number; hlid: boolean }) {
  const g = useNet('mark-tamoxifen'), T = useTimi(lyf), ko = useRef<THREE.Group>(null), pol = useRef<THREE.Group>(null)
  const er = useVef({ a: ER, b: '#5f2c62', tid: 2.4, hryf: 0.03 }), dna = useVef({ a: '#e0a070', b: '#8a5030', tid: 3, hryf: 0.02 }), hj = useVef({ a: a ? HJALP : BREMS, b: a ? '#2f7a48' : '#4a4658', tid: 3, hryf: 0.08 }), po = useVef({ a: '#e6b84c', b: '#8a5a1c', tid: 2.6, hryf: 0.1 })
  useFrame(() => { const t = T.current, s = mjuk(1.2, 2.8, t), q = a ? mjuk(2.8, 4.2, t) : 0
    if (ko.current) { ko.current.position.set(lerp(3.4, a ? 1.6 : 0, s), lerp(6.4, a ? 4.9 : 5.6, s) + 0.05 * Math.sin(t * 1.5), 0.6); ko.current.scale.setScalar(Math.max(0.001, Math.min(1, t * 0.9))) }
    if (pol.current) { pol.current.position.set(3.7 + (1 - q) * 1.4, (1 - q) * 1.3 + 0.03 * Math.sin(t * 3), 0.1); pol.current.scale.setScalar(Math.max(0.001, q)) } })
  const lengd = () => { const q = T.current - 4; return q < 0 || !a ? 0 : Math.min(1, (q % HRV) / 6) }
  return <group position={p} scale={k}>
    <mesh geometry={g.er} material={er} raycast={() => null} /><mesh geometry={g.dbd} material={er} raycast={() => null} /><mesh geometry={g.dna} material={dna} raycast={() => null} />
    {/* Hengslin milli bindihlutanna */}
    <Agnir n={22} litur={ER} ljos={0} r={0.13} f={(i, t, o) => { const h = i % 2 ? 1 : -1, u = Math.floor(i / 2) / 10; o.position.set(h * lerp(0.75, 0.62, u) + 0.1 * Math.sin(u * 9 + t * 0.7), lerp(1.65, 2.45, u), 0.12 * Math.cos(u * 8)) }} />
    {/* Efnið sem situr í viðtakanum: gult er estrógen og blátt er lyfið */}
    <Agnir key={String(lyf)} n={2} litur={lyf ? LYF : ESTR} ljos={0.7} f={(i, t, o) => { const h = i ? 1 : -1, u = mjuk(0, 1.3, T.current); o.position.set(h * lerp(3.6, 1.05, u), lerp(5.6, 3.9, u), 1.75); o.rotation.set(t * 0.3, i, 0.4); o.scale.setScalar(1 + 0.06 * Math.sin(t * 2 + i)) }}><capsuleGeometry args={[0.2, 0.5, 8, 16]} /></Agnir>
    <group ref={ko}><mesh material={hj} scale={a ? [1.35, 0.95, 0.8] : [1.6, 0.8, 0.8]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group>
    <group ref={pol} scale={0.001}><mesh material={po} scale={[0.7, 0.8, 0.7]} raycast={() => null}><icosahedronGeometry args={[1, 7]} /></mesh></group>
    <Helix f={RNAF} n={44} litir={['#ff9a5a', '#ff9a5a']} r={0.22} snun={30} einn k={0.085} syna={(u) => u < lengd()} />
    <Merki position={hlid ? [-3.6, 4.6, 0.4] : [-2.6, 6.9, 0]} texti={n} flokkur="fremst" />
    <Merki position={[a ? 2.6 : 1.9, a ? -1.9 : -1.5, 0.5]} texti={a ? 'Genið er lesið' : 'Genið er lokað'} flokkur={a ? '' : 'daufur'} />
  </group>
}
export function Vefirnir({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), v = String(lyf)
  return <group position={sima ? [0.2, 0, 0] : [0.75, 0, 0]}>
    <Gen key={'b' + v} lyf={lyf} a={!lyf} n="Fruma í brjósti" p={sima ? [0, 1.45, 0] : [-1.95, -1.2, 0]} k={sima ? 0.2 : 0.4} hlid={sima} />
    <Gen key={'l' + v} lyf={lyf} a n="Fruma í legi" p={sima ? [0, -0.25, 0] : [2.35, -1.2, 0]} k={sima ? 0.2 : 0.4} hlid={sima} />
  </group>
}

/** Mjólkurgangurinn úr Sjúkdómum: mein sem vex út án lyfs og viðtakar uppteknir með lyfi. */
export const Meinid = ({ lyf }: Senueigindi) => <Gangur s={1} stig={lyf ? 6 : 3} />

/* ---------- Lifrarensímið: tamoxífen fær OH-hóp og verður miklu sterkara ---------- */
const V = CYP.vasi as P3, HRL = 6.5
export function Lifrin({ lyf }: Senueigindi) {
  const g = useNet('mark-cyp2d6'), sima = useThree((s) => s.size.width < s.size.height), T = useTimi(lyf), a = useRef<THREE.Group>(null), oh = useRef<THREE.Group>(null), hem = useRef<THREE.Group>(null), [st, setSt] = useState(0), sid = useRef(0)
  const e = useVef({ a: '#b98a5a', b: '#5d3c22', tid: 2.2, hryf: 0.03 }), heme = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e2483a', roughness: 0.35, clearcoat: 0.6, emissive: '#e2483a', emissiveIntensity: 0.25 }), []), gl = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ff6a5a', emissive: '#ff3a2a', emissiveIntensity: 0.9, roughness: 0.4 }), [])
  const z = V[2] + 0.35, x0 = sima ? -2.1 : -3.5, x1 = sima ? 2.2 : 3.2
  useFrame(() => {
    const t = T.current, q = t % HRL, inn = mjuk(0, 2.2, q), ut = mjuk(3.4, 5.8, q), bur = Math.min(1, q * 2.5) * (1 - mjuk(6, 6.45, q))
    if (a.current) {
      if (lyf) { const f = 0.62 * mjuk(0, 2.2, q) * (1 - mjuk(3, 5.8, q)); a.current.position.set(lerp(x0, V[0], f), lerp(1.3, V[1], f), lerp(z + 0.9, z, f)); a.current.rotation.set(0.2, 0.3 * Math.sin(t * 0.6), 0.5 - f) }
      else { a.current.position.set(ut > 0 ? lerp(V[0], x1, ut) : lerp(x0, V[0], inn), ut > 0 ? lerp(V[1], -1, ut) : lerp(1.3, V[1], inn), z + 0.9 * (ut > 0 ? ut : 1 - inn)); a.current.rotation.set(0.2, 0.5 * (1 - inn) + ut * 0.6, 0.5 * (1 - inn) + ut * 0.3) }
      a.current.scale.setScalar(Math.max(0.001, bur * 0.95))
    }
    if (oh.current) oh.current.scale.setScalar(Math.max(0.001, lyf ? 0 : mjuk(2.5, 3.1, q) * (1 + 0.5 * Math.sin(Math.PI * mjuk(2.5, 3.6, q)))))
    if (hem.current) { hem.current.visible = lyf; const u = mjuk(0, 1.4, t); hem.current.position.set(lerp(2.6, V[0], u), lerp(2.2, V[1], u), z); hem.current.rotation.z = 0.7 + (1 - u) * 2 }
    const n = q < 2.6 ? 0 : 1; if (n !== sid.current) { sid.current = n; setSt(n) }
  })
  const o = OHT.a[OH].slice(1) as P3
  return <group position={sima ? [0.1, 1.05, 0] : [1, 0.05, 0]} scale={sima ? 0.62 : 1.05}>
    <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#f0dcc2" /><mesh geometry={g.heme} material={heme} raycast={() => null} />
    <group ref={a}><Lyfjasameind m={TAM} r={0.075} kol={LYF} /><group ref={oh} position={o}><mesh material={gl} raycast={() => null}><sphereGeometry args={[0.13, 20, 14]} /></mesh></group></group>
    <group ref={hem} visible={false}><mesh raycast={() => null}><capsuleGeometry args={[0.17, 0.5, 10, 20]} /><meshPhysicalMaterial color="#c9b0ff" emissive="#7a4ae0" emissiveIntensity={0.35} roughness={0.35} clearcoat={0.7} /></mesh></group>
    {/* Lyf í blóðinu í kring: blátt er tamoxífen, rauðu punktarnir merkja virka formið */}
    <Agnir n={26} litur={LYF} ljos={0.3} f={(i, t, q) => { const w = slembi(i, 1632) * 6.283 + t * 0.03, r = 2.5 + 1.1 * slembi(i, 1633); q.position.set(Math.cos(w) * r, Math.sin(w) * r * 0.85, -0.7 - 1.1 * slembi(i, 1634)); q.rotation.set(t * 0.4 + i, i, 0) }}><capsuleGeometry args={[0.07, 0.16, 8, 14]} /></Agnir>
    <Agnir n={26} litur="#ff6a5a" ljos={0.6} f={(i, t, q) => { if (slembi(i, 1635) > (lyf ? 0.2 : 0.75)) return false; const w = slembi(i, 1632) * 6.283 + t * 0.03, r = 2.5 + 1.1 * slembi(i, 1633); q.position.set(Math.cos(w) * r, Math.sin(w) * r * 0.85, -0.55 - 1.1 * slembi(i, 1634)) }}><sphereGeometry args={[0.085, 16, 12]} /></Agnir>
    <Merki position={[0.9, 0.85, 0.7]} hlid={sima ? 20 : 90} texti="CYP2D6" flokkur={sima ? '' : 'lina'} />
    <Merki position={lyf ? [V[0], V[1] - 0.1, z + 0.2] : [V[0], V[1] - 0.25, z + 0.3]} hlid={sima ? 20 : 150} texti={lyf ? 'Annað lyf stíflar ensímið' : st ? 'OH-hópur bætist við' : 'Hemhópur'} flokkur={lyf || st ? 'lina fremst' : 'lina'} />
    <Merki position={[sima ? -1.2 : -2.9, sima ? 2.35 : 2.05, 0.6]} texti="Tamoxífen" flokkur="daufur" />
    {!lyf && <Merki position={[sima ? 1.3 : 2.8, sima ? -2.1 : -1.75, 0.6]} texti="Virkt form" flokkur={st ? '' : 'daufur'} />}
  </group>
}

/** Dauðsföll af völdum meinsins eftir 5 og 15 ár, með og án tamoxífens í um fimm ár. */
export function Lifun() {
  const X = (n: number) => 40 + n * 7.4, R: [string, number, number][] = [['Eftir 5 ár', 12, 9], ['Eftir 15 ár', 33, 24]]
  return <svg viewBox="0 0 340 150" className="ferilgraf" role="img" aria-label="Dáin af völdum brjóstakrabbameins af hverjum 100. Eftir 5 ár 12 án lyfs og 9 með lyfi. Eftir 15 ár 33 án lyfs og 24 með lyfi.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Dáin úr meininu af hverjum 100</text>
    {R.map(([t, a, b], i) => { const y = 38 + i * 58; return <g key={t}><text x="14" y={y - 5}>{t}</text>{([[a, '#9aa4b8', 'án lyfs'], [b, LYF, 'með lyfi']] as [number, string, string][]).map(([v, c, m], j) => <g key={m}><rect x="14" y={y + j * 18} width={X(v) - 40} height="13" rx="6" fill={c} /><text x={X(v) - 18} y={y + 11 + j * 18} style={{ fill: c }}>{v} {m}</text></g>)}</g> })}
  </svg>
}
