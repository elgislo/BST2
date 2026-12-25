import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** th: þykkt yfirhúðar. hr: hreistur. tf: T-frumur. bod: boðefni. ae: vídd æða. hradi: hraði frumnanna upp. */
const STIG = [
  { th: 0, hr: 0, tf: 0.05, bod: 0, ae: 0, hradi: 0.05, merki: 'Þunn yfirhúð' },
  { th: 0.06, hr: 0, tf: 0.6, bod: 0.15, ae: 0.25, hradi: 0.06, merki: 'T-frumur safnast að' },
  { th: 0.4, hr: 0.25, tf: 0.9, bod: 1, ae: 0.6, hradi: 0.2, merki: 'Bólguboð örva húðfrumur' },
  { th: 1, hr: 1, tf: 1, bod: 0.9, ae: 1, hradi: 0.34, merki: 'Hreistur hleðst upp' },
  { th: 0.8, hr: 0.7, tf: 0.75, bod: 0.55, ae: 0.8, hradi: 0.26, merki: 'Bólgan heldur áfram' },
]
const Y = 0.95, BYLGJA = 1.24, NF = 420
/** Bletturinn er í miðjunni með skörpum mörkum og heil húð er sitt hvorum megin. */
const blettur = (x: number) => mjuk(-4.6, -3.7, x) * mjuk(4.7, 3.8, x)
export function Blettur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), W = useMjukt(a.th, 0.6), R = useMjukt(a.hr, 0.6), F = useMjukt(a.tf, 0.6), B = useMjukt(a.bod, 0.8), A = useMjukt(a.ae, 0.7), V = useMjukt(a.hradi, 0.8), ferd = useRef(0), bl = useRef(0)
  const horn = useVef({ a: '#b8a894', b: '#7d6c5c', tid: 7, hryf: 0.09, gljai: 0.25, tvihlida: true }), yf = useVef({ a: '#e8a08c', b: '#b4604e', tid: 3, hryf: 0.015, gljai: 0.3, tvihlida: true }), le = useVef({ a: '#c87a70', b: '#7e3a40', tid: 2, hryf: 0.04, gljai: 0.2, tvihlida: true }), tf = useVef({ a: '#a878e8', b: '#5c34a0', tid: 6, hryf: 0.05, gljai: 0.5 }), aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.42, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); ferd.current += d * V.current; bl.current += d * lerp(0.12, 0.3, A.current) })
  const alda = (x: number) => 0.5 + 0.5 * Math.cos((x * 6.283) / BYLGJA)
  /** Neðri brún yfirhúðar. Í sóra teygja totur sig djúpt niður. */
  const nedri = (x: number) => Y - 0.62 - 0.22 * alda(x) - W.current * blettur(x) * (0.1 + 1.55 * Math.pow(alda(x), 0.7))
  const efri = (x: number, z: number) => Y + 0.34 * W.current * blettur(x) + 0.03 * Math.sin(x * 2.1 + z * 1.7)
  const hreistur = (x: number, z: number) => efri(x, z) + 0.09 + R.current * blettur(x) * (0.3 + 0.16 * Math.sin(x * 5.3 + z * 3) + 0.1 * Math.sin(x * 11 - z * 5))
  const l = () => W.current * 5 + R.current * 3
  /** Æðatota á milli húðtotanna: upp öðrum megin og niður hinum megin. */
  const TOTA = 11, tx = (i: number) => (i - 5) * BYLGJA + BYLGJA / 2
  const lykkja = (i: number, u: number, o: THREE.Vector3) => { const x = tx(i), k = blettur(x), topp = nedri(x) - 0.13, br = lerp(0.09, 0.13, A.current * k), w = u * 2 - 1, y = lerp(topp, -1.95, Math.pow(Math.abs(w), 1.5)); return o.set(x + Math.sign(w) * br * mjuk(0, 0.25, Math.abs(w)) + 0.05 * A.current * k * Math.sin(y * 9 + i), y, 0.1) }
  const v = useMemo(() => new THREE.Vector3(), [])
  return <group position={sima ? [0.1, 0.95, 0] : [0.7, 0.35, 0]} rotation={[0.16, -0.1, 0]} scale={sima ? 0.53 : 0.92}>
    <Jardlag topp={hreistur} botn={(x) => efri(x, 0) - 0.01} n={190} efni={horn} lykill={l} />
    <Jardlag topp={efri} botn={nedri} n={190} efni={yf} lykill={l} />
    <Jardlag topp={(x) => nedri(x) - 0.004} botn={() => -3} n={190} efni={le} lykill={l} />
    {/* Húðfrumur færast frá neðsta laginu upp að yfirborðinu */}
    <Agnir n={NF} litur="#f7bca6" ljos={0.05} f={(i, _t, o) => { const x = -6.9 + 13.8 * ((i + 0.5) / NF), k = blettur(x), u = (slembi(i, 1) + ferd.current * lerp(0.2, 1, k) * (0.8 + 0.4 * slembi(i, 2))) % 1, y0 = nedri(x) + 0.09, y1 = efri(x, 0) - 0.05; o.position.set(x + 0.05 * Math.sin(i * 5), lerp(y0, y1, u), 0.02); const m = Math.min(1, u * 12, (1 - u) * 14); o.scale.set(m * lerp(0.85, 1.35, u), m * lerp(1.05, 0.5, u), m * 0.6) }}><sphereGeometry args={[0.095, 14, 10]} /></Agnir>
    <Agnir n={NF} litur="#7a4a9a" ljos={0.06} f={(i, _t, o) => { const x = -6.9 + 13.8 * ((i + 0.5) / NF), k = blettur(x), u = (slembi(i, 1) + ferd.current * lerp(0.2, 1, k) * (0.8 + 0.4 * slembi(i, 2))) % 1, y0 = nedri(x) + 0.09, y1 = efri(x, 0) - 0.05; if (u > 0.82 && k * W.current < 0.4) return false; o.position.set(x + 0.05 * Math.sin(i * 5), lerp(y0, y1, u), 0.075); const m = Math.min(1, u * 12, (1 - u) * 14); o.scale.set(m * lerp(1, 1.4, u), m * lerp(1, 0.6, u), m) }}><sphereGeometry args={[0.038, 10, 8]} /></Agnir>
    {/* Hreisturflögur losna */}
    <Agnir n={90} litur="#c9bcaa" ljos={0} f={(i, t, o) => { if (slembi(i, 3) > R.current) return false; const x = (slembi(i, 4) - 0.5) * 8.2, z = -slembi(i, 5) * 2.6, los = i % 6 === 0, u = (slembi(i, 6) + t * 0.05) % 1; o.position.set(x + (los ? u * 0.8 : 0), hreistur(x, z) + 0.03 + (los ? 1.3 * u : 0.05 * slembi(i, 7)), z); o.rotation.set((slembi(i, 8) - 0.5) * 0.9 + (los ? t * 0.6 : 0), i, (slembi(i, 9) - 0.5) * 0.9); o.scale.set(1, 1, 0.7).multiplyScalar(R.current * (0.7 + 0.8 * slembi(i, 10)) * (los ? 1 - u : 1)) }}><cylinderGeometry args={[0.2, 0.15, 0.028, 7]} /></Agnir>
    {/* Æðatotur */}
    <Agnir n={TOTA * 60} litur="#d8504a" ljos={0.05} f={(i, _t, o) => { const j = Math.floor(i / 60); lykkja(j, (i % 60) / 59, v); o.position.copy(v); o.position.z = 0.03; o.scale.setScalar(lerp(1, 1.9, A.current * blettur(tx(j)))) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir>
    <Agnir n={TOTA * 9} litur="#ff5a52" ljos={0.25} f={(i, t, o) => { const j = i % TOTA; lykkja(j, (slembi(i, 11) + bl.current) % 1, v); o.position.copy(v); o.position.z = 0.13; o.rotation.set(t + i, i, 0); o.scale.setScalar(0.055 * lerp(1, 1.5, A.current * blettur(tx(j)))) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <mesh position={[0, -2.15, 0.02]} rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.24, 0.24, 13.9, 30]} /></mesh>
    <Agnir n={60} litur="#e03a3a" ljos={0.16} f={(i, t, o) => { const u = (slembi(i, 12) + bl.current * 0.25) % 1; o.position.set(lerp(-6.9, 6.9, u), -2.15 + (slembi(i, 13) - 0.5) * 0.28, 0.12); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.09) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* T-frumur skríða úr æðunum upp að yfirhúðinni */}
    <Blodrur n={44} e={tf} f={(i, t, o) => { const k = mjuk(slembi(i, 14) * 0.75, slembi(i, 14) * 0.75 + 0.25, F.current), x = (slembi(i, 15) - 0.5) * 8, tota = Math.round((x - BYLGJA / 2) / BYLGJA) * BYLGJA + BYLGJA / 2, xx = lerp(x, tota + (slembi(i, 16) - 0.5) * 0.5, 0.75), y = lerp(-2.1, lerp(nedri(xx) - 0.22, -1.6, slembi(i, 17) ** 1.6), k); o.position.set(xx + 0.05 * Math.sin(t * 0.8 + i), Math.min(y, nedri(xx) - 0.18) + 0.04 * Math.cos(t * 0.9 + i), 0.22); o.rotation.set(i, i, 0); o.scale.setScalar(Math.max(0.001, 0.56 * k)) }} />
    {/* Bólguboð upp í yfirhúðina */}
    <Agnir n={170} litur="#ffb84a" ljos={0.9} r={0.032} f={(i, t, o) => { if (slembi(i, 18) > B.current) return false; const u = (slembi(i, 19) + t * 0.22) % 1, x = (slembi(i, 20) - 0.5) * 7.8; o.position.set(x + 0.15 * Math.sin(u * 6 + i), lerp(-1.5, nedri(x) + 0.7, u), 0.26); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={stig === 1 && s !== 1 ? [0.6, -0.5, 0.4] : [0.6, Y + 0.34 * a.th + 0.2 + 0.3 * a.hr, 0.2]} hlid={sima ? -60 : 60} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[5.3, Y - 0.35, 0.3]} texti="Yfirhúð" flokkur="daufur" /><Merki position={[5.3, -1.1, 0.3]} texti="Leðurhúð" flokkur="daufur" /><Merki position={[-3.2, -2.15, 0.4]} texti="Æð" flokkur="daufur" />
  </group>
}
