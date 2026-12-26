import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { Bladka, THRJAR } from './turner'
import { FRUMA } from './wiskottaldrich'

const SHP = '#e8a040', RAS = '#d86a80', MEK = '#8a78d8', ERK = '#58a8d0', LYF = '#68c8a0', GRATT = '#5a5470'

/* ---------- Boðkeðjan RAS/MAPK ---------- */
const HL: { n: string; c: string }[] = [{ n: 'SHP2', c: SHP }, { n: 'RAS', c: RAS }, { n: 'MEK', c: MEK }, { n: 'ERK', c: ERK }], HX = [-2.25, -0.75, 0.75, 2.25], HY = [0.55, 0.25, -0.1, -0.5]
function Kedjan({ alltaf, lyf = 0, lykill, merki }: { alltaf: boolean; lyf?: number; lykill: string; merki: string }) {
  const T = 6, tak = useRef(0), ly = useMjukt(lyf, 0.9), al = useMjukt(alltaf ? 1 : 0, 1.2), m = useRef<(THREE.Mesh | null)[]>([]), lok = useRef<THREE.Mesh>(null), L = useMemo(() => HL.map((h) => new THREE.Color(h.c)), []), gra = useMemo(() => new THREE.Color(GRATT), [])
  /* Hver hlekkur kviknar á eftir þeim á undan. Lyfið sest á MEK og dregur úr því sem kemur á eftir. */
  const afl = (i: number) => { const u = (tak.current % T) / T, p = S(u, 0.12 + 0.08 * i, 0.2 + 0.08 * i) * (1 - S(u, 0.42 + 0.06 * i, 0.52 + 0.06 * i)); return Math.max(p, al.current) * (i > 1 ? 1 - 0.75 * ly.current : 1) }
  useFrame((_, dt) => { tak.current += Math.min(dt, 0.05); m.current.forEach((q, i) => { if (!q) return; const k = afl(i), e = q.material as THREE.MeshPhysicalMaterial; e.color.copy(gra).lerp(L[i], 0.2 + 0.8 * k); e.emissive.copy(L[i]); e.emissiveIntensity = 0.3 * k; q.scale.setScalar(0.52 * (1 + 0.08 * k + 0.03 * k * Math.sin(tak.current * 5 + i))) }); if (lok.current) { const k = ly.current; lok.current.visible = k > 0.02; lok.current.position.set(HX[2] + 0.1, HY[2] + 0.55 + 1.4 * (1 - k), 0.35); lok.current.rotation.z = 0.5 + (1 - k) * 2 } })
  return <Rammi y={0.35} snu={[0.1, -0.14, 0]}>
    <Agnir n={104} litur="#b89a6a" ljos={0.04} r={0.1} f={(i, t, o) => { const l = i % 2, k = i >> 1; o.position.set((k - 25.5) * 0.125, 1.55 + 0.26 * (l ? 1 : -1) + 0.02 * Math.sin(t * 1.5 + k), 0) }} />
    <mesh position={[HX[0], 1.75, 0.1]} raycast={() => null}><capsuleGeometry args={[0.16, 1.15, 12, 24]} /><Mott c="#9a90b8" /></mesh><mesh geometry={FRUMA} position={[HX[0], 2.45, 0.1]} scale={0.3} raycast={() => null}><Mott c="#9a90b8" /></mesh>
    {!alltaf && <Agnir n={1} litur="#e8d870" ljos={0.3} f={(_i, _t, o) => { const u = (tak.current % T) / T, a = S(u, 0, 0.12), b = S(u, 0.4, 0.55); o.position.set(HX[0] + 1.3 * (1 - a) - 0.9 * b, 2.8 + 0.5 * (1 - a) + 0.5 * b, 0.2); o.scale.setScalar(Math.min(1, u * 14) * (1 - S(b, 0.7, 1)) + 0.001) }}><dodecahedronGeometry args={[0.18, 0]} /></Agnir>}
    {HL.map((h, i) => <group key={h.n}><mesh ref={(q) => { m.current[i] = q }} geometry={FRUMA} position={[HX[i], HY[i], 0.1]} raycast={() => null}><meshPhysicalMaterial roughness={0.5} clearcoat={0.35} envMapIntensity={0.3} /></mesh><Merki position={[HX[i] + (i === 3 ? 0.3 : 0), HY[i] - 0.82, 0.1]} texti={h.n} flokkur="daufur" /></group>)}
    <Agnir n={48} litur="#fff" lita={(i, c) => { c.copy(L[i % 3]) }} r={0.06} f={(i, t, o) => { const j = i % 3, k = afl(j) * (j === 1 ? 1 : 1); if (slembi(i, 2801) > k) return false; const u = (slembi(i, 2802) + t * 0.6) % 1; o.position.set(HX[j] + 0.45 + 0.6 * u, HY[j] + (HY[j + 1] - HY[j]) * u + (slembi(i, 2803) - 0.5) * 0.35, 0.3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    {/* Kjarninn tekur við boðunum */}
    <mesh position={[0, -4.05, -0.3]} raycast={() => null}><sphereGeometry args={[2.35, 64, 40]} /><meshPhysicalMaterial color="#5a4a88" roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={30} litur={ERK} ljos={0.35} f={(i, t, o) => { const k = afl(3); if (slembi(i, 2804) > k) return false; const u = (slembi(i, 2805) + t * 0.35) % 1; o.position.set(HX[3] - 1.3 * u + (slembi(i, 2806) - 0.5) * 0.5, HY[3] - 0.4 - 1.15 * u, 0.6); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><capsuleGeometry args={[0.04, 0.13, 8, 12]} /></Agnir>
    <mesh ref={lok} raycast={() => null}><capsuleGeometry args={[0.16, 0.42, 14, 28]} /><meshPhysicalMaterial color={LYF} emissive={LYF} emissiveIntensity={0.25} roughness={0.4} clearcoat={0.5} /></mesh>
    <Merki key={lykill} position={[0, -2.95, 0.5]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Bodin = ({ v }: Senueigindi) => <Kedjan alltaf={!!v} lykill={'b' + v} merki={v ? 'Boðin eru of sterk' : 'Boðin kvikna og slokkna'} />
export const Lyfid = ({ v }: Senueigindi) => <Kedjan alltaf lyf={v} lykill={'l' + v} merki={v ? 'Lyfið situr á MEK' : 'Boðin fara óhindrað áfram'} />

/* ---------- SHP2: lok sem á að loka ensíminu ---------- */
export function Shp2({ v }: Senueigindi) {
  const lok = useRef<THREE.Group>(null), op = useRef(0), munnur = useRef<THREE.MeshPhysicalMaterial>(null)
  const nu = (t: number) => { if (v) return 1; const u = (t % 7) / 7; return S(u, 0.35, 0.45) * (1 - S(u, 0.65, 0.78)) }
  useFrame(({ clock }, dt) => { op.current += (nu(clock.elapsedTime) - op.current) * Math.min(1, dt * 5); const k = op.current; if (lok.current) { lok.current.position.set(-0.55 - 1.15 * k, 0.95 + 0.35 * k, 0.25); lok.current.rotation.z = 0.95 * k } if (munnur.current) munnur.current.emissiveIntensity = 0.7 * k })
  const G = useMemo(() => { const g = new THREE.SphereGeometry(1.45, 110, 80), p = g.attributes.position, q = new THREE.Vector3(), a = new THREE.Vector3(-0.42, 0.9, 0.18).normalize(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); const n = q.clone().normalize(), d = n.angleTo(a); q.multiplyScalar(1 - 0.42 * Math.exp(-((d / 0.42) ** 2)) + 0.05 * Math.sin(n.x * 7) * Math.sin(n.y * 6 + 1) * Math.sin(n.z * 7)); p.setXYZ(i, q.x, q.y, q.z) } g.computeVertexNormals(); return { g, a } }, [])
  return <Rammi y={0.3} snu={[0.18, -0.1, 0]}>
    <mesh geometry={G.g} position={[0.35, -0.65, 0]} raycast={() => null}><Mott c={SHP} /></mesh>
    <mesh position={[0.35 + G.a.x * 0.9, -0.65 + G.a.y * 0.9, G.a.z * 0.9]} raycast={() => null}><sphereGeometry args={[0.24, 32, 24]} /><meshPhysicalMaterial ref={munnur} color="#f8e090" emissive="#f8c040" roughness={0.4} /></mesh>
    <group ref={lok}><mesh geometry={FRUMA} scale={[0.72, 0.6, 0.66]} raycast={() => null}><Mott c="#7a90c0" /></mesh><mesh position={[0.18, -0.55, 0]} raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><Mott c="#7a90c0" /></mesh></group>
    <mesh geometry={FRUMA} position={[-1.65, -0.5, -0.35]} scale={[0.62, 0.7, 0.6]} raycast={() => null}><Mott c="#9a88c0" /></mesh>
    {/* Fosfathópar eru klipptir af þegar munnurinn er opinn */}
    <Agnir n={26} litur="#f8e090" ljos={0.35} r={0.075} f={(i, t, o) => { if (slembi(i, 2811) > op.current) return false; const u = (slembi(i, 2812) + t * 0.3) % 1, a = 0.4 + 1.5 * slembi(i, 2813); o.position.set(-0.05 + Math.cos(a) * 2.2 * u, 0.3 + Math.sin(a) * 2.1 * u, 0.5); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Lokið helst opið' : 'Lokið opnast aðeins þegar boð koma'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Lungnalokan ---------- */
export function Lokan({ v }: Senueigindi) {
  const o = useRef(0), w = useMjukt(v ? 0.3 : 0.95, 1.2)
  const takt = (t: number) => { const u = (t * 0.55) % 1; return S(u, 0.08, 0.2) * (1 - S(u, 0.42, 0.54)) }
  useFrame(({ clock }) => { o.current = takt(clock.elapsedTime) * w.current })
  return <Rammi y={0.35} s={0.9} snu={[-0.36, 0.2, 0]}>
    <mesh raycast={() => null}><torusGeometry args={[1.76, 0.17, 28, 96]} /><Mott c="#6a80c0" /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.95]} raycast={() => null}><cylinderGeometry args={[1.78, 1.67, 1.9, 80, 1, true]} /><meshPhysicalMaterial color="#3a4a88" side={THREE.DoubleSide} roughness={0.6} /></mesh>
    {THRJAR.map(([a, b], i) => <group key={i}><Bladka fra={a} til={b} opnun={o} lit={['#c8a0a8', '#b88a98', '#d0acb0'][i]} />{!!v && <group position={[0, 0, 0.12]}><Bladka fra={a} til={b} opnun={o} lit={['#d8b0b0', '#c89aa0', '#e0bcb8'][i]} /></group>}</group>)}
    {/* Samvaxnir jaðrar */}
    {!!v && THRJAR.map(([a], i) => <mesh key={i} position={[Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0.1]} rotation={[0, 0, a + Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.13, 0.75, 12, 24]} /><Mott c="#d8b0b0" /></mesh>)}
    <Agnir n={120} litur="#6a88e0" ljos={0.12} f={(i, t, q) => { const u = (slembi(i, 1) + t * 0.55) % 1; if (o.current < 0.12 && u < 0.6) return false; const r = Math.sqrt(slembi(i, 2)) * (v ? 0.38 + 0.5 * S(u, 0.5, 1) : 1.0), a = slembi(i, 3) * 6.28; q.position.set(Math.cos(a) * r, Math.sin(a) * r, -1.3 + u * 4); q.rotation.set(i, i * 2, 0); const s = Math.min(1, u * 6, (1 - u) * 4); q.scale.set(s, s, s * 0.45) }}><sphereGeometry args={[0.12, 16, 12]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0.2]} texti={v ? 'Þykkar blöðkur og þröngt op' : 'Þunnar blöðkur og vítt op'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þversnið af sleglunum ---------- */
export function Vodvinn({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), vinstri = useRef<THREE.Mesh>(null), n = 96
  const g = useMemo(() => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((n + 1) * 5 * 3), 3)); const f: number[] = []; for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; f.push(a, b, a + 1, b, b + 1, a + 1) } q.setIndex(f); return q }, [])
  /* Vinstri slegill: ytra borð fast, innra borð þrengist þegar veggurinn þykknar og í hverju slagi. */
  useFrame(({ clock }) => { const slag = Math.max(0, Math.sin(clock.elapsedTime * 4.2)) ** 2, p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, veggur = Math.exp(-((Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI)) / 0.9) ** 2)), inn = (1.02 - k.current * (0.34 + 0.24 * veggur)) * (1 - (0.3 + 0.06 * k.current) * slag), ut = 1.5 * (1 - 0.05 * slag) + 0.1 * k.current; const P = [[ut, -0.7], [ut, 0.12], [ut - 0.12, 0.3], [inn + 0.1, 0.3], [inn, -0.7]]; P.forEach(([r, z], j) => p.setXYZ(j * (n + 1) + i, Math.cos(a) * r, Math.sin(a) * r, z)) } p.needsUpdate = true; g.computeVertexNormals(); const N = g.attributes.normal as THREE.BufferAttribute; for (let j = 0; j < 5; j++) { const a = j * (n + 1), b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l) } })
  const haegri = useMemo(() => { const s = new THREE.Shape(); s.absarc(0, 0, 1.55, Math.PI * 0.68, Math.PI * 1.32, false); const e = new THREE.Vector2(Math.cos(Math.PI * 1.32) * 1.55, Math.sin(Math.PI * 1.32) * 1.55); s.bezierCurveTo(e.x - 2.3, e.y - 0.3, e.x - 2.3, -e.y + 0.3, e.x, -e.y); const h = new THREE.Path(); h.moveTo(-1.32, -0.95); h.bezierCurveTo(-2.25, -1.05, -2.25, 1.05, -1.32, 0.95); h.bezierCurveTo(-1.72, 0.45, -1.72, -0.45, -1.32, -0.95); s.holes.push(h); return new THREE.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 48 }) }, [])
  return <Rammi y={0.3} s={1} snu={[-0.4, -0.25, 0]}>
    <group position={[0.6, 0.1, 0]}>
      <mesh ref={vinstri} geometry={g} raycast={() => null}><meshPhysicalMaterial color="#b85a58" roughness={0.55} clearcoat={0.3} envMapIntensity={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={haegri} position={[0, 0, -0.68]} raycast={() => null}><Mott c="#a04a50" /></mesh>
      <mesh position={[0, 0, -0.72]} raycast={() => null}><circleGeometry args={[1.45, 64]} /><meshPhysicalMaterial color="#5a1c24" roughness={0.7} side={THREE.DoubleSide} /></mesh>
    </group>
    <Merki key={v} position={[0, -2.75, 0.3]} texti={v ? 'Þykkur veggur, minna rými' : 'Veggur af venjulegri þykkt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Vöxtur, tölur og erfðir ---------- */
const FLEST = (u: number) => 0.28 + 0.44 * u + 0.16 * S(u, 0.62, 0.86), NOONAN = (u: number) => 0.28 + 0.3 * u + 0.14 * S(u, 0.74, 1)
export const Voxtur = ({ v }: Senueigindi) => <Ferlar v={v} l={[{ f: FLEST, c: '#8a90b8', n: 'Flest börn' }, { f: NOONAN, c: SHP, n: 'Með Noonan' }]} merki={v ? 'Hægari vöxtur og seinni kynþroski' : 'Vaxtarkippur á unglingsárum'} dagar={[[0, 'Fæðing'], [1, 'Fullorðin']]} />
export const Genin = () => <Sulur s={[{ n: 'PTPN11: 50', h: 0.9, c: SHP }, { n: 'SOS1: 10', h: 0.18, c: RAS }, { n: 'RAF1: 5', h: 0.09, c: MEK }]} merki="Af hverjum 100 með Noonan" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi rik v={v} nr={12} haed={-0.3} merki={['Heilt gen: 50% líkur', 'Breytt gen: 50% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={SHP} merki="Um einn í hverjum 1 til 2,5 hópum" />
