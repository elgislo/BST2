/** Senan í flipanum Taugatróðið: taugafruma með síma, og stoðfrumurnar fjórar í kringum hana.
 *  Valda fruman lýsir og hinar dofna. Formin eru teiknuð úr frumformum og eru skýringarmynd. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Merki } from '../svid/Merki'
import { MJO } from '../lifur/efni'

type P3 = [number, number, number]
export type Trod = 'stjarna' | 'oligo' | 'schwann' | 'mikro'

/** Rör milli tveggja punkta með lítilli sveigju. */
function arm(a: P3, b: P3, r = 0.1, sveigja = 0.25) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b)
  const mid = A.clone().lerp(B, 0.5).add(new THREE.Vector3(0, sveigja, sveigja * 0.4))
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, mid, B]), 24, r, 7)
}

const SIMI_Y = 0, UT_Y = -4.2
/** Mýelínbútar á síma miðtaugakerfisins. */
const BUTAR = [-1.6, 0.9, 3.4, 5.9]
const STJARNA: P3 = [-5.4, 2.6, 0.4], OLIGO: P3 = [2.2, 2.9, 0], MIKRO: P3 = [-1.6, -2.4, 0.5], SCHWANN: P3 = [1.4, -3.5, 0]
const HARAED: [P3, P3] = [[-10.4, 3.5, -1.2], [-1.4, 4.6, -1.2]]
/** Griplurnar á frumubolnum. */
const BOLUR: P3 = [-7.2, SIMI_Y, 0]
const GRIPLUR: P3[] = [[-9.4, 1.9, 0.3], [-9.6, -0.4, 0.2], [-8.4, -2.0, 0.4], [-7.6, 2.3, -0.5]]

export const TRODSTADIR: Record<Trod, P3> = { stjarna: STJARNA, oligo: OLIGO, schwann: SCHWANN, mikro: MIKRO }

const LITIR: Record<Trod, string> = { stjarna: '#8fd0e8', oligo: '#c9a0ff', schwann: '#ffd84a', mikro: '#7fe0b0' }
export const TRODNOFN: Record<Trod, string> = { stjarna: 'Stjarnfruma', oligo: 'Oligodendrócýti', schwann: 'Schwann-fruma', mikro: 'Míkróglía' }

/** Ein stoðfruma: bolur með örmum. Hún lýsir þegar hún er valin. */
function Stod({ id, valid, mid, armar, r }: { id: Trod; valid: boolean; mid: P3; armar: THREE.BufferGeometry[]; r: number }) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: LITIR[id], roughness: 0.42, clearcoat: 0.4, emissive: LITIR[id], emissiveIntensity: 0.1, transparent: true, opacity: 0.9 }), [id])
  const t = useRef(0)
  useFrame((_, dt) => {
    t.current += dt
    m.emissiveIntensity += ((valid ? 0.45 + Math.sin(t.current * 2) * 0.12 : 0.06) - m.emissiveIntensity) * Math.min(1, dt * 5)
    m.opacity += ((valid ? 0.95 : 0.4) - m.opacity) * Math.min(1, dt * 5)
  })
  return <group>
    <mesh position={mid} material={m} raycast={() => null}><sphereGeometry args={[r, 22, 16]} /></mesh>
    {armar.map((g, i) => <mesh key={i} geometry={g} material={m} raycast={() => null} />)}
  </group>
}

