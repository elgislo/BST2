import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Rammi, S } from '../Rammi'
import { FRUMA, Laekning } from './wiskottaldrich'

const KLON = '#a058c0', EPO = '#70d0b8', HEIL = '#c8b8d8', DAUD = '#5a4e5c'
const BEINMOT = () => { const s = [[1.65, -2.1], [1.78, -1.2], [1.68, 0], [1.78, 1.2], [1.65, 2.1]].map(([x, y]) => new THREE.Vector3(x, y, 0)); return new THREE.LatheGeometry(new THREE.CatmullRomCurve3(s).getPoints(50).map((q) => new THREE.Vector2(q.x, q.y)), 60, 0.35, Math.PI * 2 - 2.3) }

/* ---------- Mergurinn ---------- */
interface Mergstada { klon: number; epo?: number; merki: string; lykill: string }
/** klon: hve stór hluti frumnanna er af breytta klóninum. epo: aukin framleiðsla rauðra blóðkorna. */
function Mergur({ klon, epo = 0, merki, lykill }: Mergstada) {
  const g = useNet('blodfrumur'), k = useMjukt(klon, 0.6), e = useMjukt(epo, 0.7), bein = useMemo(BEINMOT, []), heil = useMemo(() => new THREE.Color(HEIL), []), breytt = useMemo(() => new THREE.Color(KLON), []), daud = useMemo(() => new THREE.Color(DAUD), [])
  const N = 84, MX = -1.35, skemmd = (i: number) => slembi(i, 1301) < k.current * 0.9, lif = (i: number, t: number) => (slembi(i, 1302) + t * 0.09) % 1
  const TEG = [['raudkorn_ein', '#c83a42', 0.2, 34], ['neutrofill', '#c0b0e0', 0.22, 16], ['flaga', '#d8c0a0', 0.2, 20]] as const
  const tT = useRef(0)
  return <Rammi y={0.35} snu={[0.08, -0.14, 0]}>
    <mesh geometry={bein} position={[MX, 0, -0.2]} rotation={[0, 0.72, 0]} raycast={() => null}><meshStandardMaterial color="#8a7a68" roughness={0.95} side={THREE.DoubleSide} envMapIntensity={0.2} /></mesh>
    {/* Frumur sem þroskast í mergnum. Breyttar frumur eru óreglulegar og deyja margar áður en þær þroskast. */}
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, c) => { c.copy(heil); if (skemmd(i)) { c.copy(breytt); if (slembi(i, 1303) < 0.75) c.lerp(daud, S(lif(i, tT.current), 0.55, 0.9)) } }} f={(i, t, o) => { tT.current = t; const u = lif(i, t), b = skemmd(i), w = i * 2.4, r = 1.25 * Math.sqrt(slembi(i, 1304)); o.position.set(MX + Math.cos(w) * r, (slembi(i, 1305) - 0.5) * 3.4 + 0.05 * Math.sin(t + i), 0.35 + 0.45 * slembi(i, 1306)); o.rotation.set(i, t * 0.2 + i, 0); const d = b && slembi(i, 1303) < 0.75 ? 1 - S(u, 0.7, 0.98) : 1, s = 0.24 * Math.min(1, u * 9, (1 - u) * 9) * d; o.scale.set(s * (b ? 1.25 : 1), s * (b ? 0.85 + 0.35 * slembi(i, 1307) : 1), s) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Fullþroskaðar frumur fara út í blóðið */}
    {TEG.map(([n, c, s, m], j) => <Agnir key={n} n={m} litur={c} ljos={0.06} f={(i, t, o) => { const magn = Math.min(1, 1 - 0.75 * k.current + (j ? 0 : 0.5 * e.current)); if (slembi(i + 50 * j, 1308) > magn) return false; const u = (slembi(i + 50 * j, 1309) + t * 0.07) % 1; o.position.set(MX + 0.8 + 3.9 * u, (slembi(i + 50 * j, 1310) - 0.5) * (1.6 + 1.6 * u), 0.7 + 0.3 * Math.sin(i * 3)); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(s * 1.25 * Math.min(1, u * 7, (1 - u) * 8)) }}><primitive object={g[n]} attach="geometry" /></Agnir>)}
    <Agnir n={60} litur={EPO} ljos={0.35} r={0.05} f={(i, t, o) => { if (slembi(i, 1311) > e.current - 0.05) return false; const u = (slembi(i, 1312) + t * 0.13) % 1; o.position.set(3.3 - (2.9 + 2.4 * slembi(i, 1313)) * u, 1.9 - (0.4 + 3 * slembi(i, 1314)) * u, 1.15); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Merki position={[MX, 2.5, 0]} texti="Beinmergur" flokkur="daufur" /><Merki position={[2.2, 2.15, 0]} texti="Blóð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.85, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Mergurinn = ({ v }: Senueigindi) => <Mergur klon={v} lykill={'m' + v} merki={v ? 'Fullur mergur en fáar frumur í blóði' : 'Frumurnar þroskast og fara út í blóðið'} />
export const Lyfid = ({ v }: Senueigindi) => <Mergur klon={0.85} epo={v} lykill={'l' + v} merki={v ? 'Fleiri rauð blóðkorn ná þroska' : 'Fá rauð blóðkorn'} />

/* ---------- Klónninn ---------- */
const NK = 91, STAD = Array.from({ length: NK }, (_, i) => { const a = i * 2.39996, r = 2.15 * Math.sqrt((i + 0.5) / NK); return [Math.cos(a) * r, Math.sin(a) * r] as const })
/** v: 0 ein breytt fruma, 1 hópur afkomenda, 2 klónninn hefur tekið yfir mestan merginn. */
export function Klonninn({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt([0.02, 0.38, 0.86][v], 0.6), a = useMemo(() => new THREE.Color(HEIL), []), b = useMemo(() => new THREE.Color(KLON), []), M = [-0.7, 0.35]
  const rod = useMemo(() => { const r = STAD.map((p, i) => [Math.hypot(p[0] - M[0], p[1] - M[1]) + 0.35 * slembi(i, 1321), i]).sort((x, y) => x[0] - y[0]), u: number[] = []; r.forEach(([, i], n) => { u[i] = n / NK }); return u }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const er = (i: number) => (rod[i] === 0 ? 1 : S(k.current, rod[i] + 0.012, rod[i] + 0.05))
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    <Agnir n={NK} litur="#fff" ljos={0} lita={(i, c) => { c.copy(a).lerp(b, er(i)) }} f={(i, t, o) => { const p = STAD[i], e = er(i); o.position.set(p[0], p[1], 0.25 * Math.sin(i * 1.7) + 0.05 * Math.sin(t * 1.3 + i)); o.rotation.set(0.2 * t, i, 0); o.scale.setScalar(0.215 * (1 + 0.14 * e + (e > 0.1 && e < 0.95 ? 0.15 : 0))) }}><primitive object={g.stofnfruma} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.85, 0]} texti={['Ein stofnfruma breytist', 'Afkomendum hennar fjölgar', 'Klónninn fyllir merginn'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Skorturinn í blóðinu ---------- */
/** v: hvaða frumur vantar. 0 rauð blóðkorn, 1 hvít, 2 flögur. */
export function Skorturinn({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), t0 = useTimi(v), r = useMjukt(v === 0 ? 0.2 : 1, 0.8), h = useMjukt(v === 1 ? 0.12 : 1, 0.8), f = useMjukt(v === 2 ? 0.1 : 1, 0.8)
  const M = [['raudkorn_ein', '#c83a42', 0.23, 80, r], ['neutrofill', '#c0b0e0', 0.36, 9, h], ['flaga', '#e0c8a0', 0.17, 34, f]] as const
  return <Rammi y={0.35} snu={[0.1, -0.18, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[1.45, 1.45, 6.4, 64, 1, true]} /><meshPhysicalMaterial color="#c86a70" transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} envMapIntensity={0.3} /></mesh>
    {M.map(([n, c, s, m, q], j) => <Agnir key={n} n={m} litur={c} ljos={0.07} f={(i, t, o) => { if (i / m > q.current) return false; const a = i * 2.4 + j, d = 1.12 * Math.sqrt(slembi(i + 100 * j, 1331)), u = (slembi(i + 100 * j, 1332) + t * 0.06) % 1; o.position.set(-3.2 + 6.4 * u, Math.sin(a) * d, Math.cos(a) * d); o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(s * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g[n]} attach="geometry" /></Agnir>)}
    {/* Bakteríur fá frið þegar hvítu kornin vantar, blóð lekur þegar flögurnar vantar */}
    <Agnir n={22} litur="#90b850" ljos={0.15} f={(i, t, o) => { if (v !== 1 || i > t0.current * 5) return false; const u = (slembi(i, 1333) + t * 0.05) % 1, a = i * 2.4, d = Math.sqrt(slembi(i, 1334)); o.position.set(-3 + 6 * u, Math.sin(a) * d, Math.cos(a) * d * 0.5 + 0.6); o.rotation.z = i + 0.3 * t; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><capsuleGeometry args={[0.055, 0.17, 8, 14]} /></Agnir>
    <Agnir n={26} litur="#c83a42" ljos={0.08} f={(i, t, o) => { if (v !== 2 || i > t0.current * 6) return false; const u = (slembi(i, 1335) + t * 0.14) % 1; o.position.set(0.7 + (slembi(i, 1336) - 0.5) * (0.4 + 1.6 * u), -1.35 - 1 * u, 0.4 + 0.3 * slembi(i, 1337)); o.rotation.set(i, t + i, 0); o.scale.setScalar(0.17 * Math.min(1, u * 6, (1 - u) * 6)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki key={v} position={[0, -2.95, 0]} texti={['Of fá rauð blóðkorn', 'Of fá hvít blóðkorn', 'Of fáar blóðflögur'][v]} flokkur="fremst" />
  </Rammi>
}

export const Ahaettan = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={v ? 40 : 10} lit="#c05a6a" />
export const Gjafinn = (a: Senueigindi) => <Laekning {...a} v={1} smatt={1} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={1000} b={40} lit={1} c={KLON} merki={v ? 'Einn í 4 svona hópum á ári' : 'Einn í 25 svona hópum á ári'} />
