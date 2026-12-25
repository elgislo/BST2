import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { ekki, lysa, stada, Svid } from './sameiginlegt/Heilanet'

const TAU = Math.PI * 2, N = 300, R = 3.15, MORK = 1.55
/** A: hæð sveiflna, k: fjöldi þeirra, v: hraði kúlunnar. */
const STIG = [
  { A: 0.36, k: 3, v: 0.5, t: 'Litlar öldur', f: '' },
  { A: 1.2, k: 3, v: 0.62, t: 'Stórar öldur innan markanna', f: 'fremst' },
  { A: 1.15, k: 8, v: 0.5, t: 'Stutt á milli', f: 'fremst' },
  { A: 2.05, k: 3, v: 0.75, t: 'Yfir mörkin', f: 'fremst' },
  { A: 0.62, k: 3, v: 0.5, t: 'Lægri öldur', f: '' },
]
const alda = (h: number, k: number) => 0.78 * Math.sin(k * h) + 0.22 * Math.sin((k + 2) * h + 1.1)
/** Rússíbani. Kúlan er skapið, gula þakið er oflæti og bláa gólfið djúp lægð. */
export function Hringurinn(e: Senueigindi) {
  const a = stada(STIG, e, 1), v = useRef(Float32Array.from({ length: N }, (_, i) => a.A * alda((i / N) * TAU, a.k))), kula = useRef<THREE.Mesh>(null), h = useRef(0), V = useMjukt(a.v, 1), kl = useMemo(() => [new THREE.Color('#5a86ea'), new THREE.Color('#8f86a8'), new THREE.Color('#ffb63a')], []), litir = useMemo(() => ({ kula: lysa('#fff4d8', 0.55), thak: new THREE.MeshPhysicalMaterial({ color: '#ffc04a', emissive: '#ffc04a', emissiveIntensity: 0.05, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, roughness: 0.3, clearcoat: 0.6 }), golf: new THREE.MeshPhysicalMaterial({ color: '#4a6ad8', emissive: '#4a6ad8', emissiveIntensity: 0.05, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, roughness: 0.3, clearcoat: 0.6 }), brun: [lysa('#c8902a', 0.12), lysa('#3a56b8', 0.12)] }), [])
  const y = (q: number) => { const x = ((((q / TAU) % 1) + 1) % 1) * N, i = Math.floor(x), w = x - i; return v.current[i % N] * (1 - w) + v.current[(i + 1) % N] * w }
  const lita = (q: number, c: THREE.Color) => { const x = Math.max(-1, Math.min(1, q / 1.3)); c.lerpColors(kl[1], x > 0 ? kl[2] : kl[0], Math.abs(x)) }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); for (let i = 0; i < N; i++) v.current[i] += (a.A * alda((i / N) * TAU, a.k) - v.current[i]) * Math.min(1, dt * 1.8)
    const q = y(h.current), hr = Math.max(0.55, 1.25 - 0.35 * q); h.current = (h.current + dt * V.current * hr) % TAU
    if (kula.current) { kula.current.position.set(R * Math.cos(h.current), y(h.current) + 0.3, R * Math.sin(h.current)); const c = litir.kula.color; lita(q, c); c.lerp(new THREE.Color('#fff4d8'), 0.55); litir.kula.emissive.copy(c) }
    litir.thak.emissiveIntensity += ((q > MORK - 0.1 ? 0.55 : 0.05) - litir.thak.emissiveIntensity) * dt * 5; litir.golf.emissiveIntensity += ((q < -MORK + 0.1 ? 0.7 : 0.05) - litir.golf.emissiveIntensity) * dt * 5
  })
  return <Svid y={0.3}><group rotation={[0.3, 0, 0]} scale={0.9}>
    {([[MORK, litir.thak, litir.brun[0]], [-MORK, litir.golf, litir.brun[1]]] as const).map(([yy, m, b], j) => <group key={j} position={[0, yy, 0]}><mesh rotation={[-Math.PI / 2, 0, 0]} material={m} raycast={ekki} renderOrder={4}><ringGeometry args={[R - 0.55, R + 0.55, 120]} /></mesh>{[-0.55, 0.55].map((d) => <mesh key={d} rotation={[Math.PI / 2, 0, 0]} material={b} raycast={ekki}><torusGeometry args={[R + d, 0.022, 10, 140]} /></mesh>)}</group>)}
    <Agnir n={N * 2} litur="#fff" f={(i, _t, o) => { const q = (i / 2 / N) * TAU; o.position.set(R * Math.cos(q), y(q), R * Math.sin(q)) }} lita={(i, c) => lita(y((i / 2 / N) * TAU), c)}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    <Agnir n={48} litur="#6a5f86" ljos={0.03} f={(i, _t, o) => { const q = (i / 48) * TAU, t = y(q), b = -2.45; o.position.set(R * Math.cos(q), (t + b) / 2, R * Math.sin(q)); o.scale.set(1, Math.max(0.01, t - b), 1) }}><cylinderGeometry args={[0.022, 0.022, 1, 10]} /></Agnir>
    <mesh ref={kula} material={litir.kula} raycast={ekki}><sphereGeometry args={[0.27, 40, 28]} /></mesh>
    <Merki position={[-R - 0.2, MORK + 0.28, 0]} texti="Oflæti" flokkur={a.A > 1.6 ? 'fremst' : 'daufur'} /><Merki position={[-R - 0.2, -MORK - 0.25, 0]} texti="Djúp lægð" flokkur={a.A > 1.6 ? 'fremst' : 'daufur'} />
  </group><Merki position={[0, 0.05, 0]} texti={a.t} flokkur={a.f} /></Svid>
}