export function Trodsena({ valid }: { valid: Trod }) {
  const taug = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd9c8', roughness: 0.45, clearcoat: 0.35 }), [])
  const slidur = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff1e2', roughness: 0.5, clearcoat: 0.3, transparent: true, opacity: 0.85 }), [])
  const aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0564a', roughness: 0.4, clearcoat: 0.4, transparent: true, opacity: 0.7 }), [])
  const g = useMemo(() => ({
    stjarna: [
      arm(STJARNA, [HARAED[0][0] + 2.2, HARAED[0][1] - 0.1, HARAED[0][2] + 0.1], 0.1),
      arm(STJARNA, [HARAED[1][0] - 0.8, HARAED[1][1] - 0.2, HARAED[1][2] + 0.1], 0.1),
      arm(STJARNA, [-6.4, 0.9, 0.4], 0.09), arm(STJARNA, [-4.2, 0.6, 0.7], 0.09),
      arm(STJARNA, [-6.8, 3.4, 1.4], 0.07, 0.1), arm(STJARNA, [-3.6, 3.2, 1.2], 0.07, 0.1), arm(STJARNA, [-5.2, 4.2, 0.2], 0.07, 0.1),
    ],
    oligo: BUTAR.map((x) => arm(OLIGO, [x + 0.7, SIMI_Y + 0.4, 0], 0.085, 0.1)),
    schwann: [arm(SCHWANN, [SCHWANN[0] - 1.1, UT_Y + 0.45, 0], 0.09, 0.05), arm(SCHWANN, [SCHWANN[0] + 1.1, UT_Y + 0.45, 0], 0.09, 0.05)],
    mikro: Array.from({ length: 8 }, (_, i) => {
      const w = (i / 8) * Math.PI * 2
      return arm(MIKRO, [MIKRO[0] + Math.cos(w) * 1.3, MIKRO[1] + Math.sin(w) * 1.0, MIKRO[2] + Math.sin(w * 2.1) * 0.5], 0.055, 0.06)
    }),
    haraed: arm(HARAED[0], HARAED[1], 0.42, 0.05),
    griplur: GRIPLUR.map((b, i) => arm(BOLUR, b, 0.14 - i * 0.012, 0.12)),
  }), [])
  return <group>
    {/* Taugafruman sjálf */}
    <mesh position={BOLUR} material={taug} raycast={() => null}><sphereGeometry args={[1.0, 26, 20]} /></mesh>
    {g.griplur.map((x, i) => <mesh key={i} geometry={x} material={taug} raycast={() => null} />)}
    <mesh position={[0.6, SIMI_Y, 0]} rotation={[0, 0, Math.PI / 2]} material={taug} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 16, 14]} /></mesh>
    {BUTAR.map((x) => <mesh key={x} position={[x + 0.7, SIMI_Y, 0]} rotation={[0, 0, Math.PI / 2]} material={slidur} raycast={() => null}><cylinderGeometry args={[0.44, 0.44, 1.8, 18]} /></mesh>)}
    {/* Úttaug með Schwann-frumu */}
    <mesh position={[0.6, UT_Y, 0]} rotation={[0, 0, Math.PI / 2]} material={taug} raycast={() => null}><cylinderGeometry args={[0.2, 0.2, 16, 14]} /></mesh>
    <mesh position={[SCHWANN[0], UT_Y, 0]} rotation={[0, 0, Math.PI / 2]} material={slidur} raycast={() => null}><cylinderGeometry args={[0.44, 0.44, 2.0, 18]} /></mesh>
    {/* Háræð sem stjarnfruman heldur um */}
    <mesh geometry={g.haraed} material={aed} raycast={() => null} />
    {HARAED.map((p, i) => <mesh key={i} position={p} material={aed} raycast={() => null}><sphereGeometry args={[0.42, 18, 14]} /></mesh>)}
    <Stod id="stjarna" valid={valid === 'stjarna'} mid={STJARNA} armar={g.stjarna} r={0.62} />
    <Stod id="oligo" valid={valid === 'oligo'} mid={OLIGO} armar={g.oligo} r={0.55} />
    <Stod id="schwann" valid={valid === 'schwann'} mid={SCHWANN} armar={g.schwann} r={0.46} />
    <Stod id="mikro" valid={valid === 'mikro'} mid={MIKRO} armar={g.mikro} r={0.4} />
    <Merki position={[-7.2, SIMI_Y + 1.1, 0]} texti="Taugafruma" hlid={-44} flokkur="daufur" />
    <Merki position={[1.4, SIMI_Y + 0.6, 0]} texti="Mýelínslíður" hlid={44} flokkur="daufur" />
    <Merki position={[-5.6, UT_Y + 0.4, 0]} texti="Úttaug" hlid={-44} flokkur="daufur" ord="Úttaugakerfi" />
    {!MJO && <Merki position={[HARAED[0][0] + 1.6, HARAED[0][1] + 0.5, HARAED[0][2]]} texti="Háræð" hlid={-30} flokkur="daufur" />}
    {(Object.keys(TRODNOFN) as Trod[]).map((k) => {
      const p = TRODSTADIR[k]
      return (!MJO || k === valid) && <Merki key={k} position={[p[0], p[1] + 0.8, p[2]]} texti={TRODNOFN[k]} hlid={k === 'oligo' || k === 'schwann' ? 44 : -44} flokkur={k === valid ? 'lina fremst' : 'lina'} />
    })}
  </group>
}
