import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** cl: opnar klóríðrásir. vatn: vökvinn undir slíminu. slim: þykkt slímsins. hr: hraði þess. ba: bakteríur. ne: bólgufrumur. */
const STIG = [
  { cl: 1, vatn: 1, slim: 0.25, hr: 1, ba: 0.08, ne: 0, merki: 'Klóríð fer út og vatnið eltir' },
  { cl: 0, vatn: 0.45, slim: 0.45, hr: 0.4, ba: 0.12, ne: 0, merki: 'Klóríð kemst ekki út' },
  { cl: 0, vatn: 0.12, slim: 0.85, hr: 0.05, ba: 0.25, ne: 0, merki: 'Bifhárin sitja föst' },
  { cl: 0, vatn: 0.1, slim: 1, hr: 0.02, ba: 1, ne: 0.25, merki: 'Bakteríur fjölga sér í slíminu' },
  { cl: 0, vatn: 0.08, slim: 1.15, hr: 0, ba: 0.9, ne: 1, merki: 'Bólgufrumur streyma að' },
  { cl: 0, vatn: 0.3, slim: 0.5, hr: 0.45, ba: 0.4, ne: 0.4, merki: 'Slímið er þynnra' },
  { cl: 0, vatn: 0.12, slim: 0.95, hr: 0.05, ba: 0.15, ne: 0.35, merki: 'Færri bakteríur' },
]
const NX = 15, NZ = 3, BR = 0.92, HIMNA = -0.95, X = (i: number) => (i - (NX - 1) / 2) * BR, BIKAR = (i: number, k: number) => (i * 3 + k * 5) % 7 === 3, NH = 9, RASIR = [2, 4, 7, 9, 12]
/** Loftvegur þakinn bifhárum. Klóríðrásin CFTR stýrir því hve mikið vatn er undir slíminu. */
export function Loftvegur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur')
  const CL = useMjukt(a.cl, 1), V = useMjukt(a.vatn, 0.6), S = useMjukt(a.slim, 0.6), H = useMjukt(a.hr, 0.8), B = useMjukt(a.ba, 0.5), N = useMjukt(a.ne, 0.5)
  const fruma = useMemo(() => new RoundedBoxGeometry(0.88, 2.1, 0.88, 5, 0.14), []), har = useMemo(() => new THREE.CapsuleGeometry(0.022, 0.62, 4, 8).translate(0, 0.33, 0), []), kjarni = useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])
  const vefur = useVef({ a: '#e2958f', b: '#a8545a', tid: 4, hryf: 0.03, gljai: 0.5 }), bikar = useVef({ a: '#c9c06a', b: '#8a8436', tid: 5, hryf: 0.04, gljai: 0.6 }), kj = useVef({ a: '#7a4a98', b: '#4a2468', tid: 4, hryf: 0.03 }), hv = useVef({ a: '#f0e4c0', b: '#b0986a', tid: 5, hryf: 0.03, gljai: 0.5 })
  const e = useMemo(() => ({ har: new THREE.MeshPhysicalMaterial({ color: '#f6c8c0', roughness: 0.4, clearcoat: 0.6 }), vatn: new THREE.MeshPhysicalMaterial({ color: '#7cc8f0', transparent: true, opacity: 0.22, roughness: 0.1, clearcoat: 1, depthWrite: false }), slim: new THREE.MeshPhysicalMaterial({ color: '#d2d676', transparent: true, opacity: 0.6, roughness: 0.18, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), ljost: new THREE.Color('#e4eaa0'), seigt: new THREE.Color('#a8a83a') }), [])
  const vatnY = () => HIMNA + lerp(0.2, 0.72, V.current), slimT = () => lerp(0.2, 1.75, S.current / 1.15)
  const t0 = useMemo(() => ({ t: 0, f: 0 }), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); t0.t += d; t0.f += d * H.current; e.slim.color.copy(e.ljost).lerp(e.seigt, S.current / 1.15); e.slim.opacity = lerp(0.42, 0.74, S.current / 1.15) })
  const topp = (x: number, z: number) => vatnY() + slimT() * (1 + 0.16 * Math.sin((x - t0.f * 0.9) * 1.7 + z) + 0.1 * Math.sin((x - t0.f * 0.9) * 3.9 - z * 1.7))
  const iSlimi = (i: number, o: THREE.Object3D, k: number) => { const x = -6.4 + ((((slembi(i, k) * 12.8 + t0.f * 0.9) % 12.8) + 12.8) % 12.8), u = 0.12 + 0.76 * slembi(i, k + 1); o.position.set(x, lerp(vatnY(), topp(x, 0), u), 0.12 - 0.5 * slembi(i, k + 2)); return Math.min(1, (x + 6.4) * 2, (6.4 - x) * 2) }
  return <group position={sima ? [0.1, 1.0, 0] : [0.75, 0.05, 0]} rotation={[0.08, -0.1, 0]} scale={sima ? 0.5 : 0.92}>
    {[false, true].map((bi) => <Eintok key={String(bi)} n={NX * NZ} geo={fruma} efni={bi ? bikar : vefur} f={(n, o) => { const i = n % NX, k = Math.floor(n / NX); if (BIKAR(i, k) !== bi) return false; o.position.set(X(i), HIMNA - 1.05, -0.46 - k * BR) }} />)}
    <Eintok n={NX} geo={kjarni} efni={kj} f={(i, o) => { o.position.set(X(i), HIMNA - 1.42 + 0.12 * Math.sin(i * 4), -0.1); o.scale.set(0.25, 0.33, 0.14) }} />
    {/* Bifhárin slá í bylgju ef vökvinn er nógu djúpur */}
    <Eintok n={NX * NZ * NH} geo={har} efni={e.har} f={(n, o, t) => { const c = n % (NX * NZ), i = c % NX, k = Math.floor(c / NX), j = Math.floor(n / (NX * NZ)); if (BIKAR(i, k)) return false; const x = X(i) - 0.36 + 0.09 * j, z = -0.08 - k * BR - 0.3 * (j % 3) * 0.9, fast = 1 - V.current; o.position.set(x, HIMNA - 0.02, z); o.rotation.z = lerp(-0.55 * Math.sin(t * 7 * (0.25 + 0.75 * H.current) - x * 1.6) * H.current - 0.15, -1.05 + 0.25 * Math.sin(j * 3 + i), mjuk(0.5, 1, fast)) }} />
    {/* Klóríðrásir í himnunni og natríumrásir við hliðina */}
    <Agnir n={RASIR.length * 6} litur="#fff" lita={(_i, c) => { c.set('#6a5a58').lerp(new THREE.Color('#5fe08a'), CL.current) }} f={(n, _t, o) => { const r = RASIR[n % RASIR.length], w = (Math.floor(n / RASIR.length) / 6) * 6.283, q = lerp(0.075, 0.13, CL.current); o.position.set(X(r) - 0.17 + Math.cos(w) * q, HIMNA - 0.02, 0.04 + Math.sin(w) * q * 0.7) }}><capsuleGeometry args={[0.058, 0.3, 6, 12]} /></Agnir>
    <Agnir n={RASIR.length * 4} litur="#ffb454" ljos={0.15} f={(n, _t, o) => { const r = RASIR[n % RASIR.length], w = (Math.floor(n / RASIR.length) / 4) * 6.283; o.position.set(X(r) + 0.23 + Math.cos(w) * 0.09, HIMNA - 0.02, 0.04 + Math.sin(w) * 0.07) }}><capsuleGeometry args={[0.052, 0.26, 6, 12]} /></Agnir>
    {/* Klóríð fer upp um rásina. Þegar hún er lokuð hrannast það upp fyrir neðan. */}
    <Agnir n={75} litur="#8dffa8" ljos={0.85} r={0.062} f={(i, t, o) => { const x = X(RASIR[i % RASIR.length]) - 0.17, u = (slembi(i, 1) + t * 0.2) % 1, op = CL.current; if (slembi(i, 2) < op) { o.position.set(x + (u > 0.6 ? (u - 0.6) * 1.6 * (slembi(i, 3) - 0.5) : 0), lerp(HIMNA - 1.2, vatnY() - 0.05, u), 0.08); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) } else o.position.set(x + 0.42 * (slembi(i, 4) - 0.5) + 0.03 * Math.sin(t * 3 + i), HIMNA - 0.28 - 0.55 * slembi(i, 5) + 0.04 * Math.sin(t * 4 + i * 2), 0.06) }} />
    {/* Natríum fer alltaf inn og dregur vatn með sér */}
    <Agnir n={45} litur="#ffd08a" ljos={0.7} r={0.05} f={(i, t, o) => { const u = (slembi(i, 6) + t * lerp(0.34, 0.2, CL.current)) % 1; o.position.set(X(RASIR[i % RASIR.length]) + 0.23, lerp(vatnY(), HIMNA - 1.1, u), 0.08); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }} />
    <Agnir n={90} litur="#7ad0ff" ljos={0.6} f={(i, t, o) => { const ut = slembi(i, 7) < CL.current * 0.85, u = (slembi(i, 8) + t * 0.16) % 1; if (!ut && slembi(i, 9) > 0.45) return false; o.position.set(-6 + 12 * slembi(i, 10), ut ? lerp(HIMNA - 0.5, vatnY(), u) : lerp(vatnY() + 0.1, HIMNA - 0.7, u), 0.1); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.075, 2]} /></Agnir>
    <Jardlag x0={-6.8} x1={6.8} dypt={2.7} n={60} m={4} topp={vatnY} botn={() => HIMNA} efni={e.vatn} lykill={() => V.current} rod={3} />
    <Jardlag x0={-6.8} x1={6.8} dypt={2.7} n={120} m={12} topp={topp} botn={() => vatnY()} efni={e.slim} lykill={() => t0.f * 3 + S.current * 7 + V.current * 11} rod={4} />
    {/* Ryk og bakteríur í slíminu */}
    <Agnir n={26} litur="#6a5a4a" ljos={0} f={(i, _t, o) => { const k = iSlimi(i, o, 11); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0, k) * (0.6 + 0.7 * slembi(i, 14))) }}><icosahedronGeometry args={[0.07, 0]} /></Agnir>
    <Agnir n={130} litur="#3fae5a" ljos={0.3} f={(i, t, o) => { if ((i + 0.5) / 130 > B.current) return false; const k = iSlimi(i % 26, o, 21); o.position.x += 0.9 * (slembi(i, 24) - 0.5); o.position.y = lerp(vatnY() + 0.1, topp(o.position.x, 0) - 0.1, slembi(i, 25)); o.position.z = 0.16 - 0.3 * slembi(i, 26); o.rotation.set(0, 0.4 * Math.sin(i), i * 1.7 + 0.25 * Math.sin(t * 1.3 + i)); o.scale.setScalar(Math.max(0, k)) }}><capsuleGeometry args={[0.055, 0.2, 6, 12]} /></Agnir>
    <Eintok n={16} geo={g.neutrofill} efni={hv} f={(i, o, t) => { const k = mjuk(slembi(i, 31) * 0.75, slembi(i, 31) * 0.75 + 0.25, N.current); if (k < 0.02) return false; const x = -5.4 + (i % 8) * 1.5 + 0.5 * slembi(i, 32); o.position.set(x + 0.08 * Math.sin(t * 0.7 + i), lerp(HIMNA - 1.9, lerp(vatnY() + 0.35, topp(x, 0) - 0.3, slembi(i, 33)), k), 0.25); o.rotation.set(i, t * 0.15 + i, 0); o.scale.setScalar(0.42 * k) }} />
    <Merki position={[X(4) - 0.17, sima ? HIMNA - 1.35 : HIMNA - 0.1, 0.4]} hlid={0} texti={a.cl ? 'Klóríðrás (CFTR)' : 'Rásin virkar ekki'} flokkur={a.cl ? '' : 'fremst'} />
    <Merki position={[1.6, HIMNA + lerp(0.2, 0.72, a.vatn) + lerp(0.2, 1.75, a.slim / 1.15) + 0.55, 0.3]} texti={stig || s ? (a.cl ? a.merki : stig === 1 && s < 1 ? 'Slímið þykknar' : a.merki) : 'Slímið berst burt'} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && <><Merki position={[4.3, HIMNA + 0.35, 0.3]} texti="Bifhár" flokkur="daufur" /><Merki position={[X(12) + 0.3, HIMNA - 1.5, 0.4]} texti="Þekjufruma" flokkur="daufur" /></>}
  </group>
}
