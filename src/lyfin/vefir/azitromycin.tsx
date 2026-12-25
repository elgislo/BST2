import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import SAETI from '../../data/mork/azitsaeti.json'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { type P3, Blodrur, lerp } from './sameiginlegt/grunnur'
import { AZI, Lyfagnir, R, Ribosom } from './sameiginlegt/ribosom'

const LYF = '#ffb02e', HYLKI = <capsuleGeometry args={[0.06, 0.12, 8, 14]} />

/* ---------- Göngin í netkorninu ---------- */
export function Gongin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.9)
  return <group position={sima ? [0.2, 0.95, 0] : [1.35, 0, 0]} scale={sima ? 0.205 : 0.375}>
    <Ribosom lyf={lyf} stopp="gong">
      <Lyfagnir a={R.azi.a} litur={LYF} f={() => { const f = 1 - mjuk(0, 0.8, K.current); return { k: 1.5 * Math.min(1, K.current * 2), d: [-0.4 * f, 3 * f, 4 * f] } }} />
    </Ribosom>
    <Merki position={sima ? [3.4, 0.9, 0.2] : [3.2, 3.2, 0.2]} hlid={60} texti="Stóra einingin" flokkur="lina daufur" />
    <Merki position={[-0.8, 5.9, 0.4]} hlid={-70} texti={lyf ? 'Göngin tæmast' : 'Keðjan kemur út'} flokkur="lina" />
    <Merki position={[AZI[0] - 0.2, AZI[1] + (lyf ? 0.2 : 0.9), AZI[2] + 0.4]} hlid={-110} texti={lyf ? 'Lyfið þrengir göngin' : 'Göngin'} flokkur="lina fremst" />
    <Merki position={[R.mr[0][0] + 3, R.mr[0][1], 3.4]} hlid={60} texti="mRNA" flokkur="lina" />
    <Merki position={[2.4, -5.6, 3]} hlid={70} texti="Litla einingin" flokkur="lina daufur" />
  </group>
}

