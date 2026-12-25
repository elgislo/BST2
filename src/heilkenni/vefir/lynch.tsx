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
import { Rammi, S } from '../Rammi'
import { Eintokin } from './lifraumeni'
import { Speglunin } from './peutzjeghers'
import { FRUMA } from './wiskottaldrich'

const BAS = ['#5f94dc', '#e0a848', '#6ab890', '#c87aa8'], VILLA = '#ff5040', VID = '#6ac8d0'

/* ---------- Villa í afritun ---------- */
const N = 17, VST = 9, X = (i: number) => (i - (N - 1) / 2) * 0.4, tegund = (i: number) => Math.floor(slembi(i, 871) * 4)
/** Nýr þráður raðast á móti þeim gamla. Eitt par passar ekki. v 0: viðgerð, 1: engin viðgerð. */
export function Villan({ v }: Senueigindi) {
  const t0 = useTimi(v), L = 11, q = () => t0.current % L, ens = useRef<THREE.Group>(null)
  const kominn = (i: number) => S(q(), 0.3 + i * 0.14, 0.8 + i * 0.14), lagad = () => (v ? 0 : S(q(), 6, 6.8))
  useFrame(({ clock }) => { if (!ens.current) return; const u = q(), a = S(u, 3.4, 5) * (1 - S(u, 7.6, 8.8)); ens.current.visible = !v && a > 0.02; ens.current.position.set(X(VST) + 2.6 * (1 - S(u, 3.4, 5)), -0.55 - 1.4 * (1 - a), 0.45); ens.current.rotation.z = 0.12 * Math.sin(clock.elapsedTime * 4) })
  const c = useMemo(() => BAS.map((x) => new THREE.Color(x)), []), villa = useMemo(() => new THREE.Color(VILLA), [])
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    {/* Gamli þráðurinn */}
    <Agnir n={N} litur="#8a86b0" ljos={0.03} f={(i, t, o) => { o.position.set(X(i), 0.95 + 0.04 * Math.sin(t + i * 0.5), 0) }}><boxGeometry args={[0.36, 0.2, 0.3]} /></Agnir>
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, k) => { k.copy(c[tegund(i)]) }} f={(i, t, o) => { o.position.set(X(i), 0.56 + 0.04 * Math.sin(t + i * 0.5), 0) }}><capsuleGeometry args={[0.13, 0.32, 10, 20]} /></Agnir>
    {/* Nýi þráðurinn */}
    <Agnir n={N} litur="#b0a0c0" ljos={0.03} f={(i, t, o) => { const k = kominn(i); if (k < 0.03) return false; o.position.set(X(i), -0.45 - 1.3 * (1 - k) + 0.04 * Math.sin(t + i * 0.5), 0); o.scale.setScalar(k) }}><boxGeometry args={[0.36, 0.2, 0.3]} /></Agnir>
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, k) => { if (i === VST && lagad() < 0.5) k.copy(villa); else k.copy(c[tegund(i) ^ 1]) }} f={(i, t, o) => { const k = kominn(i); if (k < 0.03) return false; const rangt = i === VST ? 1 - lagad() : 0; o.position.set(X(i) + 0.1 * rangt, -0.06 - 1.3 * (1 - k) - 0.06 * rangt + 0.04 * Math.sin(t + i * 0.5), 0.06 * rangt); o.rotation.z = 0.55 * rangt; o.scale.setScalar(k * (i === VST ? 1 - 0.7 * Math.sin(Math.PI * lagad()) + 0.08 * rangt * Math.sin(t * 6) : 1)) }}><capsuleGeometry args={[0.13, 0.32, 10, 20]} /></Agnir>
    <group ref={ens}>{[-0.42, 0.42].map((x) => <mesh key={x} position={[x, 0, 0]} geometry={FRUMA} scale={0.52} raycast={() => null}><meshPhysicalMaterial color={VID} transparent opacity={0.72} roughness={0.5} clearcoat={0.3} envMapIntensity={0.3} /></mesh>)}</group>
    <Merki position={[-2.5, 1.55, 0]} texti="Gamall þráður" flokkur="daufur" /><Merki position={[-2.6, -1.0, 0]} texti="Nýr þráður" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Villan verður eftir' : 'Villan finnst og er löguð'} flokkur="fremst" />
  </Rammi>
}
export const Hoggin = Eintokin

