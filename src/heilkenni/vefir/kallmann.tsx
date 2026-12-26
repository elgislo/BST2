import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hringur, Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Xerfdir } from '../Xerfdir'

const GULT = '#ffc050', FERD = '#6ad8b0'

/* ---------- Höfuðið skorið í tvennt, nefið snýr til vinstri ---------- */
const LITIR: Record<string, string> = { hud: '#a87a68', hold: '#7a4a4c', bein: '#b0a080', heili: '#a87888', slim: '#98505c', nedri: '#a85a64', mid: '#a85a64', efri: '#a85a64', fleyghola: '#8a5058', ennishola: '#8a5058', kok: '#84404a', ondyri: '#a07060', lykt: '#d8a050', dingull: '#6fa8e0' }
/** mid er miðja myndarinnar í hnitum líkansins, [y, z]. */
function Snid({ s, mid, klumba, children }: { s: number; mid: [number, number]; klumba: { current: number }; children: ReactNode }) {
  const g = useNet('nefsnid'), kl = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const m = kl.current; if (!m) return; m.visible = klumba.current > 0.04; const e = m.material as THREE.MeshPhysicalMaterial; e.opacity = klumba.current; e.emissiveIntensity = 0.12 + 0.08 * Math.sin(clock.elapsedTime * 3) })
  return <group rotation={[0, -Math.PI / 2, 0]} scale={s}><group position={[0, -mid[0], -mid[1]]}>
    {Object.entries(LITIR).map(([n, c]) => g[n] && <mesh key={n} geometry={g[n]} raycast={() => null}><Mott c={c} /></mesh>)}
    <mesh ref={kl} geometry={g.klumba} position={[0.06, 0, 0]} raycast={() => null}><meshPhysicalMaterial color={GULT} emissive={GULT} emissiveIntensity={0.15} transparent roughness={0.5} side={THREE.DoubleSide} /></mesh>
    {children}
  </group></group>
}
/** Frá nefinu, upp í gegnum sáldplötuna og aftur í undirstúkuna. */
const LEID = new THREE.CatmullRomCurve3(([[0.42, 0.45, 7.2], [0.42, 0.95, 6.5], [0.42, 1.6, 6], [0.42, 2.25, 5.2], [0.42, 2.7, 4.1], [0.42, 3.1, 3.1]] as P3[]).map((p) => new THREE.Vector3(...p)))
export function Ferdalagid({ v }: Senueigindi) {
  const kl = useMjukt(v ? 0 : 1, 1.4), k = useMjukt(v, 1.4), w = useMemo(() => new THREE.Vector3(), []), spor = useMemo(() => new THREE.TubeGeometry(LEID, 80, 0.035, 10), []), mark = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (mark.current) { const e = mark.current.material as THREE.MeshPhysicalMaterial; e.emissiveIntensity = 0.12 + (1 - k.current) * (0.2 + 0.1 * Math.sin(clock.elapsedTime * 3)) } })
  return <Rammi y={0.45} snu={[0.04, 0.12, 0]}>
    <Snid s={0.5} mid={[0.3, 6]} klumba={kl}>
      <mesh geometry={spor} raycast={() => null}><meshBasicMaterial color="#e8e0d0" transparent opacity={0.4} /></mesh>
      <mesh ref={mark} position={[0.35, 3.15, 2.75]} raycast={() => null}><sphereGeometry args={[0.42, 32, 24]} /><meshPhysicalMaterial color="#70b8f0" emissive="#70b8f0" roughness={0.5} transparent opacity={0.65} depthWrite={false} /></mesh>
      <Agnir n={26} litur={FERD} ljos={0.3} f={(i, t, o) => { const h = (i / 26 + t * 0.055) % 1, stopp = 0.24 + 0.16 * slembi(i, 3), u = h * (1 - k.current) + Math.min(h * 1.4, stopp) * k.current; LEID.getPointAt(Math.min(1, u), w); o.position.copy(w); o.position.x += 0.12 + 0.12 * slembi(i, 4); o.position.y += (slembi(i, 5) - 0.5) * 0.42 + 0.03 * Math.sin(t * 3 + i); o.position.z += (slembi(i, 6) - 0.5) * 0.5; o.scale.setScalar(Math.min(1, h * 10, (1 - h) * (10 - 5 * k.current))) }}><sphereGeometry args={[0.14, 20, 16]} /></Agnir>
    </Snid>
    <Merki position={[1.8, 2.35, 0]} texti="Undirstúka" flokkur="daufur" /><Merki position={[-2.2, 0.35, 0.3]} texti="Nef" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Frumurnar stöðvast á leiðinni' : 'Frumurnar ferðast upp í heila'} flokkur="fremst" />
  </Rammi>
}

