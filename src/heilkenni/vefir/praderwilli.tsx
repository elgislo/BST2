import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Merking, Sulur, type Genastada } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { useSima } from '../Litningar'

/* ---------- Genin ---------- */
const M = { fra: 'm', pw: 'merkt', ube: 'virkt' } as const, F = { fra: 'f', pw: 'virkt', ube: 'merkt' } as const
const GEN: Genastada[] = [
  { s: [M, F], merki: 'Eitt virkt eintak af hverju geni' },
  { s: [M, { fra: 'f', pw: 'vantar', ube: 'vantar' }], merki: 'Gulu genin eru hvergi lesin' },
], LEID: Genastada[] = [
  { s: [M, { fra: 'f', pw: 'vantar', ube: 'vantar' }], merki: 'Bút vantar frá föður' },
  { s: [M, { ...M }], merki: 'Báðir litningar frá móður' },
  { s: [M, { fra: 'f', pw: 'merkt', ube: 'virkt' }], merki: 'Litningur föður er merktur eins og móður' },
]
export const Genin = ({ v }: Senueigindi) => <Merking g={GEN[v]} />
export const Leidir = ({ v }: Senueigindi) => <Merking g={LEID[v]} />

/* ---------- Æviskeiðin ---------- */
const SK: [number, number, string][] = [[0.12, 0.15, 'Vill lítið drekka'], [0.42, 0.42, 'Vex eins og önnur börn'], [0.42, 0.72, 'Þyngist án þess að borða meira'], [0.72, 0.82, 'Matarlystin eykst'], [1, 0.92, 'Verður sjaldan eða aldrei södd'], [0.72, 0.85, 'Hungrið dvínar hjá sumum']]
export const Skeidin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Matarlyst', h: SK[v][0], c: '#ff9a5a' }, { n: 'Þyngdaraukning', h: SK[v][1], c: '#8fb0e8' }]} merki={SK[v][2]} />

/* ---------- Hungurboðin ---------- */
const HEILI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'midheili', 'bru', 'maenukylfa']
/** Maginn sendir ghrelín (hungur) og þarmarnir mettunarboð upp í undirstúku. v = 0: svöng. v = 1: eftir mat. v = 2: Prader-Willi eftir mat. */
export function Hungur({ v }: Senueigindi) {
  const sima = useSima(), h = useNet('heili'), hungur = useMjukt([1, 0.15, 0.85][v], 1.5), metta = useMjukt([0.05, 1, 0.9][v], 1.5), ljos = useMjukt([1, 0.08, 1][v], 1.5), fullur = useMjukt(v ? 1 : 0, 1.5), stuka = useRef<THREE.Mesh>(null), magi = useRef<THREE.Mesh>(null)
  const e = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0a0b8', transparent: true, opacity: 0.15, roughness: 0.75, depthWrite: false }), [])
  const N = useMemo(() => {
    const m = new THREE.CatmullRomCurve3([[0.35, 1.15, 0], [0.45, 0.55, 0], [0.5, -0.1, 0], [0.1, -0.65, 0], [-0.65, -0.55, 0], [-1.05, -0.35, 0]].map((p) => new THREE.Vector3(...(p as [number, number, number])))), g = new THREE.TubeGeometry(m, 80, 1, 36), p = g.attributes.position, n = g.attributes.normal, r = (u: number) => 0.13 + 0.5 * Math.exp(-(((u - 0.4) / 0.24) ** 2))
    for (let i = 0; i < p.count; i++) { const u = Math.floor(i / 37) / 80, d = r(u) - 1; p.setXYZ(i, p.getX(i) + n.getX(i) * d, p.getY(i) + n.getY(i) * d, p.getZ(i) + n.getZ(i) * d) }
    g.computeVertexNormals()
    return { magi: g, upp: new THREE.CatmullRomCurve3([[0.7, -1.4, 0.4], [1.5, -0.6, 0.4], [1.35, 0.6, 0.4], [0.35, 1.5, 0.35]].map((q) => new THREE.Vector3(...(q as [number, number, number])))), upp2: new THREE.CatmullRomCurve3([[-1, -2, 0.4], [-1.75, -0.8, 0.4], [-1.4, 0.6, 0.4], [-0.3, 1.5, 0.35]].map((q) => new THREE.Vector3(...(q as [number, number, number])))) }
  }, [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (stuka.current) { stuka.current.scale.setScalar(1 + 0.3 * ljos.current * (0.7 + 0.3 * Math.sin(t * 5))); (stuka.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.05 + 0.9 * ljos.current } if (magi.current) magi.current.scale.setScalar(0.78 + 0.22 * fullur.current + 0.02 * Math.sin(t * 1.4)) })
  const straumur = (c: THREE.CatmullRomCurve3, m: { current: number }, n: number, k: number) => (i: number, t: number, o: THREE.Object3D) => { if ((i + 0.5) / n > m.current) return false; const u = (slembi(i, k) + t * 0.17) % 1; c.getPointAt(u, o.position); o.position.x += (slembi(i, 8) - 0.5) * 0.35; o.position.y += (slembi(i, 9) - 0.5) * 0.3; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }
  return <group position={sima ? [0.1, 0.95, 0] : [1.05, 0.15, 0]} scale={sima ? 0.48 : 0.98}>
    <group position={[0, 2, 0]} rotation={[0, -0.9, 0]} scale={1.8}><group position={[0, -7.02, 0.08]}>{HEILI.map((n) => <mesh key={n} geometry={h[n]} material={e} renderOrder={4} raycast={() => null} />)}</group></group>
    <mesh ref={stuka} position={[0, 1.68, 0.25]} raycast={() => null}><sphereGeometry args={[0.19, 32, 24]} /><meshPhysicalMaterial color="#ff9a5a" emissive="#ff8a3a" emissiveIntensity={0.4} roughness={0.5} /></mesh>
    <mesh ref={magi} geometry={N.magi} position={[0, -1.7, 0]} raycast={() => null}><meshPhysicalMaterial color="#c8707a" roughness={0.6} clearcoat={0.3} envMapIntensity={0.35} /></mesh>
    <Agnir n={90} litur="#ff9a5a" ljos={0.35} r={0.075} f={straumur(N.upp, hungur, 90, 3)} />
    <Agnir n={90} litur="#6fd0f0" ljos={0.3} r={0.075} f={straumur(N.upp2, metta, 90, 5)} />
    <Merki position={[1.75, 0.1, 0.4]} hlid={sima ? 0 : 12} texti="Ghrelín" flokkur="daufur" /><Merki position={[-1.85, -0.1, 0.4]} hlid={sima ? 0 : -12} texti="Mettunarboð" flokkur="daufur" /><Merki position={[0, 1.2, 0.5]} texti="Undirstúka" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0.4]} texti={['Svöng', 'Södd', 'Hungrið heldur áfram'][v]} flokkur="fremst" />
  </group>
}