/* ---------- Smásar endurtekningar lengjast og styttast ---------- */
const LENGD = [13, 7, 17, 10, 15], VENJA = 12
export function Endurtekningar({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7)
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <Agnir n={5 * 18} litur="#fff" ljos={0} lita={(i, c) => { c.set(i % 2 ? '#e0a848' : '#5f94dc') }} f={(i, t, o) => { const r = Math.floor(i / 18), j = i % 18, l = VENJA + (LENGD[r] - VENJA) * k.current, s = THREE.MathUtils.clamp(l - j, 0, 1); if (s < 0.03) return false; o.position.set(-2.1 + j * 0.28, 1.75 - r * 0.85 + 0.03 * Math.sin(t * 1.5 + j * 0.4 + r), 0); o.scale.setScalar(s) }}><sphereGeometry args={[0.17, 26, 20]} /></Agnir>
    <Agnir n={10} litur="#6a6488" ljos={0.02} f={(i, t, o) => { const r = i >> 1, e = i % 2, l = VENJA + (LENGD[r] - VENJA) * k.current; o.position.set(e ? -2.1 + l * 0.28 + 0.3 : -2.75, 1.75 - r * 0.85 + 0.03 * Math.sin(t * 1.5 + (e ? l * 0.4 : 0) + r), 0); o.rotation.z = Math.PI / 2 }}><capsuleGeometry args={[0.1, 0.5, 8, 16]} /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Lengdin er á reiki' : 'Allar jafn langar'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Áhætta eftir geni ---------- */
const TOLUR = [[81, 84, 62, 34], [71, 75, 42, 34]], GEN = ['MLH1', 'MSH2', 'MSH6', 'PMS2']
export const Genin = ({ v }: Senueigindi) => <Sulur s={GEN.map((n, i) => ({ n, h: TOLUR[v][i] / 100, c: ['#c8606a', '#d8884a', '#c8b050', '#6aa8a0'][i] }))} merki={v ? 'Karlar við 75 ára aldur' : 'Konur við 75 ára aldur'} />
export const Speglun = (p: Senueigindi) => <Speglunin {...p} v={1} />

/* ---------- Ónæmiskerfið sér villurnar ---------- */
export function Onaemid({ v }: Senueigindi) {
  const g = useNet('sjuk'), k = useMjukt(v, 0.8), t0 = useTimi(v), kr = useRef<THREE.Mesh>(null), illt = useVef({ a: '#9a5fb0', b: '#4e2a66', tid: 2.4, hryf: 0.03, gljai: 0.3 })
  const eydd = () => (v ? S(t0.current, 2.5, 7) : 0)
  useFrame(({ clock }) => { if (kr.current) { kr.current.scale.setScalar(1.05 * (1 - 0.55 * eydd())); kr.current.rotation.y = clock.elapsedTime * 0.12 } })
  const st = useMemo(() => Array.from({ length: 40 }, (_, i) => { const y = 1 - (i + 0.5) / 20, h = i * 2.4, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(h) * r, y, Math.sin(h) * r) }), [])
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh ref={kr} geometry={g.krabbi0} material={illt} raycast={() => null} />
    {/* Breyttu próteinin á yfirborðinu */}
    <Agnir n={40} litur="#fff" ljos={0} lita={(i, c) => { c.set(['#ffb040', '#50d0c0', '#ff7090', '#a0d850'][i % 4]) }} f={(i, t, o) => { const e = 1 - 0.55 * eydd(); o.position.copy(st[i]).multiplyScalar(1.16 * e + 0.02 * Math.sin(t * 2 + i)); o.rotation.set(i, i, 0); o.scale.setScalar(0.11 * e) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    <Agnir n={8} litur="#5a98d8" ljos={0.06} f={(i, t, o) => { const h = (i / 8) * Math.PI * 2 + t * 0.08, r = 2.35 - 0.75 * k.current - 0.45 * eydd() + 0.05 * Math.sin(t * 1.5 + i); o.position.set(Math.cos(h) * r * 1.12, Math.sin(h) * r * 0.92, 0.3); o.rotation.set(i, t * 0.2 + i, 0); o.scale.setScalar(0.42) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    {/* PD-1 bremsan (rauð) og lyfið (grænt) sem hylur hana */}
    <Agnir n={8} litur="#fff" ljos={0} lita={(_i, c) => { c.set(v ? '#6ad890' : '#e85048') }} f={(i, t, o) => { const h = (i / 8) * Math.PI * 2 + t * 0.08, r = 2.35 - 0.75 * k.current - 0.45 * eydd() + 0.05 * Math.sin(t * 1.5 + i) - 0.46; o.position.set(Math.cos(h) * r * 1.12, Math.sin(h) * r * 0.92, 0.55); o.scale.setScalar(0.13) }}><sphereGeometry args={[1, 20, 16]} /></Agnir>
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'T-frumurnar ráðast á æxlið' : 'Hemillinn heldur T-frumum frá'} flokkur="fremst" />
  </Rammi>
}
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={4} c="#d8884a" merki="Allt að 4 af 1000" />
