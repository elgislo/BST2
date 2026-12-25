import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const PORT = '#9a78c8', VOKVI = '#d8c070', THVAG = '#e8d050', RAUTT = '#d03a44', LYF = '#60c8e0'

/* ---------- Lifur sem verður hnúðótt ---------- */
/** Gerir lifrina hnúðótta. Sama net er notað í báðum senum. */
function useLifur() {
  const g = useNet('lifur')
  return useMemo(() => {
    const net = g.heil.clone(), p = net.attributes.position, m = net.attributes.normal, a = new Float32Array(p.count * 3), b = new Float32Array(p.count * 3), q = new THREE.Vector3(), n = new THREE.Vector3()
    /* Hnúðar: fjarlægð í næsta miðpunkt gefur kúlulaga bungur með skorum á milli. */
    const M = Array.from({ length: 190 }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, Math.floor(slembi(i, 1101) * p.count)))
    for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); n.fromBufferAttribute(m, i).normalize(); let d = 9; for (const c of M) d = Math.min(d, c.distanceTo(q)); q.toArray(a, i * 3); q.addScaledVector(n, 0.13 * (1 - Math.min(1, (d / 0.3) ** 2)) - 0.09).multiplyScalar(0.93).toArray(b, i * 3) }
    net.setAttribute('position', new THREE.BufferAttribute(a.slice(), 3)); return { net, a, b, g }
  }, [g])
}
function Lifrarnet({ k }: { k: { current: number } }) {
  const L = useLifur(), fyrr = useRef(-1), efni = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#8a4038'), []), b = useMemo(() => new THREE.Color('#b08850'), [])
  useFrame(() => { if (Math.abs(k.current - fyrr.current) < 0.003) return; fyrr.current = k.current; const p = L.net.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i++) p[i] = L.a[i] + (L.b[i] - L.a[i]) * k.current; L.net.attributes.position.needsUpdate = true; L.net.computeVertexNormals(); efni.current?.color.copy(a).lerp(b, k.current) })
  return <mesh geometry={L.net} raycast={() => null}><meshPhysicalMaterial ref={efni} color="#8a4038" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>
}
const PORTLEID: P3[] = [[1.3, -2.35, 0.7], [0.75, -1.7, 0.85], [0.2, -0.95, 0.75], [-0.1, -0.35, 0.3]]
export function Lifrin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), rot = useRef<THREE.Group>(null), T = useRef(0), port = useMemo(() => new THREE.CatmullRomCurve3(PORTLEID.map((q) => new THREE.Vector3(...q))), []), [mjo, vid] = useMemo(() => [slanga(PORTLEID, 0.2, 60), slanga(PORTLEID, 0.36, 60)], []), aed = useMemo(() => mjo.clone(), [mjo])
  useFrame(({ clock }, dt) => { T.current += Math.min(dt, 0.05) * (1 - 0.8 * k.current); if (rot.current) rot.current.rotation.y = 0.14 * Math.sin(clock.elapsedTime * 0.4); const p = aed.attributes.position.array as Float32Array, x = mjo.attributes.position.array, y = vid.attributes.position.array; for (let i = 0; i < p.length; i++) p[i] = x[i] + (y[i] - x[i]) * k.current; aed.attributes.position.needsUpdate = true })
  return <Rammi y={0.55} snu={[0.12, -0.15, 0]}>
    <group ref={rot}><group position={[-0.1, 0.25, -0.45]}><Lifrarnet k={k} /></group></group>
    <mesh geometry={aed} renderOrder={4} raycast={() => null}><Mott c="#7a68b8" transparent opacity={0.45} depthWrite={false} /></mesh>
    <Agnir n={120} litur={PORT} ljos={0.3} r={0.07} f={(i, t, o) => { if (slembi(i, 1111) > 0.35 + 0.65 * k.current) return false; const u = (slembi(i, 1112) + T.current * 0.22) % 1, q = 0.12 + 0.14 * k.current; port.getPoint(u, o.position); o.position.x += q * Math.sin(i * 5 + 0.5 * t * k.current); o.position.z += q * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <Agnir n={90} litur={VOKVI} ljos={0.2} r={0.055} f={(i, t, o) => { if (slembi(i, 1113) > k.current - 0.05) return false; const u = (slembi(i, 1114) + t * 0.13) % 1; o.position.set((slembi(i, 1115) - 0.5) * 4, -0.7 - 1.5 * u * u, 0.7 + 0.5 * slembi(i, 1116)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[-2.4, 1.85, 0]} texti="Lifur" flokkur="daufur" /><Merki position={[2.35, -1.9, 0]} texti="Portæð" flokkur="daufur" />
    <Merki key={v} position={[0, -3.05, 0]} texti={v ? 'Þrýstingurinn hækkar í portæðinni' : 'Blóðið kemst greiðlega í gegn'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðrásin milli kviðar og nýra ---------- */
const OSAED: P3[] = [[0, 2.7, 0], [0, 1, 0], [0, -0.6, 0], [0, -2.3, 0]], GORN: P3[][] = [[[0, 0.9, 0], [-0.9, 0.95, 0.1], [-1.7, 0.6, 0.2], [-2.6, 0.75, 0.1]], [[0, 0.6, 0], [-0.9, 0.2, 0.2], [-1.7, -0.25, 0.3], [-2.7, -0.25, 0.1]], [[0, 0.3, 0], [-0.7, -0.5, 0.2], [-1.4, -1.15, 0.3], [-2.3, -1.3, 0.1]]], NYRA: P3[] = [[0, 0.35, 0], [0.7, 0.4, 0.1], [1.35, 0.15, 0.1], [1.95, 0.1, 0]]
const feril = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))
/** Slanga sem getur víkkað og þrengst. */
function Aed({ leid, r0, r1, k, c }: { leid: P3[]; r0: number; r1: number; k: { current: number }; c: string }) {
  const { a, b, g } = useMemo(() => { const a = slanga(leid, r0, 60), b = slanga(leid, r1, 60); return { a: a.attributes.position.array, b: b.attributes.position.array, g: slanga(leid, r0, 60) } }, [leid, r0, r1]), fyrr = useRef(-1)
  useFrame(() => { if (Math.abs(k.current - fyrr.current) < 0.003) return; fyrr.current = k.current; const p = g.attributes.position.array as Float32Array; for (let i = 0; i < p.length; i++) p[i] = a[i] + (b[i] - a[i]) * k.current; g.attributes.position.needsUpdate = true })
  return <mesh geometry={g} renderOrder={3} raycast={() => null}><Mott c={c} transparent opacity={0.5} depthWrite={false} /></mesh>
}
interface Rasastada { gorn: number; nyra: number; lyf?: number; skor?: number; merki: string; lykill: string }
/** gorn: hve víðar æðarnar í kviðnum eru. nyra: hve þröng nýrnaslagæðin er. skor: hve hnúðótt lifrin er. */
function Rasin({ gorn, nyra, lyf = 0, skor = 1, merki, lykill }: Rasastada) {
  const net = useNet('likami'), go = useMjukt(gorn, 0.7), ny = useMjukt(nyra, 0.7), ly = useMjukt(lyf, 0.8), sk = useMjukt(skor, 0.7), efni = useRef<THREE.MeshPhysicalMaterial>(null), a = useMemo(() => new THREE.Color('#a84840'), []), b = useMemo(() => new THREE.Color('#8a7074'), [])
  const F = useMemo(() => ({ os: feril(OSAED), go: GORN.map(feril), ny: feril(NYRA) }), [])
  /* Aðeins annað nýrað er sýnt, í miðjunni sinni. */
  const eitt = useMemo(() => { const g = net.nyru.index ? net.nyru.toNonIndexed() : net.nyru, p = g.attributes.position, m = g.attributes.normal, ut: number[] = [], nn: number[] = []; for (let i = 0; i < p.count; i += 3) if (p.getX(i) + p.getX(i + 1) + p.getX(i + 2) > 0.09) for (let j = 0; j < 3; j++) { ut.push(p.getX(i + j), p.getY(i + j), p.getZ(i + j)); nn.push(m.getX(i + j), m.getY(i + j), m.getZ(i + j)) } const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(ut, 3)); h.center(); h.computeBoundingBox(); const s = 2.1 / (h.boundingBox!.max.y - h.boundingBox!.min.y); h.scale(s, s, s); h.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); return h }, [net])
  useFrame(() => { efni.current?.color.copy(a).lerp(b, 0.85 * ny.current) })
  return <Rammi y={0.4} snu={[0.06, -0.12, 0]}>
    <Aed leid={OSAED} r0={0.3} r1={0.3} k={go} c="#c04850" />{GORN.map((p, i) => <Aed key={i} leid={p} r0={0.12} r1={0.3} k={go} c="#c85a58" />)}<Aed leid={NYRA} r0={0.2} r1={0.055} k={ny} c="#c04850" />
    <group position={[-1.75, 1.95, -0.3]} scale={0.42}><Lifrarnet k={sk} /></group>
    <mesh geometry={eitt} position={[2.35, 0.1, 0]} raycast={() => null}><meshPhysicalMaterial ref={efni} color="#a84840" roughness={0.5} clearcoat={0.4} envMapIntensity={0.3} /></mesh>
    <mesh position={[2.02, -1.4, 0]} rotation={[0, 0, 0.06]} raycast={() => null}><cylinderGeometry args={[0.06, 0.06, 1.7, 16]} /><Mott c="#c8a080" /></mesh>
    <Agnir n={90} litur={RAUTT} ljos={0.2} r={0.075} f={(i, t, o) => { const u = (slembi(i, 1121) + t * 0.2) % 1; F.os.getPoint(u, o.position); if (slembi(i, 1122) > 0.55 - 0.3 * go.current && u > 0.55) return false; o.position.x += 0.17 * Math.sin(i * 5); o.position.z += 0.17 * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={150} litur={RAUTT} ljos={0.2} r={0.07} f={(i, t, o) => { if (slembi(i, 1123) > 0.28 + 0.72 * go.current) return false; const u = (slembi(i, 1124) + t * 0.17) % 1, q = 0.05 + 0.15 * go.current; F.go[i % 3].getPoint(u, o.position); o.position.y += q * Math.sin(i * 5); o.position.z += q * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Agnir n={60} litur={RAUTT} ljos={0.2} r={0.065} f={(i, t, o) => { if (slembi(i, 1125) > 1 - 0.85 * ny.current) return false; const u = (slembi(i, 1126) + t * 0.2) % 1, q = 0.12 * (1 - 0.9 * ny.current); F.ny.getPoint(u, o.position); o.position.y += q * Math.sin(i * 5); o.position.z += q * Math.cos(i * 7); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * (1 - 0.35 * ny.current)) }} />
    <Agnir n={16} litur={THVAG} ljos={0.3} r={0.075} f={(i, t, o) => { if (i / 16 > 1 - 0.85 * ny.current) return false; const u = (slembi(i, 1127) + t * 0.24) % 1; o.position.set(2.07 - 0.1 * u, -0.7 - 1.75 * u, 0.12); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Lyfið sest á æðarnar í kviðnum */}
    <Agnir n={42} litur={LYF} ljos={0.35} f={(i, t, o) => { const s = S(ly.current, 0.6 * slembi(i, 1128), 0.6 * slembi(i, 1128) + 0.35); if (s < 0.03) return false; F.go[i % 3].getPoint(0.25 + 0.7 * slembi(i, 1129), o.position); const w = i * 2.4, q = 0.2 + 0.12 * go.current + 0.9 * (1 - s); o.position.y += q * Math.sin(w); o.position.z += q * Math.abs(Math.cos(w)); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.08, 0]} /></Agnir>
    <Merki position={[-2.7, 2.75, 0]} texti="Lifur" flokkur="daufur" /><Merki position={[-2.2, -1.85, 0]} texti="Æðar til þarma" flokkur="daufur" /><Merki position={[2.45, 1.5, 0]} texti="Nýra" flokkur="daufur" /><Merki position={[2.5, -2.45, 0]} texti="Þvag" flokkur="daufur" />
    <Merki key={lykill} position={[0, -3, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Kvidurinn = ({ v }: Senueigindi) => <Rasin gorn={v} nyra={0} skor={v} lykill={'k' + v} merki={v ? 'Blóðið safnast í kviðinn' : 'Blóðið skiptist jafnt'} />
export const Nyrun = ({ v }: Senueigindi) => <Rasin gorn={1} nyra={v} lykill={'n' + v} merki={v ? 'Nýrnaæðin þrengist og þvagið minnkar' : 'Nýrað fær enn blóð'} />
export const Lyfid = ({ v }: Senueigindi) => <Rasin gorn={v ? 0.25 : 1} nyra={v ? 0.3 : 1} lyf={v} lykill={'l' + v} merki={v ? 'Æðar í kvið þrengjast, nýrað fær blóð' : 'Lítið blóð til nýrans'} />
export const Igraedslan = ({ v }: Senueigindi) => <Rasin gorn={v ? 0 : 1} nyra={v ? 0 : 1} skor={v ? 0 : 1} lykill={'i' + v} merki={v ? 'Sama nýra fer aftur að starfa' : 'Nýrað er heilt en fær ekki blóð'} />
export const Hradinn = ({ v }: Senueigindi) => <Ferlar v={v} dagar={[[0.02, 'Byrjar'], [0.98, 'Tími']]} l={[{ f: (u) => 0.92 - 0.8 * S(u, 0.12, 0.34), c: '#e06a60', n: 'Hröð' }, { f: (u) => 0.92 - 0.5 * u, c: '#e0b050', n: 'Hæg' }]} merki={v ? 'Starfsemin dalar hægt' : 'Starfsemin fellur hratt'} />
export const Svorunin = () => <Hundrad hlutlaust fjoldi={40} lit={LYF} />