/* ---------- Vefurinn geymir lyfið ---------- */
const BF: [number, number, number, number][] = [[-3.1, 1.75, -0.5, 0.22], [-2.3, -0.35, 0, -0.12], [1.5, -0.75, -0.4, 0.14]], NL = 7, SYK: P3 = [2.6, 1.75, 0.1], ND = 5, NB = 26, AEDY = -2.75
/** Löng og grönn bandvefsfruma sem mjókkar til beggja enda. */
const spola = () => { const g = new THREE.SphereGeometry(1, 72, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), m = 0.16 + 0.62 * Math.pow(1 - Math.abs(x), 1.15); p.setXYZ(i, x * 2.35, p.getY(i) * m + 0.12 * Math.sin(x * 3.1), p.getZ(i) * m) } g.computeVertexNormals(); return g }
const korn = (b: number, j: number, t: number): P3 => { const [x, y, z, h] = BF[b], a = j / (NL - 1) * 2 - 1, lx = a * 1.25 + 0.05 * Math.sin(t * 0.7 + j * 2 + b), ly = 0.26 * Math.sin(j * 2.4 + b) * (1 - 0.6 * Math.abs(a)) + 0.12 * Math.sin(lx * 1.3) + 0.03 * Math.cos(t + j), c = Math.cos(h), s = Math.sin(h); return [x + lx * c - ly * s, y + lx * s + ly * c, z + 0.32] }
/** Leið daufkyrnings úr æðinni að bakteríunum. */
const ganga = (i: number, t: number): { p: P3; u: number } => { const u = (i / ND + t * 0.045) % 1, v = mjuk(0.02, 0.62, u), a = i * 2.51; return { u, p: [lerp(-0.2 + i * 0.75, SYK[0] + 1.15 * Math.cos(a), v) + 0.16 * Math.sin(u * 19 + i), lerp(AEDY + 0.1, SYK[1] + 0.85 * Math.sin(a), v) + 0.1 * Math.cos(u * 23), 0.45] } }
export function Birgdir({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.45), b = useNet('blodfrumur'), g = useMemo(spola, []), tt = useRef(0), kjr = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  const gler = useMemo(() => { const m = (color: string, opacity: number) => new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.3, clearcoat: 0.7, depthWrite: false }); return { bf: m('#e0a08a', 0.4), nf: m('#cbb8ff', 0.4), lk: m('#fff0c0', 0.35) } }, []), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), kn = useVef({ a: '#6a48b0', b: '#3a2470', tid: 3, hryf: 0.03, gljai: 0.4 })
  useFrame((_, dt) => { tt.current += Math.min(dt, 0.05); const m = kjr.current; if (!m) return; for (let i = 0; i < ND; i++) { const { p, u } = ganga(i, tt.current); o.position.set(...p); o.rotation.set(0.2, 0, i + tt.current * 0.1); o.scale.setScalar(0.46 * Math.min(1, u * 14, (1 - u) * 12)); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true })
  const lifir = (i: number) => 1 - mjuk(0, 0.12, K.current * 1.1 - 0.35 - 0.6 * slembi(i, 1387)) * (i > 6 ? 1 : 0)
  return <group position={sima ? [0, 0.75, 0] : [1.1, 0.15, 0]} scale={sima ? 0.4 : 0.84}>
    <Aedabutur y={AEDY} r={0.62} l={14} korn={34} />
    {BF.map(([x, y, z, h], i) => <group key={i} position={[x, y, z]} rotation={[0, 0, h]}><mesh geometry={g} material={gler.bf} renderOrder={3} raycast={() => null} /><mesh material={kj} position={[0.05, 0, -0.12]} scale={[0.5, 0.3, 0.3]} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh></group>)}
    {/* Leysikornin í bandvefsfrumunum fyllast af lyfi */}
    <Blodrur n={BF.length * NL} e={gler.lk} f={(i, t, q) => { q.position.set(...korn(Math.floor(i / NL), i % NL, t)); q.scale.setScalar(0.62 + 0.3 * K.current) }} />
    <Agnir n={BF.length * NL * 5} litur={LYF} ljos={0.55} f={(i, t, q) => { const j = Math.floor(i / 5), p = korn(Math.floor(j / NL), j % NL, t), a = i * 2.4 + t * 0.4, s = mjuk(0.1 + 0.6 * slembi(i, 1388), 0.3 + 0.6 * slembi(i, 1388), K.current); if (s < 0.02) return false; q.position.set(p[0] + 0.11 * Math.cos(a), p[1] + 0.11 * Math.sin(a), p[2] + 0.05); q.rotation.set(0, 0, a); q.scale.setScalar(0.85 * s) }}>{HYLKI}</Agnir>
    {/* Úr blóðinu í frumurnar */}
    <Agnir n={34} litur={LYF} ljos={0.6} f={(i, t, q) => { if (K.current < 0.03) return false; const u = (slembi(i, 1389) + t * 0.09) % 1, m = korn(i % 3, i % NL, t), x0 = m[0] + (slembi(i, 1390) - 0.5) * 2; q.position.set(lerp(x0, m[0], u) + 0.15 * Math.sin(t + i), lerp(AEDY, m[1], u), 0.5); q.rotation.set(0, 0, i + t); q.scale.setScalar(K.current * Math.min(1, u * 8, (1 - u) * 6)) }}>{HYLKI}</Agnir>
    {/* Daufkyrningar bera lyfið á sýkingarstaðinn */}
    <Agnir n={ND * 9} litur={LYF} ljos={0.55} f={(i, t, q) => { const { p, u } = ganga(i % ND, tt.current), k = Math.floor(i / ND), a = k * 2.4, los = k < 5 ? mjuk(0.66, 0.9, u) : 0, r = 0.12 + 0.24 * Math.sqrt(k / 9) + los * 0.7; q.position.set(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, p[2] + 0.22); q.rotation.set(0, 0, a + t); q.scale.setScalar(0.85 * K.current * Math.min(1, u * 14, (1 - u) * 10)) }}>{HYLKI}</Agnir>
    <instancedMesh ref={kjr} args={[b.neutrofill, kn, ND]} frustumCulled={false} raycast={() => null} />
    <Blodrur n={ND} e={gler.nf} f={(i, t, q) => { const { p, u } = ganga(i, tt.current), s = Math.min(1, u * 14, (1 - u) * 12) * 1.95; q.position.set(...p); q.scale.set(s * (1 + 0.1 * Math.sin(t * 2 + i)), s * (1 - 0.08 * Math.sin(t * 2 + i)), s) }} />
    <Agnir n={NB} litur="#5fbf6a" ljos={0.15} f={(i, t, q) => { const a = i * 2.4, r = 0.24 * Math.sqrt(i + 0.4), s = lifir(i); if (s < 0.02) return false; q.position.set(SYK[0] + r * Math.cos(a) + 0.04 * Math.sin(t + i), SYK[1] + 0.8 * r * Math.sin(a) + 0.04 * Math.cos(t * 0.8 + i), SYK[2] + 0.2 * Math.sin(i * 1.7)); q.rotation.set(0, 0.2, i * 1.3 + 0.2 * Math.sin(t * 0.6 + i)); q.scale.setScalar(s) }}><capsuleGeometry args={[0.1, 0.24, 10, 20]} /></Agnir>
    <Merki position={[BF[0][0] - 0.6, BF[0][1] + 0.1, 0.4]} hlid={sima ? 14 : -60} texti="Bandvefsfruma" flokkur="lina daufur" />
    {lyf && <Merki position={[BF[1][0] - 0.3, BF[1][1] - 0.2, 0.5]} hlid={sima ? 165 : -130} texti="Lyfið safnast í leysikorn" flokkur="lina fremst" />}
    <Merki position={sima ? [SYK[0] + 0.3, SYK[1] - 1.35, 0.4] : [SYK[0] + 0.1, SYK[1] + 0.35, 0.4]} hlid={60} texti={lyf ? 'Færri bakteríur' : 'Bakteríur'} flokkur={sima ? '' : 'lina'} />
    <Merki position={sima ? [1.9, -1.75, 0.6] : [3.7, -1.55, 0.6]} texti={lyf ? 'Daufkyrningar bera lyfið' : 'Daufkyrningar'} flokkur="" />
    <Merki position={[-3.4, AEDY, 0.7]} texti={lyf ? 'Lítið í blóðinu' : 'Æð'} flokkur="daufur" />
  </group>
}

