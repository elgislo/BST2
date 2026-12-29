/** Málþroskaröskun: það sem ber merkingu í setningu, fyrirmæli, djúpkjarnar og mýli, aldur og stuðningur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Leikeigindi, Senueigindi } from '../gerd'
import { Barn } from '../../raskanir/vefir/sameiginlegt/Barn'
import { Svid, ekki, lysa, useSima, type P3 } from '../../raskanir/vefir/sameiginlegt/Heilanet'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { Merki } from '../../svid/Merki'
import { Fullordin, Krakki, Tiu } from './sameiginlegt/hopur'
import { Hljodbylgja, MALSTADIR as M, Malheili, Stafur } from './sameiginlegt/mal'

const LJOMI = '#7fe0a0', ENDING = '#ff9a5a', BOD = '#8fa4ff'

/* ---------- Setningin ---------- */
/** Barn og bolti hlaupa eftir braut. fremst segir hvort er á undan. */
function Eltingarleikur({ boltinnA }: { boltinnA: () => boolean }) {
  const b = useRef<THREE.Group>(null), k = useRef<THREE.Mesh>(null), T = useRef(0), S = useRef(true), e = useMemo(() => lysa('#ff5a5a', 0.2), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const undan = boltinnA(); if (S.current !== undan) { S.current = undan; T.current = 0 }
    const u = (T.current / 3.6) % 1, x = -4.2 + u * 6.8, st = Math.min(1, u * 8, (1 - u) * 8)
    if (b.current) { b.current.position.x = x + (undan ? 0 : 1.7); b.current.scale.setScalar(Math.max(0.001, st)) }
    if (k.current) { k.current.position.x = x + (undan ? 1.7 : 0); k.current.position.y = 0.26 + 0.18 * Math.abs(Math.sin(T.current * 6)); k.current.rotation.z = -k.current.position.x / 0.26; k.current.scale.setScalar(Math.max(0.001, st)) }
  })
  return <group position={[0, -2.35, 0.5]}><group ref={b}><Barn s={1.3} snun={[0, Math.PI / 2, 0]} bolur={LJOMI} stelling={(t) => ({ vinstri: 0.75 * Math.sin(t * 9), haegri: -0.75 * Math.sin(t * 9), armarF: 0.5, armarU: 0.1 })} /></group>
    <mesh ref={k} material={e} raycast={ekki}><sphereGeometry args={[0.26, 36, 26]} /></mesh>
    <mesh position={[0, -0.05, 0]} raycast={ekki}><boxGeometry args={[8.6, 0.08, 1.3]} /><meshPhysicalMaterial color="#3a2a48" roughness={0.5} clearcoat={0.4} /></mesh></group>
}
type Biti = [string, number, number, boolean?]
const ORDIN: Biti[] = [['BARN', 3.1, -3.3], ['ELTA', 3.1, 0], ['BOLTI', 3.8, 3.6]], BEYGT: Biti[] = [['BARN', 3.1, -4.2], ['IÐ', 1.4, -2.55, true], ['ELT', 2.4, -0.8], ['I', 0.9, 0.42, true], ['BOLTA', 4.1, 2.5], ['NN', 1.7, 4.55, true]]
/** v = 0: orðin. v = 1: endingarnar. v = 2: röðin breytir merkingunni. */
export function Setningin({ v }: Senueigindi) {
  const T = useRef(0), S = useRef(v), sima = useSima(); if (S.current !== v) { S.current = v; T.current = 0 } useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  const snuin = () => v === 2 && T.current % 7.2 > 3.6
  return <Svid y={0.3}>
    <group position={[0, 1, 0]} scale={sima ? 0.72 : 0.78}>
      {v === 0 && ORDIN.map(([s, b, x], i) => <Stafur key={s} s={s} b={b} ljomi={LJOMI} f={(t) => { const a = Math.floor((t % 3.9) / 1.3) === i; return { x, l: a ? 0.8 : 0, y: a ? 0.15 : 0 } }} />)}
      {v === 1 && BEYGT.map(([s, b, x, e], i) => <Stafur key={s + i} s={s} b={b} litur={e ? '#e8a070' : undefined} ljomi={ENDING} f={(t) => ({ x, y: e ? 0.12 * Math.max(0, Math.sin(t * 2.4 - i * 0.6)) : 0, l: e ? 0.5 + 0.3 * Math.sin(t * 2.4 - i * 0.6) : 0 })} />)}
      {v === 2 && <><Stafur s="BARNIÐ" b={4.2} ljomi={LJOMI} f={() => ({ x: snuin() ? 3.35 : -3.35, l: 0.4 })} /><Stafur s="ELTI" b={3} f={() => ({ x: snuin() ? -0.1 : 0.1 })} /><Stafur s="BOLTANN" b={5} ljomi="#ff5a5a" f={() => ({ x: 3.45, l: 0.4, s: snuin() ? 0.001 : 1, y: snuin() ? 0.8 : 0 })} /><Stafur s="BOLTINN" b={4.7} ljomi="#ff5a5a" f={() => ({ x: -3.3, l: 0.4, s: snuin() ? 1 : 0.001, y: snuin() ? 0 : 0.8 })} /></>}
      <Merki position={[0, 1.15, 0]} texti={['Orðin', 'Endingarnar', 'Hver eltir hvern?'][v]} flokkur="fremst" />
    </group>
    <Eltingarleikur boltinnA={() => !snuin()} />
  </Svid>
}