/* ---------- Vöðvi og fita ---------- */
const VODVAR = [1, 0.7, 1.15, 0.8, 1.05, 0.65, 0.95, 0.75].reduce<{ a: number; b: number }[]>((l, x, _, q) => { const a = l.length ? l[l.length - 1].b : 0; return [...l, { a, b: a + (x / q.reduce((c, d) => c + d, 0)) * Math.PI * 2 }] }, [])
/** Þversnið af læri. Vöðvarnir stækka með vaxtarhormóni og fitulagið þynnist. */
export function Laeri({ v }: Senueigindi) {
  const sima = useSima(), k = useMjukt(v, 1.1), vodvi = useRef<THREE.Group>(null), fita = useRef<THREE.Group>(null), snun = useRef<THREE.Group>(null)
  const sneidar = useMemo(() => VODVAR.map(({ a, b }) => { const s = new THREE.Shape(), g = 0.09; s.absarc(0, 0, 1.4, a + g, b - g, false); s.absarc(0, 0, 0.55, b - g * 2, a + g * 2, true); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 24 }) }), [])
  useFrame(({ clock }) => { if (vodvi.current) { const s = 0.84 + 0.42 * k.current + 0.012 * Math.sin(clock.elapsedTime * 2); vodvi.current.scale.set(s, s, 1) } if (fita.current) { const s = 1 - 0.06 * k.current; fita.current.scale.set(s, s, 1) } if (snun.current) snun.current.rotation.set(-0.35 + 0.05 * Math.sin(clock.elapsedTime * 0.5), 0.45 + 0.18 * Math.sin(clock.elapsedTime * 0.4), 0) })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.2, 0]} scale={sima ? 0.46 : 0.95}><group ref={snun}>
    <group ref={fita}><mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[2.25, 2.25, 1.1, 96]} /><meshPhysicalMaterial color="#c89840" roughness={0.8} envMapIntensity={0.2} /></mesh></group>
    <group ref={vodvi}><mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[1.52, 1.52, 0.62, 96]} /><meshPhysicalMaterial color="#5a222c" roughness={0.8} envMapIntensity={0.2} /></mesh>
      {sneidar.map((q, i) => <mesh key={i} geometry={q} position={[0, 0, 0.45]} raycast={() => null}><meshPhysicalMaterial color={i % 2 ? '#9a3040' : '#8a2836'} roughness={0.65} clearcoat={0.2} envMapIntensity={0.25} /></mesh>)}</group>
    <mesh position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[0.36, 0.36, 1.5, 40]} /><meshPhysicalMaterial color="#b8ab90" roughness={0.75} envMapIntensity={0.25} /></mesh>
  </group>
    <Agnir n={50} litur="#7ae0a0" ljos={0.35} r={0.065} f={(i, t, o) => { if ((i + 0.5) / 50 > k.current) return false; const u = (slembi(i, 4) + t * 0.13) % 1, a = i * 2.4, R = 3.1 - 2.1 * u; o.position.set(Math.cos(a + u) * R, Math.sin(a + u) * R, 1.25); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Meiri vöðvi, minni fita' : 'Lítill vöðvi, mikil fita'} flokkur="fremst" />
  </group>
}

/* ---------- Lyfin ---------- */
export const Lyfin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Áfram á lyfi', h: v ? 0.4 : 0.28, c: '#7ad8b0' }, { n: 'Skipt í lyfleysu', h: v ? 0.63 : 0.28, c: '#ff9a5a' }]} merki={v ? 'Hungrið jókst meira án lyfsins' : 'Jafnt í upphafi'} />