/* ---------- Metýlhóparnir sem hleypa lyfinu ekki að ---------- */
const S = SAETI as unknown as { azi: Sameind; vatn: P3; metyl: [string, number, number, number][]; n: Record<string, Sameind>; nofn: Record<string, string[]>; azinofn: string[] }
const st = (a: [string, number, number, number]): P3 => [a[1], a[2], a[3]], N6 = st(S.n['2058'].a[S.nofn['2058'].indexOf('N6')]), OP = st(S.n['2505'].a[S.nofn['2505'].indexOf('OP1')]), N3 = st(S.azi.a[S.azinofn.indexOf('N3A')]), ME = S.metyl.filter((a) => a[0] === 'C').map(st)
/** Vetnistengi: punktalína milli tveggja atóma. */
const TENGI: [P3, P3][] = [[N6, S.vatn], [OP, S.vatn], [N3, S.vatn]], NP = 6
export function Metyl({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.8), l = useRef<THREE.Group>(null), T = useRef(0)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); if (!l.current) return; const k = K.current, c = 0.5 - 0.5 * Math.cos(T.current * 0.8), f = k * (0.35 + 0.65 * c); l.current.position.set(0.7 * f, -0.3 * f, 2.6 * f); l.current.rotation.set(0.25 * f, 0.35 * f * Math.sin(T.current * 0.5), 0.02 * Math.sin(T.current * 1.4)) })
  return <group position={sima ? [-0.1, 1.05, 0] : [0.85, -0.3, 0]} scale={sima ? 0.42 : 0.78}>
    {Object.keys(S.n).filter((r) => r !== '2062').map((r) => <Lyfjasameind key={r} m={S.n[r]} r={r === '2058' ? 0.15 : 0.12} kol={r === '2058' ? '#4fc9b0' : '#7f8fc4'} />)}
    <group ref={l}><Lyfjasameind m={S.azi} r={0.16} kol={LYF} /></group>
    {/* Vatnið og tengin þrjú hverfa þegar metýlhóparnir koma */}
    <Agnir n={1} litur="#7fd8ff" ljos={0.5} f={(_i, t, o) => { const s = 1 - mjuk(0, 0.5, K.current); if (s < 0.02) return false; o.position.set(S.vatn[0], S.vatn[1] + 1.4 * (1 - s), S.vatn[2] + 1.6 * (1 - s)); o.scale.setScalar(s * (1 + 0.05 * Math.sin(t * 3))) }}><sphereGeometry args={[0.22, 32, 24]} /></Agnir>
    <Agnir n={TENGI.length * NP} litur="#e8f8ff" ljos={0.8} f={(i, _t, o) => { const s = 1 - mjuk(0, 0.25, K.current); if (s < 0.02) return false; const [a, b] = TENGI[Math.floor(i / NP)], u = 0.2 + 0.52 * (i % NP) / (NP - 1); o.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)); o.scale.setScalar(s) }}><sphereGeometry args={[0.032, 12, 10]} /></Agnir>
    <Agnir n={ME.length} litur="#ff5c8a" ljos={0.4} f={(i, _t, o) => { const s = mjuk(0.2, 0.8, K.current); if (s < 0.02) return false; o.position.set(...ME[i]); o.scale.setScalar(s) }}><sphereGeometry args={[0.24, 32, 24]} /></Agnir>
    <Merki position={[S.n['2058'].a[3][1], S.n['2058'].a[3][2], S.n['2058'].a[3][3]]} hlid={sima ? -12 : -110} texti="A2058 í rRNA" flokkur="lina daufur" />
    {lyf ? <Merki position={[ME[1][0], ME[1][1], ME[1][2] + 0.2]} hlid={sima ? 15 : -50} texti="Metýlhópar" flokkur="lina fremst" /> : <Merki position={[S.vatn[0], S.vatn[1], S.vatn[2] + 0.2]} hlid={sima ? 15 : -40} texti="Vatn heldur í lyfið" flokkur="lina fremst" />}
    <Merki position={sima ? [1.9, -2.6, 1] : [2.5, -2.2, 1]} texti={lyf ? 'Lyfið losnar jafnóðum' : 'Lyfið situr fast'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