/* ---------- Fyrirmælin ---------- */
interface Thraut { x: string; kostir: string[]; rett: number; rod: number[] }
const THRAUTIR: Thraut[] = [
  { x: 'Snertu rauðu kúluna og svo bláa teninginn.', kostir: ['Rauða kúlan', 'Blái teningurinn'], rett: 0, rod: [0, 1] },
  { x: 'Áður en þú snertir rauðu kúluna skaltu snerta bláa teninginn.', kostir: ['Rauða kúlan', 'Blái teningurinn'], rett: 1, rod: [1, 0] },
  { x: 'Hluturinn sem er fyrir aftan gulu keiluna á að bíða þar til þú hefur snert bláa teninginn.', kostir: ['Græni hringurinn', 'Blái teningurinn'], rett: 1, rod: [1, 3] },
]
const HLUTIR: { p: P3; c: string; t: string }[] = [{ p: [-2.6, 0, 0.3], c: '#ff5a5a', t: 'Kúla' }, { p: [-0.6, 0, 0.3], c: '#5aa0ff', t: 'Teningur' }, { p: [1.5, 0, 0.6], c: '#ffd04a', t: 'Keila' }, { p: [2.7, 0.55, -1.3], c: '#6fdc9a', t: 'Hringur' }]
/** l = [þraut, svar]. Þegar svarað er hoppa hlutirnir í réttri röð. */
export function Fyrirmaeli({ l }: Senueigindi) {
  const n = l[0] ?? 0, svarad = (l[1] ?? -1) >= 0, q = THRAUTIR[n], g = useRef<(THREE.Group | null)[]>([]), T = useRef(0), e = useMemo(() => HLUTIR.map((h) => lysa(h.c, 0.12)), []), sidast = useRef(svarad)
  if (sidast.current !== svarad) { sidast.current = svarad; T.current = 0 }
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const t = T.current % 3.4; HLUTIR.forEach((h, i) => { const o = g.current[i], r = q.rod.indexOf(i), a = svarad && r >= 0 ? Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 0.3 - r * 1.1) / 0.9)) * Math.PI)) : 0; if (o) { o.position.y = h.p[1] + a * 0.95; o.rotation.y = i === 3 ? 0 : 0.5 + a * 1.2 } e[i].emissiveIntensity = 0.1 + 0.75 * a }) })
  return <Svid y={0.1}><group position={[0, -0.7, 0]} rotation={[0.16, 0, 0]}>
    {HLUTIR.map((h, i) => <group key={h.t} ref={(o) => { g.current[i] = o }} position={h.p}><mesh material={e[i]} raycast={ekki}>{i === 0 ? <sphereGeometry args={[0.68, 48, 34]} /> : i === 1 ? <boxGeometry args={[1.1, 1.1, 1.1]} /> : i === 2 ? <coneGeometry args={[0.72, 1.4, 48]} /> : <torusGeometry args={[0.6, 0.19, 24, 56]} />}</mesh>
      {svarad && q.rod.includes(i) && <Merki position={[0, 1.15, 0]} texti={`${q.rod.indexOf(i) + 1}`} flokkur="fremst i-leik" />}</group>)}
    <mesh position={[0, -0.82, -0.3]} raycast={ekki}><boxGeometry args={[8, 0.12, 4]} /><meshPhysicalMaterial color="#33263f" roughness={0.55} clearcoat={0.35} /></mesh>
  </group></Svid>
}
export function Fyrirmaelaleikur({ l, setjaL }: Leikeigindi) {
  const n = l[0] ?? 0, svar = l[1] ?? -1, q = THRAUTIR[n]
  return <><p className="meginmal" aria-live="polite">„{q.x}“ {svar < 0 ? 'Hvað er snert fyrst?' : <><b className={svar === q.rett ? 'rett' : 'rangt'}>{svar === q.rett ? 'Rétt.' : 'Ekki alveg.'}</b> Fyrst er {q.kostir[q.rett].toLowerCase()}.</>}</p>
    <div className="takkar">{svar < 0 ? q.kostir.map((k, i) => <button key={k} type="button" onClick={() => setjaL([n, i])}>{k}</button>) : <button type="button" className="adal" onClick={() => setjaL([(n + 1) % THRAUTIR.length, -1])}>Næstu fyrirmæli</button>}</div></>
}

