import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { YNET } from './andfosfolipid'
import { FRUMA } from './wiskottaldrich'

const EITUR = '#f07048', TFR = '#7a8ae0', ATFR = '#6aa890', PEP = '#f0c850', BAKT = '#d0a040', MOT = '#8a7ae0', RAUTT = '#b03440'

/* ---------- Gripið: peptíð eða superantigen ---------- */
/** Hvert prótein er sett saman úr hnöttóttum hlutum: [x, y, stærð]. */
const TCR: [number, number, P3, string][] = [[-0.36, 1.42, [0.36, 0.42, 0.36], '#6a7ad8'], [0.36, 1.42, [0.36, 0.42, 0.36], '#8f9cf0'], [-0.36, 0.72, [0.38, 0.4, 0.38], '#6a7ad8'], [0.36, 0.72, [0.38, 0.4, 0.38], '#8f9cf0']]
const MHC: [number, number, P3, string][] = [[-0.34, -1.35, [0.34, 0.38, 0.34], '#4f8a76'], [0.34, -1.35, [0.34, 0.38, 0.34], '#76b8a0'], [-0.4, -0.68, [0.36, 0.34, 0.5], '#4f8a76'], [0.4, -0.68, [0.36, 0.34, 0.5], '#76b8a0']]
const Himna = ({ y, c }: { y: number; c: string }) => <Agnir n={26 * 7 * 2} litur={c} ljos={0.06} r={0.105} f={(i, t, o) => { const k = Math.floor(i / 2), x = (k % 26) * 0.24 - 3, z = Math.floor(k / 26) * 0.24 - 0.72; o.position.set(x, y + (i % 2 ? 0.17 : -0.17) + 0.035 * Math.sin(x * 1.5 + t * 0.8 + z), z) }} />
export function Gripid({ v }: Senueigindi) {
  const k = useMjukt(v, 1.4), t0 = useTimi(v), tcr = useRef<THREE.Group>(null), sag = useRef<THREE.Group>(null), pep = useRef<THREE.MeshStandardMaterial>(null)
  const gult = useMemo(() => new THREE.Color(PEP), []), gratt = useMemo(() => new THREE.Color('#8a8494'), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, inn = S(t0.current, 0.3, 1.8)
    if (tcr.current) { tcr.current.position.y = -0.42 + 0.55 * (1 - inn) + 0.14 * k.current + 0.02 * Math.sin(t * 1.3); tcr.current.rotation.z = -0.1 * k.current }
    if (sag.current) { const s = k.current * S(t0.current, 0.8, 2.2); sag.current.position.set(3.2 - 2.2 * s, -0.14 + 0.03 * Math.sin(t), 0.12); sag.current.scale.setScalar(Math.max(0.001, k.current)) }
    pep.current?.color.copy(gult).lerp(gratt, k.current)
  })
  return <Rammi y={0.3} snu={[0.12, -0.25, 0]}>
    <Himna y={1.78} c="#5a68b8" /><Himna y={-2.05} c="#46806c" />
    <group ref={tcr}>{TCR.map(([x, y, s, c], i) => <mesh key={i} geometry={FRUMA} position={[x, y, 0]} scale={s} raycast={() => null}><Mott c={c} /></mesh>)}</group>
    {MHC.map(([x, y, s, c], i) => <mesh key={i} geometry={FRUMA} position={[x, y, 0]} scale={s} raycast={() => null}><Mott c={c} /></mesh>)}
    {/* Peptíðið liggur í raufinni */}
    <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.14, 0.75, 8, 16]} /><meshStandardMaterial ref={pep} color={PEP} roughness={0.7} envMapIntensity={0.3} /></mesh>
    <group ref={sag}><mesh geometry={FRUMA} scale={[0.36, 0.5, 0.42]} position={[0, 0.42, 0]} rotation={[0, 0, 0.3]} raycast={() => null}><Mott c={EITUR} /></mesh><mesh geometry={FRUMA} scale={[0.36, 0.48, 0.42]} position={[0.02, -0.42, 0]} rotation={[0, 0, -0.25]} raycast={() => null}><Mott c="#c85a3c" /></mesh></group>
    {/* Boðin inn í T-frumuna */}
    <Agnir n={34} litur={PEP} ljos={0.3} r={0.055} f={(i, t, o) => { if (t0.current < 1.9 || slembi(i, 402) > 0.45 + 0.55 * k.current) return false; const u = (slembi(i, 401) + t * 0.4) % 1, a = i * 2.4; o.position.set(Math.cos(a) * 1.5 * u, 2.05 + 0.5 * u, Math.sin(a) * 0.8 * u); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[-2.6, 1.15, 0]} texti="T-fruma" flokkur="daufur" /><Merki position={[-2.6, -1.35, 0]} texti="Átfruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Eitrið klemmir þær saman' : 'Peptíðið þarf að passa'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hve margar T-frumur vakna ---------- */
/** Af hundrað frumum vakna 20, efri mörk bókarinnar. */
export function Vakning({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.7), kalt = useMemo(() => new THREE.Color('#5a6090'), []), heitt = useMemo(() => new THREE.Color(EITUR), []), rod = useMemo(() => Array.from({ length: 100 }, (_, i) => i).sort((a, b) => slembi(a, 411) - slembi(b, 411)), []), saeti = useMemo(() => { const s: number[] = []; rod.forEach((n, i) => { s[n] = i }); return s }, [rod])
  const vakin = (i: number) => (saeti[i] >= 20 ? 0 : S(k.current * 20 - saeti[i], 0, 1)), stadur = (i: number, t: number): P3 => [(i % 10) * 0.66 - 2.97 + 0.12 * (slembi(i, 412) - 0.5), Math.floor(i / 10) * 0.45 - 1.95 + 0.1 * (slembi(i, 413) - 0.5) + 0.02 * Math.sin(t + i), 0.5 * (slembi(i, 414) - 0.5)]
  return <Rammi y={0.35} snu={[0.08, -0.15, 0]}>
    <Agnir n={100} litur="#fff" ljos={0} lita={(i, c) => { c.copy(kalt).lerp(heitt, vakin(i)) }} f={(i, t, o) => { o.position.set(...stadur(i, t)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.17 * (1 + 0.35 * vakin(i) * (1 + 0.12 * Math.sin(t * 4 + i)))) }}><primitive object={g.eitilfruma} attach="geometry" /></Agnir>
    {/* Frumuboðin sem flæða út */}
    <Agnir n={320} litur="#f0b060" ljos={0.3} r={0.035} f={(i, t, o) => { const n = rod[i % 20], q = vakin(n); if (q < 0.5) return false; const u = (slembi(i, 415) + t * 0.22) % 1, a = i * 2.4, p = stadur(n, t); o.position.set(p[0] + Math.cos(a) * 1.3 * u, p[1] + Math.sin(a) * 1.1 * u, p[2] + 0.3 + 0.5 * u); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Allt að 20 af hverjum 100' : 'Nær allar sofa'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Æðin lekur ---------- */
const HR = 13, DL = 11
/** Séð inn í æð. Æðaþelsfrumurnar dragast sundur og vökvinn fer út um bilin. */
export function Aedin({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.8), horn = (j: number) => Math.PI * (0.3 + (1.4 * j) / (HR - 1)) // framhliðin er opin
  const r = () => 1.1 + 0.28 * k.current
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    <Agnir n={HR * DL} litur="#a84c58" ljos={0.05} f={(i, t, o) => { const j = i % HR, d = Math.floor(i / HR), a = horn(j), R = r(); o.position.set(-3.2 + d * 0.64 + (j % 2 ? 0.32 : 0), Math.sin(a) * R, Math.cos(a) * R); o.rotation.set(-a, 0, 0); const s = 1 - 0.24 * k.current; o.scale.set(0.37 * s, 0.25 * s * (R / 1.1), 0.07) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={46} litur={RAUTT} ljos={0.08} f={(i, t, o) => { const u = (slembi(i, 421) + t * (0.12 - 0.07 * k.current)) % 1, a = i * 2.4, q = 0.72 * Math.sqrt(slembi(i, 422)); o.position.set(-3.6 + 7.2 * u, Math.cos(a) * q, Math.sin(a) * q); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.24 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={240} litur="#e0c878" ljos={0.2} r={0.045} f={(i, t, o) => { const ut = i > 30; if (ut && slembi(i, 423) > k.current) return false; const u = (slembi(i, 424) + t * 0.13) % 1, a = Math.PI * (0.3 + 1.4 * slembi(i, 425)), q = ut ? 0.5 + 1.7 * u : 0.7; o.position.set(-3.1 + 6.2 * (ut ? slembi(i, 426) : u), Math.sin(a) * q, Math.cos(a) * q); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Æðin víkkar og vökvi lekur út' : 'Vökvinn helst inni'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Frá bakteríu til T-frumu ---------- */
type Hattur = 'ekkert' | 'motefni' | 'upptok' | 'klinda'
function Straumur({ h, merki }: { h: Hattur; merki: string }) {
  const g = useNet('blodfrumur'), t0 = useTimi(h), mot = useMjukt(h === 'motefni' ? 1 : 0, 1), burt = useMjukt(h === 'upptok' ? 1 : 0, 0.8), kli = useMjukt(h === 'klinda' ? 1 : 0, 0.8), ofn = useMjukt(h === 'ekkert' ? 1 : 0, 0.8)
  const ST = useMemo(() => Array.from({ length: 46 }, (_, i): P3 => { const a = i * 2.4, y = 1 - (i + 0.5) / 23, r = Math.sqrt(1 - y * y), q = 0.35 + 0.6 * Math.cbrt(slembi(i, 431)); return [-2.45 + Math.cos(a) * r * q, y * q * 1.15, Math.sin(a) * r * q * 0.7] }), [])
  const tf = useMemo(() => [new THREE.Color('#5a6090'), new THREE.Color(EITUR)], []), FR: P3[] = [[2.3, 1.1, 0], [2.75, 0.05, 0.2], [2.2, -1.05, 0]]
  const leid = (i: number, t: number): [number, number, number, number] => { const u = (slembi(i, 432) + t * 0.11) % 1, f = FR[i % 3], y0 = (slembi(i, 433) - 0.5) * 1.5; return [u, -1.6 + (f[0] - 0.45 + 1.6) * u, y0 + (f[1] - y0) * u + 0.12 * Math.sin(u * 7 + i), 0.5 * (slembi(i, 434) - 0.5) + 0.35] }
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    <Agnir n={46} litur={BAKT} ljos={0.08} f={(i, t, o) => { const u = burt.current * S(t0.current, 0.2 + slembi(i, 435), 1.2 + slembi(i, 435)); if (u > 0.97) return false; const p = ST[i]; o.position.set(p[0] - 1.6 * u, p[1] + 1.4 * u, p[2]); o.scale.setScalar(0.19 * (1 - u) * (1 + 0.04 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    {/* Lyfið sest á bakteríurnar */}
    <Agnir n={46} litur="#70c8e0" ljos={0.25} f={(i, t, o) => { if (kli.current < 0.05) return false; const p = ST[i], q = S(t0.current, 0.2 + slembi(i, 436), 1.4 + slembi(i, 436)); o.position.set(p[0], p[1] + 1.8 * (1 - q), p[2] + 0.2); o.rotation.set(t * 0.4, i, 0); o.scale.setScalar(kli.current) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>
    <Agnir n={60} litur={EITUR} ljos={0.25} f={(i, t, o) => { const [u, x, y, z] = leid(i, t), til = 1 - 0.92 * Math.max(kli.current, burt.current); if (slembi(i, 437) > til || (mot.current > 0.5 && u > 0.55)) return false; o.position.set(x, y, z); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8, mot.current > 0.5 ? (0.55 - u) * 9 : 1)) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
    {/* Mótefnin grípa eitrið á leiðinni */}
    <Agnir n={60} litur={MOT} ljos={0.15} f={(i, t, o) => { if (mot.current < 0.05 || i % 2) return false; const [u, x, y, z] = leid(i, t); if (u > 0.55) return false; const q = S(u, 0.12, 0.25); o.position.set(x + 0.1, y + 0.2 + 0.9 * (1 - q), z + 0.02); o.rotation.set(0, i, 0.4 * Math.sin(i)); o.scale.setScalar(0.42 * mot.current * Math.min(1, u * 8, (0.55 - u) * 9)) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Agnir n={3} litur="#fff" ljos={0} lita={(i, c) => { c.copy(tf[0]).lerp(tf[1], ofn.current * (0.65 + 0.2 * Math.sin(i + 1))) }} f={(i, t, o) => { o.position.set(...FR[i]); o.rotation.set(0.1 * t, i, 0); o.scale.setScalar(0.5 * (1 + 0.1 * ofn.current * Math.sin(t * 4 + i))) }}><primitive object={g.eitilfruma} attach="geometry" /></Agnir>
    <Merki position={[-2.45, 1.75, 0]} texti="Bakteríur" flokkur="daufur" /><Merki position={[2.4, 1.95, 0]} texti="T-frumur" flokkur="daufur" />
    <Merki key={h} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Motefnin = ({ v }: Senueigindi) => <Straumur h={v ? 'ekkert' : 'motefni'} merki={v ? 'Ekkert stöðvar eitrið' : 'Mótefnin grípa eitrið'} />
export const Medferdin = ({ v }: Senueigindi) => <Straumur h={(['ekkert', 'upptok', 'klinda', 'motefni'] as const)[v]} merki={['Eitrið streymir áfram', 'Upptökin eru farin', 'Bakterían hættir að búa til eitur', 'Mótefni úr öðrum grípa eitrið'][v]} />

export const Uppruni = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[59, 39][v]} lit={['#e0a050', '#c86a7a'][v]} />
export const Tappar = ({ v }: Senueigindi) => <Sulur s={([[['Með TSS: 62%', 0.62], ['Án TSS: 41%', 0.41]], [['Með TSS: 77%', 0.77], ['Án TSS: 54%', 0.54]], [['1980: 13,7', 1], ['1986: um 1', 0.073]]] as [string, number][][])[v].map(([n, h], i) => ({ n, h, c: i ? '#6aa890' : '#d8705a' }))} merki={['Notuðu tappa lengur en 6 tíma', 'Notuðu tappa yfir nótt', 'Tilfelli á ári á hverjar 100.000'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={EITUR} merki="Um 1 af 1,4 milljónum á ári" />