export function Lyktin({ v }: Senueigindi) {
  const kl = useMjukt(v ? 0 : 1, 1.4)
  return <Rammi y={0.35} snu={[0.04, 0.12, 0]}>
    <Snid s={0.78} mid={[0.9, 6.3]} klumba={kl}>
      {/* Lyktarefni berast upp að þaki nefsins */}
      <Agnir n={40} litur="#e87ab0" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.13) % 1; o.position.set(0.45 + 0.1 * slembi(i, 2), -2.1 + 2.75 * S(u, 0, 0.75) + 0.25 * (slembi(i, 3) - 0.5), 9.6 - 3.9 * u + 0.4 * (slembi(i, 4) - 0.5)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
      {/* Boðin halda áfram ef klumban er til staðar */}
      <Agnir n={26} litur={GULT} ljos={0.35} f={(i, t, o) => { const u = (i / 26 + t * 0.35) % 1, s = kl.current; if (s < 0.05 && u > 0.3) return false; const z0 = 5 + 2 * slembi(i, 7); o.position.set(0.5, 0.95 + 1.35 * Math.min(1, u * 1.6), z0 - 2.6 * Math.max(0, u - 0.6) * 2); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (u > 0.3 ? s : 1)) }}><sphereGeometry args={[0.085, 16, 12]} /></Agnir>
    </Snid>
    {v === 0 && <Merki position={[1.2, 1.7, 0.4]} texti="Lyktarklumba" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Boðin komast hvergi' : 'Boðin berast til heilans'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hormónin ---------- */
const HR = [{ bod: 0.4, hormon: 0.8, merki: 'Allt í gangi' }, { bod: 0.03, hormon: 0.05, merki: 'Enginn biður um hormón' }]
export const Hormonin = ({ v }: Senueigindi) => <Hringur s={HR[v]} kirtill="eggjastokkur" nafn="Eggjastokkur" hormon="Estrógen" lit="#ff8ac0" />
const LY = [{ bod: 0.03, hormon: 0.05, lyf: 0.75, merki: 'Hormónið kemur úr lyfi' }, { bod: 0.7, hormon: 0.7, merki: 'LH og FSH gefin sem lyf' }]
export const Lyfin = ({ v }: Senueigindi) => <Hringur s={LY[v]} kirtill="eista" nafn="Eista" hormon="Testósterón" lit="#ff9a5a" />

/* ---------- Tvær bylgjur ---------- */
const bylgja = (u: number) => 0.05 + 0.55 * S(u, 0, 0.02) * Math.exp(-((Math.max(0, u - 0.02) / 0.035) ** 2)) + 0.75 * S(u, 0.55, 0.85), flat = () => 0.05
export const Aldurinn = ({ v }: Senueigindi) => <Ferlar v={v} l={[{ f: bylgja, c: FERD, n: 'Flestir' }, { f: flat, c: '#e08a60', n: 'Kallmann' }]} merki={v ? 'Báðar bylgjurnar vantar' : 'Fyrst eftir fæðingu, svo á unglingsárum'} dagar={[[0, 'Fæðing'], [0.5, '10 ára'], [0.9, '18 ára']]} />

export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={0.53} merki={[['Heilt gen', 'Kallmann'], ['Heilt gen', 'Arfberi']]} />

/* ---------- Spegilhreyfingar ---------- */
const LOFI = ['batur', 'mani', 'thristrendingur', 'baun', 'stortrapisa', 'litlatrapisa', 'kollur', 'krokur', 'm1', 'm2', 'm3', 'm4', 'm5'], FING = [['p1', 'd1'], ['p2', 'q2', 'd2'], ['p3', 'q3', 'd3'], ['p4', 'q4', 'd4'], ['p5', 'q5', 'd5']]
function Hond({ kreppa, c }: { kreppa: (f: number) => number; c: string }) {
  const g = useNet('stod-hond'), lidir = useRef<Record<string, THREE.Group | null>>({})
  /** Snúningspunktur hvers beins er efst og aftast á því. */
  const A = useMemo(() => { const u: Record<string, THREE.Vector3> = {}; FING.flat().forEach((n) => { g[n].computeBoundingBox(); const b = g[n].boundingBox!; u[n] = new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y - 0.03, b.min.z + 0.06) }); return u }, [g])
  useFrame(() => FING.forEach((f, i) => f.forEach((n, j) => { const o = lidir.current[n]; if (o) { const k = kreppa(i) * (i ? 1 : 0.45); o.rotation.x = k * (j ? 0.95 : 0.75) } })))
  const Lidur = ({ f, j }: { f: string[]; j: number }): ReactNode => { const n = f[j], a = A[n], m = j ? A[f[j - 1]] : new THREE.Vector3(); return <group ref={(o) => { lidir.current[n] = o }} position={[a.x - m.x, a.y - m.y, a.z - m.z]}><mesh geometry={g[n]} position={[-a.x, -a.y, -a.z]} raycast={() => null}><Mott c={c} /></mesh>{j + 1 < f.length && <Lidur f={f} j={j + 1} />}</group> }
  const tre = useMemo(() => FING.map((f, i) => <Lidur key={i} f={f} j={0} />), [g, A, c]) // eslint-disable-line react-hooks/exhaustive-deps
  return <group position={[-2.66, 2.7, -1.4]}>{LOFI.map((n) => <mesh key={n} geometry={g[n]} raycast={() => null}><Mott c={c} /></mesh>)}{tre}</group>
}
export function Speglunin({ v }: Senueigindi) {
  const k = useMjukt(v, 1.6), T = useRef(0), hop = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => { T.current += Math.min(dt, 0.05); if (hop.current) hop.current.rotation.y = 0.12 * Math.sin(clock.elapsedTime * 0.5) })
  const gripur = (f: number) => 0.5 - 0.5 * Math.cos(Math.max(0, T.current * 1.9 - f * 0.22))
  return <Rammi y={0.5} snu={[0.1, 0, 0]}><group ref={hop}>
    {[-1, 1].map((s) => <group key={s} position={[s * 1.35, 0, 0]} scale={[s * 2.35, 2.35, 2.35]} rotation={[-0.35, 0, 0]}><Hond c={s < 0 ? '#d8b890' : v ? '#e09a60' : '#b8a898'} kreppa={(f) => (s < 0 ? gripur(f) : gripur(f) * k.current * 0.75)} /></group>)}
  </group>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Hin höndin hreyfist með' : 'Aðeins önnur höndin hreyfist'} flokkur="fremst" />
  </Rammi>
}

export const Tolur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 20 : 40} lit={v ? FERD : GULT} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar n={1000} b={40} lit={1} c={v ? '#ff8ac0' : '#6fc4f0'} merki={v ? 'Ein í 125 svona hópum' : 'Einn í 30 svona hópum'} />