/* ---------- Djúpkjarnar og mýli ---------- */
const CAUD: P3 = [0.17, 7.2, 0.2], STUKA: P3 = [0.1, 7.05, -0.13]
/** v = 0: aðrir. v = 1: með málþroskaröskun, minna mýli að meðaltali. */
export function Hringrasin({ v }: Senueigindi) {
  const K = useMjukt(v ? 1 : 0, 1.5), S = useRef<(THREE.Mesh | null)[]>([]), F = useRef(0), myli = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e6d3a4', roughness: 0.4, clearcoat: 0.6 }), []), simi = useMemo(() => lysa('#9a7ab8', 0.1), []), sima = useSima()
  useFrame((_, dt) => { F.current += Math.min(dt, 0.05) * (0.34 - 0.14 * K.current); S.current.forEach((m) => { const r = 1 - 0.42 * K.current; m?.scale.set(r, 1, r) }) })
  return <Svid y={0.3}>
    <Malheili ljos={{ djupkjarnar: [BOD, v ? 0.35 : 0.8], stuka: ['#c9a8ff', 0.25] }} stadir={{ broca: [LJOMI, v ? 0.5 : 0.9], wernicke: ['#ffb45a', 0.5] }}
      leidir={[{ k: [M.broca, [0.36, 7.25, 0.36], CAUD], litur: LJOMI, magn: v ? 0.3 : 0.7 }, { k: [CAUD, STUKA, [0.3, 7.32, 0], [0.45, 7.3, 0.25], M.broca], litur: BOD, magn: v ? 0.25 : 0.7 }]}
      merki={[{ p: CAUD, t: 'Rófukjarni', hlid: 150, f: v ? 'fremst' : 'daufur', sima: true }, { p: M.broca, t: 'Broca-svæði', hlid: -90 }]} />
    <group position={[0, -2.2, 0.6]}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={simi} raycast={ekki}><capsuleGeometry args={[0.1, 7, 10, 24]} /></mesh>
      {[-2.7, -1.35, 0, 1.35, 2.7].map((x, i) => <mesh key={x} ref={(m) => { S.current[i] = m }} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={myli} raycast={ekki}><capsuleGeometry args={[0.3, 0.5, 14, 32]} /></mesh>)}
      <Agnir n={6} litur="#fff2b0" ljos={1.1} r={0.11} f={(i, _t, o) => { const u = (i / 6 + F.current) % 1; o.position.set(-3.6 + u * 7.2, 0, 0.42); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10)) }} />
      <Merki position={[sima ? 0 : -1.35, 0.62, 0]} texti={v ? 'Minna mýli' : 'Mýli utan um taugasíma'} flokkur={v ? 'fremst' : 'daufur'} />
    </group>
  </Svid>
}

/* ---------- Seint til máls ---------- */
export const Aldur = ({ v }: Senueigindi) => <Tiu merkt={[[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [3, 6], [3, 6]][v]} litur="#7fc9a0" vaxin={v} />

/* ---------- Stuðningur ---------- */
/** v = 0: fullorðinn endurtekur setningu barnsins rétt. v = 1: hópþjálfun í skóla. v = 2: samtal um líðan. */
export function Studningur({ v }: Senueigindi) {
  if (v === 1) return <Svid y={0.1}><Fullordin i={2} s={1.55} p={[0, -1.3, -1.2]} y={0} bolur="#8fa4ff" />{[-2.3, -0.85, 0.85, 2.3].map((x, i) => <Krakki key={x} i={i + 1} s={1.55} p={[x, -2.5, 0.9 - Math.abs(x) * 0.35]} y={x < 0 ? 2.2 - x * -0.25 : -2.2 + x * 0.25} bolur={['#7fe0a0', '#ff9a5a', '#e0b84a', '#d86a8a'][i]} />)}</Svid>
  if (v === 2) return <Svid y={0.1}><Fullordin i={4} s={1.6} p={[-1.3, -2.2, 0.2]} y={0.95} bolur={LJOMI} /><Fullordin i={1} s={1.7} p={[1.3, -2.3, 0.2]} y={-0.95} bolur="#8fa4ff" /><Hljodbylgja litur={LJOMI} p={[-0.7, 0.55, 0.5]} lengd={1.2} r={0.2} /></Svid>
  const nu = (t: number) => t % 6
  return <Svid y={0.1}><Krakki i={0} s={1.7} p={[-1.8, -2.4, 0.3]} y={1.1} bolur={LJOMI} /><Fullordin i={3} s={1.6} p={[1.8, -2.4, 0.1]} y={-1} bolur="#8fa4ff" />
    <group position={[-1.9, 0.45, 0.4]} scale={0.72}><Stafur s="HLAUPTI" b={4.7} ljomi={ENDING} f={(t) => { const a = nu(t) > 0.4 && nu(t) < 2.4; return { s: nu(t) > 0.4 ? 1 : 0.001, l: a ? 0.6 : 0.05 } }} /></group>
    <group position={[1.8, 1.55, 0.4]} scale={0.72}><Stafur s="HLJÓP" b={3.6} ljomi={LJOMI} f={(t) => ({ s: nu(t) > 2.6 ? 1 : 0.001, l: nu(t) > 2.6 ? 0.9 : 0 })} /></group>
    <Merki position={[1.8, 2.2, 0.4]} texti="Já, hann hljóp hratt" flokkur="daufur" /><Merki position={[-1.9, 1.1, 0.4]} texti="Hann hlaupti" flokkur="daufur" /></Svid>
}
