import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Helix, useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const C = '#d89a4a', RNA = '#7ad8b0', SKEMMD = '#e0503c', POL = '#7a8ad0', CSB = '#c87ab0'

/* ---------- Lesturinn stöðvast við skemmd ---------- */
const LOTA = 12, SX = 0.45
/** v 0: CSA og CSB kalla á viðgerð og lesturinn heldur áfram. v 1: hann situr fastur. */
export function Lesturinn({ v }: Senueigindi) {
  const t0 = useTimi(v), t = () => (v ? Math.min(t0.current, 9) : t0.current % LOTA)
  const x = () => -2.7 + 2.55 * S(t(), 0.3, 3.2) + (v ? 0 : 3 * S(t(), 6.6, 10)), skemmd = () => (v ? 1 : 1 - S(t(), 5.4, 6.2)), hjalp = () => (v ? 0 : S(t(), 3.6, 4.6) * (1 - S(t(), 6, 6.8)))
  const fjoldi = () => ((x() + 2.7) / 5.6) * 62
  return <Rammi y={0.3} snu={[0.1, -0.16, 0]}>
    <Helix f={(u, o) => { o.set(-3.2 + 6.4 * u, -0.35, 0) }} n={120} litir={['#6a9ad8', '#a8b8d8']} r={0.3} snun={34} k={0.075} />
    <Agnir n={2} litur={SKEMMD} ljos={0.4} f={(i, tt, o) => { const k = skemmd(); if (k < 0.03) return false; o.position.set(SX + (i - 0.5) * 0.2, -0.08, 0.3); o.scale.setScalar(k * (1 + 0.12 * Math.sin(tt * 5))) }}><sphereGeometry args={[0.13, 20, 16]} /></Agnir>
    {/* RNA-pólýmerasi */}
    <Agnir n={1} litur={POL} ljos={0.06} gegn={0.78} f={(_i, tt, o) => { o.position.set(x(), -0.3, 0); o.rotation.z = 0.05 * Math.sin(tt * 3); o.scale.set(0.62, 0.72, 0.66) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* RNA sem lengist út úr ensíminu */}
    <Agnir n={62} litur={RNA} ljos={0.15} r={0.075} f={(i, tt, o) => { const d = (fjoldi() - i) * 0.085; if (d < 0) return false; o.position.set(x() - 0.45 * d - 0.1, 0.25 + 0.42 * d + 0.12 * Math.sin(d * 3 + tt * 1.2), 0.25 + 0.15 * Math.cos(d * 2.4 + tt)); o.scale.setScalar(Math.min(1, d * 6)) }} />
    {/* CSA og CSB */}
    <Agnir n={2} litur={CSB} ljos={0.1} f={(i, tt, o) => { const k = hjalp(); if (k < 0.03) return false; const h = i ? 1 : -1; o.position.set(x() + 0.35 + 0.25 * h + 1.6 * (1 - k) * h, -0.95 - 0.9 * (1 - k), 0.35); o.rotation.z = 0.2 * Math.sin(tt * 2 + i); o.scale.setScalar(0.32 * k) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Lesturinn situr fastur' : 'Gert er við og lesturinn heldur áfram'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Húðfrumur í sól ---------- */
const REITUR: P3[] = Array.from({ length: 48 }, (_, i) => { const r = Math.floor(i / 8); return [((i % 8) - 3.5 + (r % 2) * 0.5 - 0.25) * 0.76, (r - 2.5) * 0.66, 0] })
export function Solin({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useMemo(() => [new THREE.Color('#c89a84'), new THREE.Color('#b8543c')], []), rodi = () => S(t0.current, 1, 4)
  return <Rammi y={0.35} snu={[-0.25, -0.18, 0]}>
    <Agnir key={v} n={48} litur="#fff" lita={(i, c) => { c.copy(l[0]).lerp(l[1], rodi() * (0.55 + 0.45 * slembi(i, 1801))) }} f={(i, t, o) => { o.position.set(...REITUR[i]); o.rotation.set(0, 0, i); o.scale.set(0.37, 0.35, 0.2 * (1 + 0.02 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={48} litur="#6a3a58" f={(i, _t, o) => { const p = REITUR[i]; o.position.set(p[0], p[1], 0.17); o.scale.set(0.13, 0.13, 0.07) }}><sphereGeometry args={[1, 24, 16]} /></Agnir>
    {/* Æxlið í xeroderma pigmentosum */}
    <Agnir n={56} litur="#5a3048" ljos={0.03} f={(i, t, o) => { if (v) return false; const k = S(t0.current, 3.5 + i * 0.07, 4.4 + i * 0.07); if (k < 0.03) return false; const w = i * 2.39996, r = 0.115 * Math.sqrt(i) * 1.15; o.position.set(0.7 + Math.cos(w) * r, 0.25 + Math.sin(w) * r, 0.2 + 0.55 * (1 - (r / 1) ** 2)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.19 * k * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Sólarljós */}
    <Agnir n={34} litur="#ffd870" ljos={0.5} f={(i, t, o) => { const u = (slembi(i, 1802) + t * 0.4) % 1; o.position.set((slembi(i, 1803) - 0.5) * 5.4 + 1.1 * (1 - u), (slembi(i, 1804) - 0.5) * 3.2 + 1.3 * (1 - u), 0.3 + 2.4 * (1 - u)); o.rotation.set(0.9, 0, -0.5); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><capsuleGeometry args={[0.022, 0.2, 6, 8]} /></Agnir>
    <Merki key={'m' + v} position={[0, -2.75, 0]} texti={v ? 'Bruni en ekki æxli' : 'Bruni og síðar æxli'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Vöxturinn ---------- */
const ADRIR = (u: number) => 0.28 + 0.72 * Math.pow(u, 0.7), COCK = (u: number) => (u < 0.08 ? ADRIR(u) : ADRIR(0.08) + 0.13 * (1 - Math.exp(-(u - 0.08) * 7)))
export const Voxturinn = ({ v }: Senueigindi) => <Ferlar v={v} l={[{ f: ADRIR, c: '#a8a0c8', n: 'Aðrir' }, { f: COCK, c: C, n: 'Cockayne' }]} dagar={[[0, 'Fæðing'], [1, 'Fullorðinsár']]} merki={v ? 'Það hægir á á fyrstu árunum' : 'Jafn vöxtur fram á fullorðinsár'} />

/* ---------- Taugasími og mýli ---------- */
export function Taugin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), T = useRef(0), X = [-2.55, -1.28, 0, 1.28, 2.55]
  return <Rammi y={0.35} snu={[0.18, -0.22, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.17, 0.17, 6.6, 32]} /><Mott c="#8a7ab8" /></mesh>
    {/* Mýlið: lög sem þynnast og gisna */}
    <Agnir n={15} litur="#d8c49a" ljos={0.02} f={(i, _t, o) => { const l = i % 3, s = 1 - S(k.current * 1.25, 0.32 * (2 - l), 0.32 * (2 - l) + 0.4) * (l ? 1 : 0.35); if (s < 0.04) return false; const r = (0.27 + 0.085 * l) * (0.78 + 0.22 * s); o.position.set(X[Math.floor(i / 3)], 0, 0); o.rotation.z = Math.PI / 2; o.scale.set(r, (0.61 - 0.02 * l) * (0.7 + 0.3 * s), r) }}><sphereGeometry args={[1, 40, 28]} /></Agnir>
    {/* Boðin */}
    <Agnir n={10} litur="#ffe08a" ljos={0.6} f={(i, _t, o, dt) => { if (!i) T.current += dt * (0.42 - 0.3 * k.current); const u = (T.current + Math.floor(i / 5) * 0.5) % 1, j = i % 5, x = -3.2 + 6.4 * u - j * 0.1; if (x < -3.2) return false; const naest = Math.min(...X.map((a) => Math.abs(x - a))); o.position.set(x, 0.62 - 0.3 * S(naest, 0.35, 0.62) - 0.2 * k.current, 0.35); o.scale.setScalar((1 - j * 0.15) * (1 - 0.35 * k.current) * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.13, 20, 16]} /></Agnir>
    <Merki position={[-2.55, 1.25, 0]} texti="Mýli" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Þunnt mýli, hæg boð' : 'Þykkt mýli, hröð boð'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Gerðirnar þrjár á ævilínu ---------- */
const GERD = [[-3, -0.9, 'Gerð 2: frá fæðingu'], [-2.45, 1.9, 'Gerð 1: frá um 2 ára aldri'], [-0.4, 3, 'Gerð 3: síðar á barnsaldri']] as const
export function Gerdirnar({ v }: Senueigindi) {
  const t0 = useTimi(v), a = useMjukt(GERD[v][0], 2), k = () => S(t0.current, 0.2, 2.4)
  return <Rammi y={0.35} snu={[0.05, -0.12, 0]}>
    <Agnir n={61} litur="#6a5a88" f={(i, _t, o) => { o.position.set(-3 + i * 0.1, 0, 0); o.scale.set(1, i % 20 ? 0.5 : 1.3, 1) }}><boxGeometry args={[0.045, 0.3, 0.2]} /></Agnir>
    <Agnir key={v} n={90} litur={C} ljos={0.12} f={(i, t, o) => { const u = i / 89, q = a.current + (GERD[v][1] - a.current) * u; if (u > k()) return false; o.position.set(q, 0.55 + 0.05 * Math.sin(t * 2 + i * 0.2), 0); o.scale.setScalar(v === 2 && u > 0.8 ? (1 - u) * 5 : 1) }}><sphereGeometry args={[0.17, 20, 16]} /></Agnir>
    {([[-3, 'Fæðing'], [-0.98, 'Barn'], [1, 'Unglingur'], [3, 'Fullorðin']] as const).map(([x, n]) => <Merki key={n} position={[x * 0.93, -0.55, 0]} texti={n} flokkur="daufur" />)}
    <Merki key={'m' + v} position={[0, -2.3, 0]} texti={GERD[v][2]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Metrónídasól í lifrinni ---------- */
const LIFUR: P3[] = [[0, 0, 0], [1.6, 0.1, -0.2], [-1.6, -0.05, -0.2], [0.8, 1.35, -0.3], [-0.8, 1.33, -0.3], [0.8, -1.33, -0.3], [-0.8, -1.35, -0.3]]
export function Lyfid({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useMemo(() => [new THREE.Color('#a8604a'), new THREE.Color('#6a5f58')], []), d = (i: number) => (v ? S(t0.current, 2.6 + i * 0.55, 4.2 + i * 0.55) : 0)
  return <Rammi y={0.35} snu={[0.1, -0.18, 0]}>
    <Agnir key={v} n={7} litur="#fff" lita={(i, c) => { c.copy(l[0]).lerp(l[1], d(i)) }} f={(i, t, o) => { o.position.set(...LIFUR[i]); o.rotation.z = i; o.scale.setScalar(0.84 * (1 - 0.3 * d(i)) * (1 + 0.01 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={7} litur="#5a3478" ljos={0.05} f={(i, _t, o) => { const p = LIFUR[i]; o.position.set(p[0], p[1], p[2] + 0.68 - 0.2 * d(i)); o.scale.setScalar(0.3 * (1 - 0.55 * d(i))) }}><sphereGeometry args={[1, 32, 24]} /></Agnir>
    <Agnir n={42} litur="#8ad0e0" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 1811) + t * 0.14) % 1, p = LIFUR[i % 7]; o.position.set(p[0] + 0.45 * Math.sin(i * 3) + (1 - u) * 1.6, p[1] + 0.4 * Math.cos(i * 5) + (1 - u) * 1.8, 0.75); o.rotation.set(t + i, i, 0); o.scale.setScalar(S(t0.current, 0, 1) * Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki key={'m' + v} position={[0, -2.85, 0]} texti={v ? 'Lifrarfrumur deyja' : 'Lifrin þolir lyfið oftast'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={10} haed={0.115} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={C} merki="Einn í 360 svona hópum" />
