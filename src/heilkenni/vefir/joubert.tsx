import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'
import { Mott, Rammi, Rit, S, slanga, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const J = '#6ab0a0', TONN = '#e8b04a', SHH = '#f0d060'

/* ---------- Þversnið af heilastofni og litla heila ---------- */
type P2 = [number, number]
/** Hægri helmingur speglaður. Fyrsti og síðasti punktur liggja á miðlínunni. */
const spegla = (p: P2[]): P2[] => [...p, ...p.slice(1, -1).reverse().map(([x, y]): P2 => [-x, y])]
const plata = (p: P2[], d: number) => { const c = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal'); const g = new THREE.ExtrudeGeometry(new THREE.Shape(c.getPoints(120).map((q) => new THREE.Vector2(q.x, q.y))), { depth: d, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5 }); return g }
const STOFN = [
  spegla([[0, 1.02], [0.3, 1.2], [0.72, 1.12], [0.95, 0.7], [0.82, 0.28], [0.45, 0.08], [0, 0.12]]),
  spegla([[0, 0.42], [0.13, 0.85], [0.42, 1.24], [0.82, 1.14], [0.98, 0.68], [0.9, 0.2], [1.0, -0.4], [1.02, -1.0], [0.8, -1.16], [0.58, -0.75], [0.42, -0.2], [0, -0.02]]),
]
const HVEL: P2[][] = [
  [[0.4, -0.35], [1.0, -0.12], [1.75, -0.3], [2.05, -0.95], [1.65, -1.7], [0.95, -1.95], [0.45, -1.6]],
  [[1.2, -0.25], [1.7, -0.3], [2.05, -0.9], [1.7, -1.65], [0.95, -1.95], [0.16, -1.75], [0.18, -1.3], [0.85, -1.32], [1.2, -0.95]],
]
const VERMIS = spegla([[0, -0.28], [0.36, -0.5], [0.44, -1.1], [0.3, -1.75], [0, -1.9]])
const GAGN: P2[] = [[1.25, 0.55], [1.75, 0.35], [2.15, 0.75], [2.1, 1.45], [1.6, 1.95], [1.1, 1.75], [1.2, 1.15]]
export function Myndin({ v }: Senueigindi) {
  const t0 = useTimi(v), hop = useRef<THREE.Group>(null), efni = useRef<THREE.MeshPhysicalMaterial>(null)
  const G = useMemo(() => ({ stofn: STOFN.map((p) => plata(p, 0.4)), hvel: HVEL.map((p) => plata(p, 0.3)), vermis: plata(VERMIS, 0.36), gagn: plata(GAGN, 0.25), kupa: slanga(Array.from({ length: 41 }, (_, i) => { const w = (i / 40) * Math.PI * 2; return [2.6 * Math.cos(w), 2.35 * Math.sin(w), 0.15] as P3 }), 0.12, 160), fellingar: [0, 1, 2, 3, 4].map((i) => slanga([[-0.34, -0.62 - i * 0.25, 0.43], [0, -0.55 - i * 0.25, 0.45], [0.34, -0.62 - i * 0.25, 0.43]], 0.022, 24)), rakir: [0, 1, 2].map((i) => slanga([[1.15 + 0.12 * i, -0.45 - 0.42 * i, 0.37], [1.55, -0.5 - 0.4 * i, 0.38], [1.88 - 0.1 * i, -0.65 - 0.38 * i, 0.37]], 0.02, 30)) }), [])
  useFrame(({ clock }) => { const k = S(t0.current, 0, 0.7); hop.current?.scale.set(1, 0.8 + 0.2 * k, 0.4 + 0.6 * k); if (efni.current) efni.current.emissiveIntensity = 0.12 + 0.08 * Math.sin(clock.elapsedTime * 2.2) })
  return <Rammi y={0.4} snu={[-0.2, -0.22, 0]}>
    <mesh position={[0, 0, -0.12]} scale={[2.6, 2.35, 1]} raycast={() => null}><circleGeometry args={[1, 72]} /><Mott c="#1c1a2c" /></mesh>
    <mesh geometry={G.kupa} raycast={() => null}><Mott c="#a8a4b0" /></mesh>
    <group ref={hop}>
      {[1, -1].map((h) => <group key={h} scale={[h, 1, 1]}>
        <mesh geometry={G.gagn} raycast={() => null}><Mott c="#6c6a7a" /></mesh>
        <mesh geometry={G.hvel[v]} raycast={() => null}><Mott c="#8a8898" /></mesh>
        {G.rakir.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c="#4a4858" /></mesh>)}
      </group>)}
      {!v && <><mesh geometry={G.vermis} raycast={() => null}><Mott c="#6aa0b8" /></mesh>{G.fellingar.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c="#3a5868" /></mesh>)}</>}
      <mesh geometry={G.stofn[v]} raycast={() => null}><meshPhysicalMaterial ref={efni} color={v ? TONN : '#b8a888'} emissive={TONN} emissiveIntensity={0.1} roughness={0.6} envMapIntensity={0.3} /></mesh>
    </group>
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Lítur út eins og jaxl' : 'Hnykilormurinn fyllir upp í miðjuna'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Primary cilium ---------- */
export function Harid({ v }: Senueigindi) {
  const k = useMjukt(v ? 0 : 1, 1), t0 = useTimi(v), harid = useRef<THREE.Group>(null), kjarni = useRef<THREE.MeshPhysicalMaterial>(null)
  const heilt = useMemo(() => slanga([[0, 0, 0], [0.04, 0.8, 0], [-0.03, 1.6, 0], [0.05, 2.35, 0]], 0.13, 60), []), bilad = useMemo(() => slanga([[0, 0, 0], [0.1, 0.25, 0], [0.32, 0.45, 0], [0.28, 0.62, 0]], 0.13, 40), [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (harid.current) harid.current.rotation.z = 0.07 * Math.sin(t * 0.9); if (kjarni.current) kjarni.current.emissiveIntensity = 0.05 + 0.4 * k.current * (0.7 + 0.3 * Math.sin(t * 3)) })
  const mottaka = (i: number) => (slembi(i, 2001) < 0.6 ? 1 : 0)
  return <Rammi y={0.3} snu={[0.1, -0.16, 0]}>
    <mesh position={[0, -1.35, 0]} scale={[2.3, 1.05, 1.2]} geometry={FRUMA} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={J} transparent opacity={0.4} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh position={[0, -1.45, 0]} raycast={() => null}><sphereGeometry args={[0.55, 40, 30]} /><meshPhysicalMaterial ref={kjarni} color="#5a68a8" emissive={SHH} emissiveIntensity={0.05} roughness={0.55} envMapIntensity={0.3} /></mesh>
    <group ref={harid} position={[0, -0.38, 0]}><mesh geometry={v ? bilad : heilt} raycast={() => null}><Mott c={v ? '#8a7a88' : '#d8a8b8'} /></mesh><mesh position={v ? [0.28, 0.62, 0] : [0.05, 2.35, 0]} raycast={() => null}><sphereGeometry args={[0.13, 24, 18]} /><Mott c={v ? '#8a7a88' : '#d8a8b8'} /></mesh></group>
    {/* Boðefnið sonic hedgehog svífur að */}
    <Agnir key={v} n={40} litur={SHH} ljos={0.25} r={0.085} f={(i, t, o) => {
      const u = (slembi(i, 2002) + t * 0.11) % 1, y = 0.1 + 1.75 * slembi(i, 2003), h = i % 2 ? 1 : -1, m = mottaka(i) && !v
      if (m && u > 0.5) { const q = (u - 0.5) * 2; o.position.set(h * 0.17 * (1 - q), y + (-1.2 - y) * q, 0.2) } else { const q = m ? u * 2 : u; o.position.set(h * 3 * (1 - q) * (m ? 1 : 1 - 1.2 * q > 0 ? 1 : 1) + (m ? h * 0.17 : -h * 3 * q), y + 0.15 * Math.sin(t + i), m ? 0.2 : 0.5 + 0.4 * slembi(i, 2004)) }
      o.scale.setScalar(S(t0.current, 0, 0.6) * Math.min(1, u * 8, (1 - u) * 8))
    }} />
    <Merki position={[1.55, 1.55, 0]} texti={v ? 'Boðin svífa hjá' : 'Boðefni utan frumunnar'} flokkur="daufur" />
    <Merki key={'m' + v} position={[0, -2.85, 0]} texti={v ? 'Loftnetið er gallað' : 'Loftnetið nemur boðin'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Kornfrumum fjölgar ---------- */
const NK = 260
export function Fjolgun({ v }: Senueigindi) {
  const t0 = useTimi(v), hve = () => (v ? 8 + 52 * S(t0.current, 0.4, 7) : 8 * Math.pow(NK / 8, S(t0.current, 0.4, 7)))
  return <Rammi y={0.4} snu={[0.1, -0.16, 0]}>
    <Agnir key={v} n={NK} litur={J} ljos={0.05} f={(i, t, o) => {
      const q = hve() - i, k = S(q, 0, 3); if (k < 0.02) return false
      const w = i * 2.39996, r = 0.148 * Math.sqrt(i + 0.5); o.position.set(Math.cos(w) * r * 1.2, Math.sin(w) * r * 0.9, 0.14 * Math.sin(i * 3)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.155 * k * (1 + 0.05 * Math.sin(t * 2 + i)))
    }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={'m' + v} position={[0, -2.75, 0]} texti={v ? 'Frumunum fjölgar hægt' : 'Frumunum fjölgar hratt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Öndunin ---------- */
const jafn = (t: number) => 0.55 * Math.sin((t * Math.PI * 2) / 2.4), LOTA = 7
const ojafn = (t: number) => { const u = ((t % LOTA) + LOTA) % LOTA, e = S(u, 0, 0.4) * (1 - S(u, 3.4, 3.8)); return 0.95 * e * Math.sin(u * Math.PI * 2 * 1.6) }
const HAL: P3[] = [[0, 2.35, 0], [0, 1.95, 0], [0, 1.55, 0]]
export function Ondunin({ v }: Senueigindi) {
  const t0 = useTimi(v), f = v ? ojafn : jafn, nu = () => t0.current + 6, lungu = useRef<(THREE.Mesh | null)[]>([]), barki = useMemo(() => slanga(HAL, 0.09, 20), [])
  const blad = useMemo(() => plata([[0.12, 0.6], [0.4, 0.85], [0.75, 0.35], [0.95, -0.45], [0.5, -0.65], [0.2, -0.4], [0.22, 0.1]], 0.3), [])
  useFrame(() => { const y = f(nu()); lungu.current.forEach((m, i) => { if (m) { const s = 1 + 0.13 * y; m.scale.set((i ? -1 : 1) * s, s, s) } }) })
  return <Rammi y={0.35} snu={[0.04, -0.14, 0]}>
    <mesh geometry={barki} position={[0, 0.05, 0]} raycast={() => null}><Mott c="#c8a8b0" /></mesh>
    {[0, 1].map((i) => <mesh key={i} ref={(m) => { lungu.current[i] = m }} geometry={blad} position={[0, 1.1, -0.15]} raycast={() => null}><Mott c="#b8707c" /></mesh>)}
    <group position={[0, -1.05, 0]}><Rit y={f} nu={nu} litur={J} b={6.2} hradi={1.1} /></group>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Hröð öndun og hlé til skiptis' : 'Jöfn öndun'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Augun og höfuðið ---------- */
const AUGU: P3[] = [[-3.1, 1.05, 7.05], [3.1, 1.05, 7.05]]
export function Augun({ v }: Senueigindi) {
  const sima = useSima(), g = useNet('hofud'), hud = useVef({ a: '#b08a7c', b: '#926a60', tid: 0.12, hryf: 0, gljai: 0.3 }), rot = useRef<THREE.Group>(null), auga = useRef<(THREE.Group | null)[]>([]), bolti = useRef<THREE.Mesh>(null), t0 = useTimi(v)
  const kupa = useMemo(() => new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), [])
  useFrame((_, dt) => {
    const u = t0.current % 7, s = u < 3.5 ? 1 : -1, q = u % 3.5, d = Math.min(1, Math.min(dt, 0.05) * 9)
    /* Augun fyrst og höfuðið aðeins á eftir, eða höfuðið fyrst með sveiflu og augun svo. */
    const h = v ? s * (q < 1.5 ? 0.85 : 0.5) : s * (q < 0.35 ? -0.15 : 0.22), a = v ? s * (q < 0.35 ? 0 : q < 1.5 ? -0.42 : 0.12) : s * 0.42
    if (rot.current) rot.current.rotation.y += (h - rot.current.rotation.y) * d * (v ? 0.55 : 0.3)
    auga.current.forEach((m) => { if (m) m.rotation.y += (a - m.rotation.y) * d * (v ? 0.8 : 1.2) })
    if (bolti.current) { bolti.current.position.x += (s * 2.25 - bolti.current.position.x) * d * 1.4; bolti.current.rotation.y += dt }
  })
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.25, 0]} scale={sima ? 0.46 : 0.95}><group ref={rot} scale={0.2}>
    <mesh geometry={g.hud} material={hud} raycast={() => null} /><mesh geometry={g.eyru} material={hud} raycast={() => null} />
    {AUGU.map((p, i) => <group key={i} position={p}>
      <group ref={(m) => { auga.current[i] = m }}>{([[1.22, Math.PI, '#e6dcd6'], [1.235, 0.5, '#5a7a6a'], [1.25, 0.23, '#0a060a']] as const).map(([r, w, c]) => <mesh key={c} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[r, 40, 24, 0, Math.PI * 2, 0, w]} /><meshPhysicalMaterial color={c} roughness={0.3} clearcoat={0.8} envMapIntensity={0.3} /></mesh>)}</group>
      {[0, 1].map((j) => <mesh key={j} rotation={[j ? 3.52 : -0.17, 0, 0]} geometry={kupa} material={hud} raycast={() => null} />)}
    </group>)}
  </group>
    <mesh ref={bolti} position={[2.25, 1.75, 1.6]} raycast={() => null}><icosahedronGeometry args={[0.24, 3]} /><Mott c="#e0705a" /></mesh>
    <Merki key={v} position={[0, sima ? -2.6 : -2.95, 0]} texti={v ? 'Höfuðið fer á undan' : 'Augun fara á undan'} flokkur="fremst" />
  </group>
}

/* ---------- Tölur ---------- */
const TOL = [[80, 'Augnhreyfingar: 80 af 100', TONN], [38, 'Sjónhimna: 38 af 100', '#d87a9a'], [30, 'Nýru: 30 af 100', J]] as const
export const Tolur = ({ v }: Senueigindi) => <Punktar key={v} n={100} b={20} lit={TOL[v][0]} c={TOL[v][2]} merki={TOL[v][1]} />
export const Orsakir = () => <Sulur s={[{ n: 'Öndunarbilun: 14', h: 14 / 20, c: '#d87a9a' }, { n: 'Nýrnabilun: 15', h: 15 / 20, c: J }]} merki="Dánarorsök hjá 40 manns" />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={12} haed={-0.143} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={J} merki="Einn í 80 til 100 svona hópum" />
