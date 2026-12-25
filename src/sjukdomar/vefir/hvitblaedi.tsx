import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Lag } from './sameiginlegt/pipa'

/** sp: hlutfall sprengifrumna í mergnum. ra, fl og hv: rauðkorn, blóðflögur og daufkyrningar í blóði. bs: sprengifrumur í blóði. */
const STIG = [
  { sp: 0, ra: 1, fl: 1, hv: 1, bs: 0, merki: 'Allar gerðir þroskast' },
  { sp: 0.05, ra: 1, fl: 1, hv: 1, bs: 0, merki: 'Fruma sem þroskast ekki' },
  { sp: 0.4, ra: 0.75, fl: 0.7, hv: 0.6, bs: 0.15, merki: 'Sprengifrumum fjölgar' },
  { sp: 0.8, ra: 0.5, fl: 0.35, hv: 0.3, bs: 0.5, merki: 'Mergurinn fyllist' },
  { sp: 1, ra: 0.28, fl: 0.12, hv: 0.08, bs: 1, merki: 'Ekkert pláss eftir' },
]
const MY = 1.15, RM = 1.62, AED = -2.15, RA = 0.82, NH = 9
type Teg = 0 | 1 | 2
const STADIR: { x: number; y: number; z: number; r: number; teg: Teg }[] = []
/** Stórkjörnungar fá sitt pláss fyrst, svo raðast minni frumur á milli. */
const STORAR = [[-2.5, 0.55], [1.2, -0.5], [3.9, 0.6]] as const
for (let i = 0; i < 5000 && STADIR.length < 230; i++) { const x = -5.3 + 10.6 * slembi(i, 1), y = (slembi(i, 2) - 0.5) * 2 * (RM - 0.2), z = 0.1 - 0.55 * slembi(i, 3); if (STORAR.some(([a, b]) => Math.hypot(a - x, b - y) < 0.82)) continue; if (STADIR.every((q) => Math.hypot(q.x - x, q.y - y, (q.z - z) * 1.2) > 0.4)) STADIR.push({ x, y, z, r: 0.85 + 0.25 * slembi(i, 4), teg: slembi(i, 5) < 0.5 ? 0 : slembi(i, 5) < 0.85 ? 1 : 2 }) }
STADIR.sort((p, q) => Math.hypot(p.x - 0.4, p.y) + 1.6 * slembi(Math.round(p.x * 90), 6) - Math.hypot(q.x - 0.4, q.y) - 1.6 * slembi(Math.round(q.x * 90), 6))
const N = STADIR.length
/** Bein skorið í tvennt með merg og æðin þar sem fullþroskaðar frumur fara út í blóðið. */
export function Mergurinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), SP = useMjukt(a.sp, 0.5), R = useMjukt(a.ra, 0.6), F = useMjukt(a.fl, 0.6), H = useMjukt(a.hv, 0.6), B = useMjukt(a.bs, 0.6)
  const bein = useVef({ a: '#ecdcbc', b: '#b89c70', tid: 5, hryf: 0.06, gljai: 0.3, tvihlida: true }), grisja = useVef({ a: '#9a3038', b: '#5a141e', tid: 5, hryf: 0.06, gljai: 0.4, tvihlida: true }), raudf = useVef({ a: '#ee8a86', b: '#b04a50', tid: 5, hryf: 0.03, gljai: 0.6 }), hvitf = useVef({ a: '#f2e6c4', b: '#c4aa78', tid: 6, hryf: 0.05, gljai: 0.5 }), eitil = useVef({ a: '#9cc4f0', b: '#5a86c0', tid: 5, hryf: 0.03, gljai: 0.5 }), spreng = useVef({ a: '#9a6ae8', b: '#5228a0', tid: 3.5, hryf: 0.05, gljai: 0.6 }), stor = useVef({ a: '#f0b0c8', b: '#b86a90', tid: 5, hryf: 0.05, gljai: 0.5 })
  const M = useMemo(() => ({ aed: new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.17, roughness: 0.5, clearcoat: 0.7, depthWrite: false }), raud: new THREE.MeshPhysicalMaterial({ color: '#d0242c', roughness: 0.4, clearcoat: 0.5, emissive: '#7a0a10', emissiveIntensity: 0.25 }), flaga: new THREE.MeshPhysicalMaterial({ color: '#ffd87a', roughness: 0.4, clearcoat: 0.5, emissive: '#a86a10', emissiveIntensity: 0.25 }) }), [])
  /** 0 þegar venjuleg fruma er á staðnum, 1 þegar sprengifruma hefur tekið hann. */
  const tekin = (i: number) => { const u = (i + 0.5) / N; return mjuk(u - 0.02, u + 0.03, SP.current * 1.04 - 0.02) }
  const setja = (i: number, t: number, o: THREE.Object3D, k: number) => { const q = STADIR[i]; o.position.set(q.x + 0.02 * Math.sin(t * 0.9 + i), q.y + 0.02 * Math.cos(t * 0.8 + i * 2), q.z); o.rotation.set(i, i * 2, 0); o.scale.setScalar(Math.max(0.0001, k)) }
  const iAed = (i: number, k: number, t: number, o: THREE.Object3D, hr = 0.05) => { const u = (slembi(i, k) + t * hr) % 1, w = slembi(i, k + 1) * 6.283, r = (RA - 0.2) * Math.sqrt(slembi(i, k + 2)); o.position.set(lerp(-5.8, 5.8, u), AED + Math.sin(w) * r + 0.03 * Math.sin(t + i), Math.cos(w) * r * 0.6); o.rotation.set(0.6 * Math.sin(i * 3 + t * 0.4), 0.7 * Math.sin(i * 7 + t * 0.3), i); return Math.min(1, u * 14, (1 - u) * 14) }
  /** Frumur á leið úr mergnum niður í æðina. */
  const ut = (i: number, t: number, o: THREE.Object3D) => { const u = (i / NH + t * 0.08) % 1; o.position.set(2.2 + 0.18 * Math.sin(i * 4), lerp(MY - RM + 0.25, AED + 0.35, u), 0.25); o.rotation.set(t + i, i, 0); return Math.min(1, u * 7, (1 - u) * 7) }
  const l = () => 1
  return <group position={sima ? [0.05, 0.95, 0] : [0.85, 0.3, 0]} scale={sima ? 0.48 : 0.9}>
    <group position={[0, MY, -0.1]}>
      <Lag x0={-5.7} x1={5.7} n={90} inn={() => RM + 0.04} ut={(u) => RM + 0.34 + 0.04 * Math.sin(u * 9)} efni={bein} lykill={l} /><Lag x0={-5.65} x1={5.65} n={90} inn={(u, k) => RM - 0.06 + 0.05 * Math.sin(u * 60) * Math.sin(k * 22)} ut={() => RM + 0.05} efni={grisja} lykill={l} />
      {([0, 1, 2] as Teg[]).map((h) => <Blodrur key={h} n={N} e={[raudf, hvitf, eitil][h]} f={(i, t, o) => setja(i, t, o, STADIR[i].teg === h ? STADIR[i].r * (1 - tekin(i)) * [0.82, 0.92, 0.75][h] : 0)} />)}
      <Agnir n={N} litur="#5a2a7a" ljos={0.05} f={(i, t, o) => { const q = STADIR[i], k = 1 - tekin(i); if (k < 0.05) return false; setja(i, t, o, 1); o.position.z += 0.17; o.position.x += 0.03; o.scale.set(1, q.teg === 1 ? 0.7 : 1, 0.7).multiplyScalar(k * [0.95, 1.05, 1.15][q.teg]) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
      <Blodrur n={N} e={spreng} f={(i, t, o) => setja(i, t, o, tekin(i) * 0.98 * (1 + 0.03 * Math.sin(t * 2 + i)))} />
      <Agnir n={N} litur="#e8d4ff" ljos={0.35} f={(i, t, o) => { const k = tekin(i); if (k < 0.05) return false; setja(i, t, o, k); o.position.z += 0.225; o.position.x += 0.05 * Math.sin(i * 3); o.position.y += 0.05 * Math.cos(i * 5) }}><sphereGeometry args={[0.035, 10, 8]} /></Agnir>
      {/* Stórkjörnungar sem búa til blóðflögur */}
      <Blodrur n={3} e={stor} f={(i, t, o) => { const [x, y] = STORAR[i], k = lerp(1, 0.35, mjuk(0.2, 1, SP.current)); o.position.set(x, y, 0); o.scale.set(2.9, 2.5, 1.8).multiplyScalar(k * (1 + 0.02 * Math.sin(t + i))) }} />
      <Eintok n={3} geo={bf.risakjarni} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7a3f9a', roughness: 0.5, clearcoat: 0.4 }), [])} f={(i, o) => { const [x, y] = STORAR[i]; o.position.set(x, y, 0.3 * lerp(1, 0.4, SP.current)); o.rotation.z = i * 2; o.scale.setScalar(0.42 * lerp(1, 0.35, mjuk(0.2, 1, SP.current))) }} />
    </group>
    {/* Op úr mergnum í æðina */}
    <mesh position={[2.2, (MY - RM + AED + RA) / 2 - 0.05, 0]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[0.36, 0.42, 1.1, 32, 1, true]} /></mesh>
    <Eintok n={NH} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { if (slembi(i, 7) > R.current || slembi(i, 7) < B.current * 0.6) return false; o.scale.setScalar(0.2 * ut(i, t, o)) }} />
    <Blodrur n={NH} e={spreng} f={(i, t, o) => { const k = ut(i, t, o); o.scale.setScalar(slembi(i, 7) < B.current * 0.6 ? 0.85 * Math.max(0.001, k) : 0.0001) }} />
    <mesh position={[0, AED, 0]} rotation={[0, 0, Math.PI / 2]} material={M.aed} renderOrder={6} raycast={() => null}><cylinderGeometry args={[RA, RA, 11.6, 48, 1, true]} /></mesh>
    <Eintok n={78} geo={bf.raudkorn_ein} efni={M.raud} f={(i, o, t) => { if ((i + 0.5) / 78 > R.current) return false; o.scale.setScalar(0.27 * iAed(i, 10, t, o)) }} />
    <Eintok n={54} geo={bf.flaga} efni={M.flaga} f={(i, o, t) => { if ((i + 0.5) / 54 > F.current) return false; const k = iAed(i, 14, t, o); o.position.z += 0.25; o.scale.setScalar(0.095 * k) }} />
    <Blodrur n={9} e={hvitf} f={(i, t, o) => { const k = iAed(i, 18, t, o, 0.035); o.position.z += 0.2; o.scale.setScalar((i + 0.5) / 9 < H.current ? Math.max(0.001, 1.25 * k) : 0.0001) }} />
    <Agnir n={27} litur="#5a2f8a" ljos={0.05} f={(i, t, o) => { const j = i % 9, h = Math.floor(i / 9); if ((j + 0.5) / 9 >= H.current) return false; const k = iAed(j, 18, t, o, 0.035); o.position.x += (h - 1) * 0.11; o.position.y += h === 1 ? 0.06 : -0.04; o.position.z += 0.45; o.scale.setScalar(k) }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
    <Blodrur n={24} e={spreng} f={(i, t, o) => { const k = iAed(i, 22, t, o, 0.04); o.position.z += 0.15; o.scale.setScalar((i + 0.5) / 24 < B.current ? Math.max(0.001, 1.05 * k) : 0.0001) }} />
    <Merki position={[0.4, MY + RM + 0.62, 0.3]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && a.sp < 0.5 && <Merki position={[STORAR[1][0], STORAR[1][1] + MY, 0.6]} hlid={60} texti="Stórkjörnungur" flokkur="lina daufur" />}
    <Merki position={[-2.4, AED - RA - 0.3, 0.5]} texti={a.fl < 0.5 ? 'Fá rauðkorn og blóðflögur' : 'Blóð'} flokkur={a.fl < 0.5 ? 'fremst' : 'daufur'} />{a.bs > 0.4 && !sima && <Merki position={[3.2, AED - RA - 0.3, 0.5]} texti="Sprengifrumur í blóði" flokkur="" />}
  </group>
}
