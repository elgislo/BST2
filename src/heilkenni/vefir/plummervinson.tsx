import { useMemo } from 'react'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S } from '../Rammi'
import { FRUMA } from './wiskottaldrich'

const JARN = '#d8703a', HIMNA = '#c08078', FAEDA = '#c89a50', VATN = '#6ab0d8', TAEKI = '#5ab8a0'

/** Hálft vélinda sem er opið að áhorfanda. himna: hve langt hún nær inn. bitinn fer niður eða situr fastur. */
const RO = 1.05, HY = 0.55, NH = 64
function Velinda({ himna, bitar, tappi, viddun = 0, merki, lykill }: { himna: number; bitar: 'fast' | 'vatn' | null; tappi: boolean; viddun?: number; merki: string; lykill: string }) {
  const h = useMjukt(himna, 0.7), vk = useMjukt(viddun, 0.5), t0 = useTimi(lykill), ytra = useVef({ a: '#b86a60', b: '#8a4440', tid: 3, hryf: 0.012, gljai: 0.25, tvihlida: true }), innra = useVef({ a: '#d89a90', b: '#b87068', tid: 4, hryf: 0.01, gljai: 0.4, tvihlida: true })
  const y = () => { const u = (t0.current % 5.5) / 5.5; return tappi ? Math.max(HY + 0.42, 2.7 - 5.6 * u) + (2.7 - 5.6 * u < HY + 0.42 ? 0.05 * Math.sin(t0.current * 9) * Math.exp(-3 * (u - 0.31)) : 0) : 2.7 - 5.6 * u }
  return <Rammi y={0.35} snu={[0.28, -0.32, 0]}>
    <mesh material={ytra} position={[0, 0.1, 0]} raycast={() => null}><cylinderGeometry args={[RO + 0.24, RO + 0.24, 4.6, 72, 30, true, Math.PI / 2, Math.PI]} /></mesh>
    <mesh material={innra} position={[0, 0.1, 0]} raycast={() => null}><cylinderGeometry args={[RO, RO, 4.6, 72, 30, true, Math.PI / 2, Math.PI]} /></mesh>
    {[1, -1].map((s) => <mesh key={s} position={[s * (RO + 0.12), 0.1, 0]} raycast={() => null}><boxGeometry args={[0.24, 4.6, 0.02]} /><Mott c="#a85a54" /></mesh>)}
    {/* Þunn himna sem vex inn frá veggnum. Hún er gerð úr geirum svo hún geti rifnað. */}
    <Agnir n={NH} litur={HIMNA} ljos={0} f={(i, t, o) => {
      const w = Math.PI + (i + 0.5) / NH * Math.PI, r = h.current * RO * (1 + 0.05 * Math.sin(i * 0.9)) * (1 - 0.72 * vk.current * (0.85 + 0.15 * Math.sin(i * 2.3))); if (r < 0.03) return false
      const c = RO - r / 2; o.position.set(Math.cos(w) * c, HY - 0.25 * vk.current * r + 0.012 * Math.sin(t * 2 + i * 0.3), Math.sin(w) * c); o.rotation.y = -w; o.rotation.z = -0.5 * vk.current; o.scale.set(r * 0.56, 0.05, 0.075)
    }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    {bitar === 'fast' && <Agnir n={9} litur={FAEDA} ljos={0} f={(i, t, o) => { const k = i ? 0.26 : 0.4, w = i * 2.4; o.position.set(i ? Math.cos(w) * 0.27 : 0, y() + (i ? Math.sin(i * 1.7) * 0.22 : 0), -0.42 + (i ? Math.sin(w) * 0.22 : 0)); o.rotation.set(i + t * 0.2, i, 0); o.scale.setScalar(k * (1 - S(-y(), 1.75, 2.15))) }}><icosahedronGeometry args={[1, 3]} /></Agnir>}
    {bitar === 'vatn' && <Agnir n={130} litur={VATN} ljos={0.12} r={0.075} f={(i, t, o) => { const u = (slembi(i, 1801) + t * 0.32) % 1, yy = 2.5 - 4.6 * u, w = slembi(i, 1802) * 6.283, op = 1 - 0.75 * h.current * Math.exp(-(((yy - HY) / 0.45) ** 2)), r = 0.75 * Math.sqrt(slembi(i, 1803)) * op; o.position.set(Math.cos(w) * r, yy, -0.35 * op + Math.sin(w) * r * 0.45 + 0.35 * (1 - op)); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 8)) }} />}
    {viddun > 0 && <group position={[0, 0, -0.35]}><Agnir n={1} litur={TAEKI} ljos={0.05} f={(_i, _t, o) => { const u = S(t0.current % 8, 0.3, 3) - S(t0.current % 8, 5, 7.5); o.position.y = 5 - 3.9 * u; if (u < 0.02) return false }}><latheGeometry args={[[[0.001, -2.3], [0.1, -2.2], [0.14, -1.6], [0.62, 0], [0.62, 1.2], [0.2, 1.7], [0.2, 2.6]].map(([a, b]) => new THREE.Vector2(a, b)), 48]} /></Agnir></group>}
    <Merki key={lykill} position={[0, -2.65, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Himnan = ({ v }: Senueigindi) => <Velinda himna={v ? 0.62 : 0} bitar={v === 1 ? 'vatn' : 'fast'} tappi={v === 2} lykill={'h' + v} merki={['Bitinn rennur niður', 'Vökvi kemst fram hjá', 'Fastur biti stöðvast'][v]} />
export const Jarngjof = ({ v }: Senueigindi) => <Velinda himna={v ? 0.12 : 0.62} bitar="fast" tappi={!v} lykill={'j' + v} merki={v ? 'Kyngingin batnar hjá mörgum' : 'Fastur biti stöðvast'} />
export const Vikkun = ({ v }: Senueigindi) => <Velinda himna={0.62} bitar={v ? null : 'fast'} tappi={!v} viddun={v} lykill={'v' + v} merki={v ? 'Himnan rifnar og leiðin opnast' : 'Himnan þrengir leiðina'} />

/* ---------- Járnið í slímhúðinni ---------- */
const DL = 11, LG = 5
/** Frumur verða til neðst, færast upp og detta af. Járnið fylgir þeim. */
export function Slimhudin({ v }: Senueigindi) {
  const j = useMjukt(v ? 0.12 : 1, 0.5), hve = useMjukt(v ? 0.55 : 1, 0.5), l = useMemo(() => [new THREE.Color('#d8a0a0'), new THREE.Color('#b8a4a8')], [])
  const stad = (i: number, t: number, o: THREE.Object3D) => { const d = i % DL, u = ((Math.floor(i / DL) + t * 0.14 + 0.5 * (d % 2)) % (LG + 1)) / (LG + 1), p = S(u, 0.86, 1), y = -1.45 + 3.2 * hve.current * u; o.position.set((d - 5) * 0.56 + 0.3 * p, y + 0.8 * p, 0.25 * p); return u }
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    <mesh position={[0, -1.85, 0]} raycast={() => null}><boxGeometry args={[6.3, 0.35, 0.9]} /><Mott c="#8a4a54" /></mesh>
    <Agnir n={DL * (LG + 1)} litur="#fff" lita={(_i, c) => { c.copy(l[1]).lerp(l[0], j.current) }} f={(i, t, o) => { const u = stad(i, t, o), f = S(u, 0.1, 0.75); o.rotation.z = 0.6 * S(u, 0.86, 1); o.scale.set(0.27 + 0.06 * f, (0.27 - 0.12 * f) * (0.6 + 0.4 * hve.current), 0.3).multiplyScalar(Math.min(1, u * 12) * (1 - S(u, 0.9, 1))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={DL * (LG + 1) * 3} litur={JARN} ljos={0.35} r={0.055} f={(i, t, o) => { const k = Math.floor(i / 3), u = stad(k, t, o); if (slembi(i, 1811) > j.current) return false; o.position.x += ((i % 3) - 1) * 0.13; o.position.z += 0.34; o.position.y += 0.03 * Math.sin(t * 3 + i); o.scale.setScalar(Math.min(1, u * 12) * (1 - S(u, 0.86, 0.95))) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Lítið járn, þynnri slímhúð' : 'Járn í nýjum frumum'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Rauðkornin ---------- */
export function Raudkornin({ v }: Senueigindi) {
  const k = useMjukt(v, 0.6), g = useNet('blodfrumur'), l = useMemo(() => [new THREE.Color('#c83038'), new THREE.Color('#d88a84')], [])
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    <Agnir n={46} litur="#fff" lita={(_i, c) => { c.copy(l[0]).lerp(l[1], k.current) }} f={(i, t, o) => { if (slembi(i, 1821) < 0.3 * k.current) return false; const u = (slembi(i, 1822) + t * 0.05) % 1; o.position.set(-3.3 + 6.6 * u, 3.9 * (slembi(i, 1823) - 0.5) + 0.12 * Math.sin(t + i), 1.4 * (slembi(i, 1824) - 0.5)); o.rotation.set(t * 0.4 * (slembi(i, 1825) - 0.5) + i, i * 2 + t * 0.2, 0); o.scale.setScalar(0.4 * (1 - 0.28 * k.current * (0.7 + 0.6 * slembi(i, 1826))) * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Smærri og fölari rauðkorn' : 'Rauðkorn full af hemóglóbíni'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tölur ---------- */
export const Hverjir = () => <Punktar n={132} b={22} lit={113} c="#d87a9a" merki="113 af 132 voru konur" />
export const Haettan = () => <Punktar n={132} b={22} lit={6} c="#e0503c" merki="6 af 132 með krabbamein" />
